import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { Utils } from "../References/token-action-hud-core/module/core/utils.mjs";
import { getWeaponAttackModes } from "../References/castles-and-crusades/scripts/roll-helpers.js";
import { getItemDefaultRollMode } from "../References/castles-and-crusades/scripts/item-roll-helpers.js";
import { getRollToMessageOptions } from "../References/castles-and-crusades/scripts/roll-mode-helpers.js";

// These tests characterize the pristine upstream HUD. Passing means the documented
// defect is reproduced, not that the Reforged integration is compatible with Foundry.
async function loadLegacyHud() {
  const hooks = new Map();
  const messages = [];
  const errors = [];
  const legacyModule = {};
  class ActionHandler {
    groups = [];
    addActions(actions, group) { this.groups.push({ actions, group }); }
  }
  class CapturedRoll {
    constructor(formula, rollData) { this.formula = formula; this.rollData = rollData; }
    async toMessage(chatData, options) { messages.push({ formula: this.formula, rollData: this.rollData, chatData, options }); }
  }
  const context = vm.createContext({
    console: { log() {}, warn() {}, error: (...args) => errors.push(args) },
    Hooks: { once: (name, callback) => hooks.set(name, callback), call() {} },
    game: {
      modules: new Map([["fvtt-token-action-hud-castles-and-crusades", legacyModule]]),
      settings: { get: (namespace, key) => key === "rollMode" ? "gmroll" : false },
    },
    canvas: { tokens: { controlled: [] } },
    Roll: CapturedRoll,
    ChatMessage: { getSpeaker: () => ({}), create: (chatData) => messages.push({ chatData }) },
    ui: { notifications: { warn() {} } },
  });
  vm.runInContext(readFileSync(new URL("../References/fvtt-token-action-hud-castles-and-crusades/module.js", import.meta.url), "utf8"), context);
  await hooks.get("tokenActionHudCoreApiReady")({
    api: { ActionHandler, RollHandler: class {}, SystemManager: class {} },
  });
  const manager = new legacyModule.api.SystemManager();
  return { manager, messages, errors, requiredCoreVersion: legacyModule.api.requiredCoreModuleVersion };
}

function character(items = []) {
  const collection = new Map(items.map((item) => [item.id, item]));
  collection.filter = (predicate) => items.filter(predicate);
  return {
    name: "Compatibility fixture",
    type: "character",
    items: collection,
    system: {
      attackBonus: { value: 1 },
      level: { value: 2 },
      abilities: { str: { value: 16, bonus: 2, ccprimary: true }, dex: { value: 18, bonus: 3, ccprimary: false } },
      spellsPerLevel: { value: { "1": 2 } },
    },
    getRollData() { return this.system; },
  };
}

function weapon(attackModes, range = "Melee, 30 ft") {
  return { id: "weapon-1", _id: "weapon-1", name: "Fixture weapon", type: "weapon", system: {
    attackModes, range: { value: range }, damage: { value: "1d6" }, bonusAb: { value: 0 },
  } };
}

test("Core accepts the old HUD on 2.0.x and rejects it on the published 2.1.2 baseline", async () => {
  const { requiredCoreVersion } = await loadLegacyHud();
  const previousGame = globalThis.game;
  const previousUi = globalThis.ui;
  const notifications = [];
  try {
    globalThis.game = { modules: new Map([["token-action-hud-core", { version: "2.0.16" }]]) };
    globalThis.ui = { notifications: { error: (message) => notifications.push(message) } };
    assert.equal(Utils.isSystemModuleCompatible(requiredCoreVersion), true);
    game.modules.get("token-action-hud-core").version = "2.1.2";
    assert.equal(Utils.isSystemModuleCompatible(requiredCoreVersion), false);
    assert.match(notifications[0], /requires.*2\.0\.X/);
  } finally {
    globalThis.game = previousGame;
    globalThis.ui = previousUi;
  }
});

test("legacy range inference disagrees with explicit C&C 2.x attack modes", async () => {
  const { manager, errors } = await loadLegacyHud();
  const item = weapon({ melee: true, ranged: "none" }, "30 ft");
  const modes = getWeaponAttackModes(item);
  assert.equal(modes.canMelee, true);
  assert.equal(modes.canRanged, false);
  const handler = manager.getActionHandler();
  handler.actor = character([item]);
  handler.token = { actor: handler.actor };
  await handler.buildSystemActions();
  assert.equal(errors.length, 0);
  const combat = handler.groups.find(({ group }) => group.id === "combat");
  assert.equal(combat.actions.find((action) => action.system.actionType === "weapon").system.attackType, "ranged");
});

test("legacy ranged damage adds STR to an explicitly propelled dual-mode weapon", async () => {
  const { manager, messages } = await loadLegacyHud();
  const item = weapon({ melee: true, ranged: "propelled" });
  assert.equal(getWeaponAttackModes(item).rangedMode, "propelled");
  const handler = manager.getRollHandler("core");
  handler.action = { system: { weaponType: "both" } };
  await handler.handleAction({}, "weapon", character([item]), null, item.id, "ranged");
  assert.equal(messages.length, 2); // Damage is always rolled, independently of targets or hits.
  assert.equal(messages[1].formula, "1d6 + 2");
});

test("legacy rolls omit Foundry 14 messageMode options", async () => {
  const { manager, messages } = await loadLegacyHud();
  await manager.getRollHandler("core").handleAction({}, "attribute", character(), null, "str");
  assert.deepEqual(getRollToMessageOptions("gmroll", "publicroll", { foundryGeneration: 14 }), { messageMode: "gm" });
  assert.equal(messages[0].chatData.rollMode, "gmroll");
  assert.equal(messages[0].options, undefined);
  assert.match(messages[0].chatData.flavor, /Base: 12/); // Always hardcoded; configurable challenge bases are ignored.
});

test("legacy feature rolls ignore the system's per-feature blind default", async () => {
  const { manager, messages } = await loadLegacyHud();
  const feature = { id: "feature-1", type: "feature", name: "Fixture feature", system: {
    formula: { value: "1d20 + @lvl" }, defaultBlindRoll: { value: true },
  } };
  assert.equal(getItemDefaultRollMode(feature, "publicroll"), "blindroll");
  await manager.getRollHandler("core").handleAction({}, "feature", character([feature]), null, feature.id);
  assert.equal(messages[0].chatData.rollMode, "gmroll");
});

test("legacy spell effect rolls have no actor data and decrement preparation automatically", async () => {
  const { manager, messages } = await loadLegacyHud();
  const updates = [];
  const spell = { id: "spell-1", type: "spell", name: "Fixture spell", system: {
    prepared: { value: 2 }, spelldmg: { value: "1d6 + @lvl" }, spellLevel: { value: 1 },
  }, update: async (update) => updates.push(update) };
  await manager.getRollHandler("core").handleAction({}, "spell", character([spell]), null, spell.id);
  assert.equal(messages[0].formula, "1d6 + @lvl");
  assert.equal(messages[0].rollData, undefined);
  assert.equal(updates[0]["system.prepared.value"], 1);
});

test("legacy Move Speed click throws by looking up a nonexistent moveSpeed property", async () => {
  const { manager } = await loadLegacyHud();
  const actor = { name: "Fixture monster", type: "monster", system: { move: { value: "30" } } };
  await assert.rejects(
    manager.getRollHandler("core").handleAction({}, "monsterStats", actor, null, "moveSpeed"),
    /Cannot read properties of undefined/,
  );
});

test("legacy unit selection produces no system action groups", async () => {
  const { manager, errors } = await loadLegacyHud();
  const handler = manager.getActionHandler();
  handler.actor = { ...character(), type: "unit" };
  handler.token = { actor: handler.actor };
  await handler.buildSystemActions();
  assert.equal(handler.groups.length, 0);
  assert.equal(errors.length, 0);
});
