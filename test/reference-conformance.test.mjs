import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { loadCncWorkflows } from "../scripts/cnc-workflows.js";
import { createActionHandler } from "../scripts/action-handler.js";
import { createRuntime, coreApi } from "./fixtures/runtime.mjs";
import { actorFixture, itemFixture } from "./fixtures/documents.mjs";
import * as rollHelpers from "../References/castles-and-crusades/scripts/roll-helpers.js";
import { getRollToMessageOptions } from "../References/castles-and-crusades/scripts/roll-mode-helpers.js";
import { buildMonsterHitPointFormula } from "../References/castles-and-crusades/scripts/monster-token-initialization.js";
import { createSiegeCheckChatCard } from "../References/castles-and-crusades/scripts/actor-siege-workflow.js";
import { postTargetedDamageCards } from "../References/castles-and-crusades/scripts/actor-combat-workflow.js";
import { ItemMacroActionHandlerExtender } from "../References/token-action-hud-core/module/handlers/action-handlers/item-macro-extender.mjs";
import { Utils } from "../References/token-action-hud-core/module/core/utils.mjs";

// Evaluate only the exact pure export from the pinned root. Importing the full root
// in Node would execute Foundry initialization. No system implementation is vendored.
const rootSource = readFileSync(new URL("../References/castles-and-crusades/castles_crusades.js", import.meta.url), "utf8");
const legacySource = rootSource.match(/export function determineLegacyWeaponAttackType\(item\) \{[\s\S]*?\n\}/)?.[0];
assert.ok(legacySource, "Pinned legacy resolver export must remain inspectable");
const determineLegacyWeaponAttackType = vm.runInNewContext(`(${legacySource.replace("export ", "")})`);

async function setup(overrides = {}) {
  const fixture = createRuntime();
  const helpers = { ...rollHelpers, determineLegacyWeaponAttackType, getRollToMessageOptions,
    buildMonsterHitPointFormula, postTargetedDamageCards,
    promptRollWorkflowOptions: async () => ({ rollMode: "gmroll", situationalModifier: -2 }),
    createSiegeCheckChatCard, createDamageChatCard: async () => {}, ...overrides,
  };
  const workflows = await loadCncWorkflows({ runtime: fixture.runtime, importModule: async () => helpers });
  return { ...fixture, workflows };
}

test("actual system mode helper and legacy resolver control every mode/fallback", async () => {
  const { workflows } = await setup();
  const cases = [
    ["Bow", { melee: true, ranged: "none" }, [true, false, "none", false]],
    ["Sword", { melee: false, ranged: "thrown" }, [false, true, "thrown", false]],
    ["Dagger", { melee: true, ranged: "propelled" }, [true, true, "propelled", false]],
    ["Sword", { melee: false, ranged: "none" }, [true, false, "none", true]],
    ["Dagger", { melee: false, ranged: "none" }, [true, true, "thrown", true]],
    ["Bow", undefined, [false, true, "propelled", true]],
  ];
  for (const [name, attackModes, expected] of cases) {
    const modes = workflows.weaponModes({ name, system: { attackModes } });
    assert.deepEqual([modes.canMelee, modes.canRanged, modes.rangedMode, modes.isLegacyFallback], expected);
  }
});

test("actual visibility helper supplies the second toMessage argument for every mode on v13/v14", async () => {
  const previousGame = globalThis.game;
  try {
    const { runtime, workflows } = await setup();
    const actor = actorFixture({ type: "unit", system: { mainAttack: { name: "Fixture", bonus: -3 } } });
    const messages = [];
    runtime.ChatMessage = { getSpeaker: () => ({}) };
    runtime.Roll = class {
      constructor(formula) { this.formula = formula; }
      async evaluate() { return this; }
      async toMessage(_chat, options) { messages.push({ formula: this.formula, options }); }
    };
    for (const generation of [13, 14]) for (const [mode, messageMode] of Object.entries({ publicroll: "public", gmroll: "gm", blindroll: "blind", selfroll: "self" })) {
      globalThis.game = { release: { generation } };
      runtime.game.settings.get = () => mode;
      await workflows.execute({ kind: "unit", key: "mainAttack" }, { actor, skipDialog: true });
      assert.deepEqual(messages.at(-1), { formula: "1d20 - 3", options: generation === 13 ? { rollMode: mode } : { messageMode } });
    }
  } finally { globalThis.game = previousGame; }
});

test("actual SIEGE card owns challenge outcome, template, attached roll, and blind recipients", async () => {
  const previousGame = globalThis.game;
  const previousChat = globalThis.ChatMessage;
  try {
    globalThis.ChatMessage = { getWhisperRecipients: () => ["gm"] };
    const cards = [];
    const rendered = [];
    const fixture = await setup({
      promptRollWorkflowOptions: async () => ({ situationalModifier: -2, rollMode: "blindroll", challengeLevel: 3, challengeModifier: -1 }),
      createSiegeCheckChatCard: (request) => createSiegeCheckChatCard({ ...request,
        createChatMessage: async (chat) => cards.push(chat), getSpeaker: () => ({ actor: "fixture" }), localize: (key) => key,
        renderTemplate: async (template, model) => { rendered.push({ template, model }); return "system-card"; },
      }),
    });
    globalThis.game = fixture.runtime.game;
    fixture.runtime.game.settings.get = (_namespace, key) => key === "primeSiegeChallengeBase" ? 11 : "publicroll";
    fixture.runtime.Roll = class {
      constructor(formula) { this.formula = formula; this.total = 13; }
      async evaluate() { return this; }
      async render() { return "evaluated-roll"; }
    };
    await fixture.workflows.execute({ kind: "siege", key: "str" }, { actor: actorFixture() });
    assert.equal(rendered[0].template, "systems/castles-and-crusades/templates/chat/siege-roll-result.html");
    assert.equal(rendered[0].model.challengeClass, 13);
    assert.equal(rendered[0].model.resultClass, "success");
    assert.equal(cards[0].rolls[0].formula, "1d20 + 2 + 2 - 2");
    assert.deepEqual(cards[0].whisper, ["gm"]);
    assert.equal(cards[0].blind, true);
  } finally { globalThis.game = previousGame; globalThis.ChatMessage = previousChat; }
});

test("actual targeted damage helper uses system card arguments and skips missing targets", async () => {
  const cards = [];
  const fixture = await setup({ createDamageChatCard: async (card) => { cards.push(card); return "card"; } });
  const actor = actorFixture();
  const item = itemFixture(actor, { type: "spell", system: { spelldmg: { value: "1d6 + @lvl" } } });
  fixture.runtime.game.user.targets = new Set([
    { name: "Target", actor: actorFixture({ uuid: "Actor.target" }), document: { uuid: "Scene.s.Token.target" } },
    { name: "Missing", document: { uuid: "Scene.s.Token.deleted" } },
  ]);
  await fixture.workflows.execute({ kind: "spellDamage" }, { actor, item });
  assert.deepEqual(cards, [{ sourceActorUuid: actor.uuid, itemName: item.name, formula: "1d6 + @lvl - 2",
    isCritical: false, maximize: false, rollMode: "gmroll", targetName: "Target", targetUuid: "Scene.s.Token.target" }]);
  assert.equal(fixture.notifications.length, 1);
});

test("actual Hit Dice helper rejects fractional, missing, and invalid dice without initializing tokens", async () => {
  const { workflows } = await setup();
  for (const hitDice of [{ number: 0, size: 8 }, { number: 2.5, size: 8 }, { number: 2, size: "bad" }, { number: 2, size: 8, mod: 0.5 }, {}]) {
    assert.equal(workflows.hitDiceFormula(actorFixture({ system: { hitDice } })).ok, false);
  }
  assert.deepEqual(workflows.hitDiceFormula(actorFixture({ system: { hitDice: { number: 2, size: "d8", mod: -1 } } })), { ok: true, formula: "2d8 - 1" });
});

test("actual Core accepts API 2.1 and its Item Macro extender finds exactly one primary Item action", async () => {
  const previousGame = globalThis.game;
  const previousFoundry = globalThis.foundry;
  try {
    const fixture = await setup();
    const actor = actorFixture();
    const item = itemFixture(actor, { type: "weapon", system: { attackModes: { melee: true, ranged: "thrown" } } });
    item.flags = { itemacro: { macro: { command: "fixture" } } };
    actor.items.filter = (predicate) => [...actor.items.values()].filter(predicate);
    actor.sheet.requestWeaponRoll = async () => {};
    let executed = 0;
    item.executeMacro = () => { executed++; };
    const Handler = createActionHandler(coreApi, fixture.workflows, fixture.runtime);
    const handler = new Handler();
    handler.hudManager = { actor };
    await handler.buildSystemActions();
    const group = handler.groups.find(({ group }) => group.id === "combat");
    globalThis.game = { modules: new Map([["token-action-hud-core", { version: "2.1.2" }]]), settings: { get: () => "both" } };
    globalThis.foundry = { utils: { deepClone: structuredClone } };
    assert.equal(Utils.isSystemModuleCompatible("2.1"), true);
    const extender = new ItemMacroActionHandlerExtender();
    extender.hudManager = { actor };
    extender.groupHandler = { groups: { combat: group } };
    extender.actionHandler = { availableActions: new Map() };
    extender.extendActionHandler();
    const macros = group.actions.filter((action) => action.id === `itemMacro+${item.id}`);
    assert.equal(macros.length, 1);
    macros[0].onClick();
    assert.equal(executed, 1);
    assert.equal(group.actions.filter((action) => action.system.kind === "weapon").length, 3);
  } finally { globalThis.game = previousGame; globalThis.foundry = previousFoundry; }
});
