import assert from "node:assert/strict";
import { after, test } from "node:test";
import { registerIntegration } from "../module.js";
import { createRuntime } from "./fixtures/runtime.mjs";
import { actorFixture, itemFixture, tokenFixture, actionWorkflows } from "./fixtures/documents.mjs";

// Exercise the pinned Core managers, handlers, layout, and extenders. The small
// Foundry boundary below supplies documents/settings only; it does not render UI,
// run a Canvas, dispatch sockets, or establish Foundry runtime acceptance.
const globals = ["foundry", "Hooks", "game", "canvas", "ui"];
const previous = Object.fromEntries(globals.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
after(() => {
  for (const key of globals) {
    if (previous[key]) Object.defineProperty(globalThis, key, previous[key]);
    else delete globalThis[key];
  }
});

async function setup({ selected = [], placeables = selected, character, itemMacro = false } = {}) {
  const fixture = createRuntime();
  const { runtime, documents } = fixture;
  const settings = new Map();
  runtime.game.settings = {
    register: (_namespace, key, definition) => settings.set(key, definition.default),
    registerMenu() {},
    get: (_namespace, key) => settings.get(key),
    set() { throw new Error("Unexpected settings write"); },
  };
  runtime.game.user = { ...runtime.game.user, id: "gm", isGM: true, character, getFlag: () => null };
  runtime.game.canvas = { tokens: { controlled: selected, placeables } };
  runtime.game.modules.set("token-action-hud-core", { version: "2.1.2", active: true });
  if (itemMacro) runtime.game.modules.set("itemacro", { active: true });
  runtime.Hooks.on = () => {};
  runtime.foundry.utils.deepClone = structuredClone;
  // Core imports UI classes when registering settings, but these tests never
  // instantiate them. Styles merge with no Reforged overrides.
  runtime.foundry.utils.mergeObject = (base, overrides) => Object.assign(structuredClone(base), overrides);
  runtime.foundry.applications = { api: { ApplicationV2: class {}, HandlebarsApplicationMixin: (base) => base } };
  Object.assign(globalThis, { foundry: runtime.foundry, Hooks: runtime.Hooks, game: runtime.game,
    canvas: runtime.game.canvas, ui: runtime.ui });
  for (const actor of [character, ...placeables.map((token) => token.actor)].filter(Boolean)) {
    actor.items.filter = (predicate) => [...actor.items.values()].filter(predicate);
    documents.set(actor.uuid, actor);
  }
  for (const token of placeables) {
    token.id = token.document.id;
    documents.set(token.document.uuid, token.document);
  }
  const [{ ActionHandler }, { RollHandler }, { SystemManager }, { HudManager }] = await Promise.all([
    import("../References/token-action-hud-core/module/handlers/action-handlers/action-handler.mjs"),
    import("../References/token-action-hud-core/module/handlers/roll-handlers/roll-handler.mjs"),
    import("../References/token-action-hud-core/module/managers/system-manager.mjs"),
    import("../References/token-action-hud-core/module/managers/hud-manager.mjs"),
  ]);
  const calls = [];
  const workflows = { ...actionWorkflows(), execute: async (...args) => calls.push(args) };
  await registerIntegration({ api: { ActionHandler, RollHandler, SystemManager } }, { runtime, loadAdapter: async () => workflows });
  const manager = new (runtime.game.modules.get("token-action-hud-cnc-reforged").api.SystemManager)();
  await manager.init();
  for (const [key, value] of Object.entries({ enableCustomization: false, enableMacroActions: false,
    enableCompendiumActions: false, alwaysShowHud: true, itemMacro: "both", tooltips: "full" })) settings.set(key, value);
  runtime.game.tokenActionHud = { systemManager: manager, setting: { debug: false, tooltips: "full", style: "foundryVTT" } };
  const dataHandler = { canGetData: true, canSaveData: false, getDataAsGm: async () => null,
    saveDataAsGm() { throw new Error("Unexpected HUD persistence"); } };
  const hud = new HudManager(runtime.game.tokenActionHud, manager, dataHandler, {});
  return { ...fixture, calls, workflows, settings, manager, hud, SystemManager, ActionHandler, RollHandler };
}

test("actual Core routes default actions to child groups and preserves zero spell counts", async () => {
  const actor = actorFixture();
  actor.sheet.requestAdjudication = async () => {};
  const weapon = itemFixture(actor, { type: "weapon", modes: { canMelee: true, canRanged: true, rangedMode: "thrown" } });
  actor.sheet.requestWeaponRoll = async () => {};
  const spell = itemFixture(actor, { id: "spell", type: "spell", system: { spellLevel: { value: 0 }, prepared: { value: 0 } } });
  const fixture = await setup({ selected: [tokenFixture(actor)] });
  assert.ok(fixture.manager instanceof fixture.SystemManager);
  assert.ok(fixture.hud.actionHandler instanceof fixture.ActionHandler);
  assert.ok(fixture.hud.rollHandler instanceof fixture.RollHandler);
  assert.equal(await fixture.hud.init("controlToken"), true);
  const groups = fixture.hud.groupHandler;
  assert.equal(groups.getGroup({ nestId: "saves" }).actions.length, 0);
  assert.deepEqual(groups.getGroup({ nestId: "saves_saves" }).actions.map((action) => action.system.kind), ["save"]);
  assert.equal(groups.getGroup({ nestId: "attributes_attributes" }).actions[0].system.kind, "siege");
  assert.equal(groups.getGroups({ id: "combat", type: "system" }).length, 1);
  assert.equal(groups.getGroup({ nestId: "combat" }).actions.length, 0);
  const attacks = groups.getGroup({ nestId: "combat_combat" }).actions.filter((action) => action.system.kind === "weapon");
  assert.equal(attacks.length, 2);
  assert.equal(attacks.filter((action) => action.id === weapon.id).length, 1);
  assert.equal(groups.getGroup({ nestId: "spells_cantrips" }).actions.find((action) => action.id === spell.id).info1.text, "0");
  assert.deepEqual(groups.getGroup({ nestId: "token_token" }).actions.map((action) => action.id), ["toggleCombat", "toggleVisibility"]);
  assert.equal(fixture.hooks.filter(([name]) => name === "tokenActionHudSystemReady").length, 1);
});

test("actual Core actor-only fallback keeps the assigned Actor and hides uncontrolled token actions", async () => {
  const assigned = actorFixture();
  const item = itemFixture(assigned);
  const synthetic = actorFixture({ uuid: "Scene.scene-1.Token.candidate.Actor.actor-1" });
  const candidate = tokenFixture(synthetic, "candidate");
  candidate.controlled = false;
  const fixture = await setup({ character: assigned, placeables: [candidate] });
  assert.equal(await fixture.hud.init("controlToken"), true);
  assert.equal(fixture.hud.actor, assigned);
  assert.equal(fixture.hud.token, candidate, "Pinned Core does attach the uncontrolled candidate");
  const actions = [...fixture.hud.actionHandler.availableActions.values()];
  assert.equal(actions.some((action) => ["toggleCombat", "toggleVisibility"].includes(action.id) || action.system.kind === "initiative"), false);
  const request = actions.find((action) => action.id === item.id);
  assert.equal(request.system.actorUuid, assigned.uuid);
  assert.equal(request.system.tokenUuid, undefined);
  await fixture.hud.rollHandler.handleActionClick({}, request.encodedValue);
  assert.equal(fixture.calls[0][1].actor, assigned);
  assert.equal(fixture.calls[0][1].item, item);
});

test("actual Core refresh from single to multiple selection removes Item actions and retains utilities", async () => {
  const actor = actorFixture({ uuid: "Scene.scene-1.Token.first.Actor.actor-1" });
  const item = itemFixture(actor);
  const first = tokenFixture(actor, "first");
  const second = tokenFixture(actorFixture({ uuid: "Actor.second" }), "second");
  const fixture = await setup({ selected: [first], placeables: [first, second] });
  await fixture.hud.init("controlToken");
  assert.equal(fixture.hud.actionHandler.availableActions.get(item.id).system.actorUuid, actor.uuid);
  fixture.runtime.game.canvas.tokens.controlled = [first, second];
  await fixture.hud.init("controlToken");
  assert.equal(fixture.hud.actor, null);
  const actions = [...fixture.hud.actionHandler.availableActions.values()];
  assert.equal(actions.some((action) => action.isItem || ["siege", "save"].includes(action.system.kind)), false);
  assert.deepEqual(actions.find((action) => action.system.kind === "initiative").system.tokenUuids, [first.document.uuid, second.document.uuid]);
  assert.deepEqual(fixture.hud.groupHandler.getGroup({ nestId: "token_token" }).actions.map((action) => action.id), ["toggleCombat", "toggleVisibility"]);
});

test("actual Core Item Macro registration finds only the primary mode in the rendered child", async () => {
  const actor = actorFixture();
  const item = itemFixture(actor, { type: "weapon", modes: { canMelee: true, canRanged: true, rangedMode: "thrown" } });
  item.flags = { itemacro: { macro: { command: "fixture" } } };
  actor.sheet.requestWeaponRoll = async () => {};
  let executed = 0;
  item.executeMacro = () => { executed++; };
  const fixture = await setup({ selected: [tokenFixture(actor)], itemMacro: true });
  await fixture.hud.init("controlToken");
  const groups = Object.values(fixture.hud.groupHandler.groups);
  const macros = groups.flatMap((group) => group.actions).filter((action) => action.id === `itemMacro+${item.id}`);
  assert.equal(macros.length, 1);
  macros[0].onClick();
  assert.equal(executed, 1);
  assert.equal(fixture.hud.actionHandler.availableActions.get(macros[0].id), macros[0]);
});

test("actual Core click entry point uses Reforged right-click and catches asynchronous failures", async () => {
  const actor = actorFixture();
  const item = itemFixture(actor);
  const fixture = await setup({ selected: [tokenFixture(actor)] });
  await fixture.hud.init("controlToken");
  const action = fixture.hud.actionHandler.availableActions.get(item.id);
  const event = { target: { querySelector: () => ({ value: action.encodedValue }) } };
  fixture.hud.isRightClick = true;
  await fixture.hud.rollHandler.handleActionClickCore(event, action, fixture.hud.actionHandler);
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(item.renders, [[true]]);
  assert.equal(fixture.calls.length, 0);
  fixture.hud.isRightClick = false;
  fixture.workflows.execute = async () => { throw new Error("Expected workflow rejection"); };
  await fixture.hud.rollHandler.handleActionClickCore(event, action, fixture.hud.actionHandler);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fixture.notifications.length, 1);
  assert.equal(fixture.diagnostics.length, 1);
});

test("actual Core retains both monster sheet shortcuts when saves are unavailable", async () => {
  const actor = actorFixture({ type: "monster", system: { hitDice: { number: 2 } } });
  const fixture = await setup({ selected: [tokenFixture(actor)] });
  fixture.workflows.capabilities.monsterSave = false;
  await fixture.hud.init("controlToken");
  const shortcuts = fixture.hud.groupHandler.getGroup({ nestId: "combat_combat" }).actions
    .filter((action) => action.system.kind === "openActor");
  assert.equal(shortcuts.length, 2);
  assert.equal(new Set(shortcuts.map((action) => action.id)).size, 2);
  assert.ok(shortcuts.every((action) => fixture.hud.actionHandler.availableActions.get(action.id)?.name === action.name));
});

test("actual Core right-click entry point contains asynchronous Item-sheet failures", async () => {
  const actor = actorFixture();
  const item = itemFixture(actor);
  const fixture = await setup({ selected: [tokenFixture(actor)] });
  await fixture.hud.init("controlToken");
  const action = fixture.hud.actionHandler.availableActions.get(item.id);
  const event = { target: { querySelector: () => ({ value: action.encodedValue }) } };
  let rejectRender;
  const rendering = new Promise((_resolve, reject) => { rejectRender = reject; });
  rendering.catch(() => {});
  item.sheet.render = () => rendering;
  fixture.hud.isRightClick = true;
  await fixture.hud.rollHandler.handleActionClickCore(event, action, fixture.hud.actionHandler);
  await new Promise((resolve) => setImmediate(resolve));
  rejectRender(new Error("Expected asynchronous Item-sheet failure"));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fixture.notifications.length, 1);
  assert.equal(fixture.diagnostics.length, 1);
  assert.equal(fixture.calls.length, 0);
});
