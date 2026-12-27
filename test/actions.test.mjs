import assert from "node:assert/strict";
import test from "node:test";
import { createActionHandler } from "../scripts/action-handler.js";
import { createRuntime, coreApi } from "./fixtures/runtime.mjs";
import { actorFixture, itemFixture, tokenFixture, actionWorkflows } from "./fixtures/documents.mjs";

async function actionsFor(actor, { tokens = [], workflows = actionWorkflows(), groupIds } = {}) {
  const { runtime } = createRuntime();
  const Handler = createActionHandler(coreApi, workflows, runtime);
  const handler = new Handler();
  handler.hudManager = { actor, token: actor ? tokens[0] : null, tokens };
  await handler.buildSystemActions(groupIds);
  return handler.groups.flatMap(({ actions }) => actions);
}

test("Saves lists the character's available abilities with distinct IDs, tooltips and prime markers", async () => {
  const keys = ["str", "dex", "con", "int", "wis", "cha"];
  const abilities = Object.fromEntries(keys.map((key) => [key, { value: 13, ccprimary: key === "str" }]));
  const actor = actorFixture({ system: { abilities } });
  actor.sheet.requestAdjudication = async () => {};
  const saves = await actionsFor(actor, { groupIds: ["saves"] });
  assert.deepEqual(saves.map((action) => action.system.key), keys);
  assert.ok(saves.every((action) => action.system.kind === "save" && action.system.actorUuid === actor.uuid));
  assert.equal(saves[0].tooltip, "TLGCC.AbilityStrSave");
  assert.equal(saves[0].info1.text, "P");
  assert.equal(saves[1].info1, undefined);
  const all = await actionsFor(actor, { groupIds: ["attributes", "saves"] });
  assert.equal(new Set(all.map((action) => action.id)).size, 12);
  for (const type of ["unit", "monster"]) {
    assert.deepEqual(await actionsFor(actorFixture({ type }), { groupIds: ["saves"] }), []);
  }
});

test("missing save and check workflows leave separate sheet shortcuts", async () => {
  const workflows = actionWorkflows();
  workflows.capabilities.siege = false;
  const shortcuts = await actionsFor(actorFixture(), { workflows, groupIds: ["attributes", "saves"] });
  assert.equal(new Set(shortcuts.map((action) => action.id)).size, 2);
  assert.ok(shortcuts.every((action) => action.system.kind === "openActor" && action.tooltip.includes("UseSheet")));
});

test("weapon actions reflect system modes and have distinct identities", async () => {
  const actor = actorFixture();
  actor.sheet.requestWeaponRoll = async () => {};
  itemFixture(actor, { type: "weapon", modes: { canMelee: true, canRanged: true, rangedMode: "thrown" } });
  const actions = (await actionsFor(actor)).filter((action) => action.system.kind === "weapon");
  assert.equal(actions.length, 2);
  assert.deepEqual(actions.map((action) => action.system.mode), ["melee", "ranged"]);
  assert.equal(actions[1].system.rangedMode, "thrown");
  assert.equal(new Set(actions.map((action) => action.id)).size, 2);
  assert.equal(actions[0].id, "item-1"); // Core's Item Macro extender matches the canonical Item action by ID.
  assert.ok(actions.every((action) => action.encodedValue && action.isItem));
});

test("unprepared spells stay visible with separate description/damage actions and zero badge", async () => {
  const actor = actorFixture();
  actor.sheet.requestDamageRoll = async () => {};
  itemFixture(actor, { type: "spell", system: {
    spellLevel: { value: 1 }, prepared: { value: 0 }, spelldmg: { value: "1d6 + @lvl" },
  } });
  const actions = (await actionsFor(actor, { groupIds: ["level1"] }));
  assert.deepEqual(actions.map((action) => action.system.kind), ["item", "spellDamage"]);
  assert.equal(actions[0].info1.text, "0");
  assert.notEqual(actions[0].id, actions[1].id);
});

test("inventory includes containers and group filters are honored", async () => {
  const actor = actorFixture();
  itemFixture(actor, { type: "container" });
  const actions = await actionsFor(actor, { groupIds: ["inventory"] });
  assert.equal(actions.length, 1);
  assert.equal(actions[0].system.kind, "item");
});

test("missing weapon API gives a sheet action instead of an ad hoc roll", async () => {
  const actor = actorFixture();
  itemFixture(actor, { type: "weapon", modes: { canMelee: true } });
  const actions = await actionsFor(actor, { groupIds: ["combat"] });
  assert.deepEqual(actions.filter((action) => action.system.itemId).map((action) => action.system.kind), ["openItem"]);
});

test("unavailable monster saves retain distinct sheet shortcuts", async () => {
  const actor = actorFixture({ type: "monster", system: { hitDice: { number: 2 } } });
  const workflows = actionWorkflows();
  workflows.capabilities.monsterSave = false;
  const actions = await actionsFor(actor, { workflows, groupIds: ["combat"] });
  const shortcuts = actions.filter((action) => action.system.kind === "openActor");
  assert.deepEqual(shortcuts.map((action) => action.name), ["CNCREFORGED.OpenActor", "TLGCC.MonsterSaves"]);
  assert.equal(new Set(shortcuts.map((action) => action.id)).size, shortcuts.length,
    "Core's action map must retain both sheet shortcuts when monster saves are unavailable");
  assert.notEqual(shortcuts[0].encodedValue, shortcuts[1].encodedValue);
  assert.ok(actions.some((action) => action.system.kind === "hitDice"));
});

test("multiple selection builds only initiative, and no-selection builds no actions", async () => {
  const actor = actorFixture();
  const actions = await actionsFor(null, { tokens: [tokenFixture(actor), tokenFixture(actor, "token-2")] });
  assert.deepEqual(actions.map((action) => action.system.kind), ["initiative"]);
  assert.equal(actions[0].system.tokenUuids.length, 2);
  assert.equal((await actionsFor(null)).length, 0);
});

test("monster zero movement is informational and reads the current field", async () => {
  const actor = actorFixture({ type: "monster", system: { move: { value: 0 }, hitDice: { number: 2 } } });
  const actions = await actionsFor(actor, { groupIds: ["monsterStats"] });
  const move = actions.find((action) => action.system.key === "move");
  assert.equal(move.info1.text, "0");
  assert.equal(move.system.kind, "openActor");
});

test("monster Intelligence reads the current monsterINT field", async () => {
  const actor = actorFixture({ type: "monster", system: { monsterINT: { value: "P" }, intelligence: { value: "obsolete" } } });
  const actions = await actionsFor(actor, { groupIds: ["monsterStats"] });
  const intelligence = actions.find((action) => action.system.key === "intelligence");
  assert.ok(intelligence, "Current monster INT must appear in passive stats");
  assert.equal(intelligence.info1.text, "P");
  assert.equal(intelligence.system.kind, "openActor");
});

test("unit actions cover attacks/damage and omit nonnumeric morale", async () => {
  const actor = actorFixture({ type: "unit", system: {
    mainAttack: { name: "Main", bonus: 0, damage: "1d6" },
    formationAttack: { name: "Formation", bonus: 1, damage: "" }, morale: { value: "special" },
  } });
  const actions = await actionsFor(actor, { groupIds: ["combat"] });
  assert.deepEqual(actions.filter((action) => action.system.kind === "unit").map((action) => action.system.key), ["mainAttack", "mainDamage", "formationAttack"]);
});

test("owners alone receive actor actions; a missing family leaves other actions available", async () => {
  assert.equal((await actionsFor(actorFixture({ owned: false }))).length, 0);
  const actor = actorFixture();
  itemFixture(actor);
  const workflows = actionWorkflows();
  workflows.capabilities.siege = false;
  const actions = await actionsFor(actor, { workflows });
  assert.ok(actions.some((action) => action.system.kind === "item"));
  assert.ok(!actions.some((action) => action.system.kind === "siege"));
});

test("actor-only HUD ignores Core's uncontrolled scene-token candidate", async () => {
  const actor = actorFixture();
  itemFixture(actor);
  const synthetic = actorFixture({ uuid: "Scene.scene-1.Token.token-1.Actor.actor-1" });
  const candidate = tokenFixture(synthetic);
  candidate.controlled = false;
  const actions = await actionsFor(actor, { tokens: [candidate] });
  assert.ok(actions.some((action) => action.system.kind === "item"));
  assert.ok(actions.every((action) => action.system.kind !== "initiative"));
  assert.ok(actions.every((action) => action.system.actorUuid === actor.uuid && action.system.tokenUuid === undefined));
});

test("Core token utilities require a controlled token and preserve inherited exclusions", () => {
  const { runtime } = createRuntime();
  const inheritedApi = { ...coreApi, ActionHandler: class extends coreApi.ActionHandler {
    isGenericActionExcluded(id) { return id === "inherited-exclusion"; }
  } };
  const Handler = createActionHandler(inheritedApi, actionWorkflows(), runtime);
  const handler = new Handler();
  const candidate = tokenFixture(actorFixture());
  candidate.controlled = false;
  handler.hudManager = { actor: candidate.actor, token: candidate, tokens: [candidate] };
  for (const id of ["toggleCombat", "toggleVisibility"]) assert.equal(handler.isGenericActionExcluded(id), true);
  assert.equal(handler.isGenericActionExcluded("inherited-exclusion"), true);
  assert.equal(handler.isGenericActionExcluded("other"), false);
  candidate.controlled = true;
  for (const id of ["toggleCombat", "toggleVisibility"]) assert.equal(handler.isGenericActionExcluded(id), false);
  handler.hudManager = { tokens: [candidate] };
  assert.equal(handler.isGenericActionExcluded("toggleCombat"), false);
});

test("canonical spell levels including zero take precedence over legacy values", async () => {
  for (const [spelllevel, group] of [[3, "level3"], [0, "cantrips"]]) {
    const actor = actorFixture();
    actor.sheet.requestDamageRoll = async () => {};
    itemFixture(actor, { type: "spell", system: {
      spell: { spelllevel }, spellLevel: { value: spelllevel ? 0 : 3 }, spelldmg: { value: "1d4" },
    } });
    const actions = await actionsFor(actor, { groupIds: [group] });
    assert.deepEqual(actions.map((action) => action.system.kind), ["item", "spellDamage"]);
  }
});

test("alternate sheets without damage requests offer an Item shortcut", async () => {
  const actor = actorFixture();
  itemFixture(actor, { type: "spell", system: { spelldmg: { value: "1d4" } } });
  const actions = await actionsFor(actor, { groupIds: ["cantrips"] });
  assert.deepEqual(actions.map((action) => action.system.kind), ["item", "openItem"]);
});

test("missing description helper offers the sheet without falling back to casting", async () => {
  const actor = actorFixture();
  itemFixture(actor, { type: "spell" });
  const workflows = actionWorkflows();
  workflows.capabilities.spellDescription = false;
  const actions = await actionsFor(actor, { workflows, groupIds: ["cantrips"] });
  assert.deepEqual(actions.map((action) => action.system.kind), ["openItem"]);
});
