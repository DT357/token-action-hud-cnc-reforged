import assert from "node:assert/strict";
import test from "node:test";
import { loadCncWorkflows } from "../scripts/cnc-workflows.js";
import { createRuntime } from "./fixtures/runtime.mjs";
import { actorFixture, itemFixture } from "./fixtures/documents.mjs";

async function setup({ type = "character", dialog = { situationalModifier: 3, rollMode: "gmroll", challengeLevel: 2, challengeModifier: 1 } } = {}) {
  const fixture = createRuntime();
  const requests = [];
  const messages = [];
  const rolls = [];
  const cards = [];
  const actor = actorFixture({ type, system: { hitDice: { number: 2.9, size: "d8", mod: 1 } } });
  const helpers = {
    getWeaponAttackModes: (item, options) => { assert.equal(options.determineLegacyWeaponAttackType, helpers.determineLegacyWeaponAttackType); return item.testModes; },
    determineLegacyWeaponAttackType: () => "melee",
    buildBonusRollFormula: (bonus) => `1d20${Number(bonus) ? ` + ${bonus}` : ""}`,
    appendRollFormulaModifier: (formula, modifier) => `${formula}${modifier ? ` + ${modifier}` : ""}`,
    promptRollWorkflowOptions: async (request) => { requests.push(request); return dialog; },
    createSiegeCheckChatCard: async (card) => { cards.push(card); },
    requestSpellCast: async (item, options) => cards.push({ item, options }),
    askKeeper: () => true,
    preparedCharacterEncumbrance: (system, items, options) => ({ enabled: options.enabled }),
    siegeBonusRows: () => [{ label: "General", value: "+2" }],
    buildSiegeCheck: ({ system, abilityKey, encumbrance, challengeBase, options = {} }) => {
      const ability = system.abilities[abilityKey];
      const level = options.customLevel ?? system.level.value;
      const parts = ["1d20", ability.bonus, level, options.situationalModifier || undefined].filter((n) => n !== undefined);
      return { isPrime: ability.ccprimary, challengeBase, challengeLevel: 0, challengeModifier: 0,
        abilityBonus: ability.bonus, levelContribution: level, automaticFailure: encumbrance.enabled,
        formula: parts.join(" + "), ...options };
    },
    getRollToMessageOptions: (mode) => ({ messageMode: { gmroll: "gm", publicroll: "public", blindroll: "blind" }[mode] }),
    buildMonsterHitPointFormula: () => ({ ok: true, formula: "2d8 + 1" }),
  };
  fixture.runtime.game.settings.get = (namespace, key) => ({ primeSiegeChallengeBase: 10, secondarySiegeChallengeBase: 17, rollMode: "publicroll", showDetailedFormulas: true })[key];
  fixture.runtime.Roll = class {
    constructor(formula, rollData) { this.formula = formula; this.rollData = rollData; rolls.push(this); }
    async evaluate() { this.evaluated = true; this.total = 19; return this; }
    async toMessage(chatData, options) { assert.equal(this.evaluated, true); messages.push({ chatData, options }); }
  };
  fixture.runtime.ChatMessage = { getSpeaker: ({ actor }) => ({ actor: actor.uuid }) };
  const adapter = await loadCncWorkflows({ runtime: fixture.runtime, importModule: async () => helpers });
  actor.sheet.requestDamageRoll = async () => dialog;
  const context = { actor, skipDialog: false, revalidate: async () => ({ actor, item: context.item }) };
  return { ...fixture, actor, context, adapter, requests, messages, rolls, cards, helpers,
    execute: (payload) => adapter.execute({ actorUuid: actor.uuid, ...payload }, context),
  };
}

test("weapons delegate once, retain explicit modes, and never create HUD damage", async () => {
  const fixture = await setup();
  const attacks = [];
  fixture.actor.sheet.requestWeaponRoll = async (...args) => { attacks.push(args); };
  fixture.context.item = itemFixture(fixture.actor, { type: "weapon", modes: { canMelee: true, canRanged: true, rangedMode: "propelled" } });
  await fixture.execute({ kind: "weapon", mode: "ranged", rangedMode: "propelled" });
  assert.deepEqual(attacks, [[fixture.context.item, { attackType: "ranged", skipDialog: false }]]);
  assert.equal(fixture.rolls.length + fixture.messages.length + fixture.cards.length, 0);
  assert.equal(fixture.requests.length, 0);
  await assert.rejects(fixture.execute({ kind: "weapon", mode: "ranged", rangedMode: "thrown" }), /mode/i);
  fixture.context.item.testModes.canMelee = false;
  await assert.rejects(fixture.execute({ kind: "weapon", mode: "melee" }), /mode/i);
  assert.equal(attacks.length, 1);
});

test("Item requests preserve system blind defaults and falsey results cause no retries", async () => {
  const fixture = await setup();
  fixture.context.item = itemFixture(fixture.actor, { system: { defaultBlindRoll: { value: true } } });
  fixture.context.skipDialog = true;
  await fixture.execute({ kind: "item" });
  assert.deepEqual(fixture.context.item.requests, [{ skipDialog: true }]);
  assert.equal(fixture.requests.length + fixture.rolls.length, 0);
});

test("character saves use the sheet's resolved save even with Ctrl, with no second roll on cancel", async () => {
  const fixture = await setup();
  const calls = [];
  fixture.actor.sheet.requestAdjudication = async (options) => { calls.push(options); };
  const save = { kind: "save", key: "str" };
  for (const ctrl of [false, true]) {
    fixture.context.skipDialog = ctrl;
    await fixture.execute(save);
  }
  assert.deepEqual(calls, [{ ability: "str", save: true }, { ability: "str", save: true }]);
  assert.equal(fixture.requests.length + fixture.cards.length + fixture.rolls.length, 0);
  await assert.rejects(fixture.execute({ ...save, key: "dex" }), /unavailable/i);
  delete fixture.actor.sheet.requestAdjudication;
  await assert.rejects(fixture.execute(save), /unavailable/i);
  assert.equal(calls.length, 2);
});

test("SIEGE uses configured bases, the system dialog, and result card", async () => {
  const fixture = await setup();
  await fixture.execute({ kind: "siege", key: "str" });
  assert.equal(fixture.requests[0].challengeBase, 10);
  assert.equal(fixture.requests[0].isSiegeCheck, true);
  assert.equal(fixture.requests[0].isPrime, true);
  assert.equal(fixture.requests[0].formula, "1d20 + 2 + 2");
  const card = fixture.cards[0];
  assert.equal(card.challengeBase, 10);
  assert.equal(card.challengeLevel, 2);
  assert.equal(card.challengeModifier, 1);
  assert.equal(card.roll.formula, "1d20 + 2 + 2 + 3");
  assert.equal(card.rollMode, "gmroll");
  assert.equal(fixture.messages.length, 0);
});

test("cancelled/closed bridge dialogs create no roll, card, or document write", async () => {
  for (const dialog of [false, null, undefined]) {
    const fixture = await setup({ dialog: dialog ?? null });
    fixture.context.item = itemFixture(fixture.actor, { type: "spell", system: { spelldmg: { value: "1d6" } } });
    for (const payload of [{ kind: "siege", key: "str" }, { kind: "spellDamage" }]) await fixture.execute(payload);
    assert.equal(fixture.rolls.length + fixture.cards.length + fixture.messages.length, 0);
  }
});

test("spell damage delegates exactly once, leaving targets, caster level and authorization to the sheet", async () => {
  for (const skipDialog of [false, true]) {
    const fixture = await setup();
    fixture.context.skipDialog = skipDialog;
    const spell = fixture.context.item = itemFixture(fixture.actor, { type: "spell", system: {
      spelldmg: { value: "1d6 + @level.value" }, prepared: { value: 1 },
    } });
    const calls = [];
    fixture.actor.sheet.requestDamageRoll = async (...args) => { calls.push(args); };
    await fixture.execute({ kind: "spellDamage" });
    assert.deepEqual(calls, [[spell, { skipDialog }]]);
    assert.equal(spell.system.prepared.value, 1);
    assert.equal(fixture.requests.length + fixture.rolls.length + fixture.messages.length + fixture.cards.length, 0);
  }
});

test("hidden SIEGE sends a player request to the CK without a local roll", async () => {
  for (const sent of [true, false]) {
    const fixture = await setup({ dialog: { hiddenChallenge: true, rollMode: "blindroll" } });
    const calls = [];
    fixture.adapter.helpers.askKeeper = (...args) => { calls.push(args); return sent; };
    await fixture.execute({ kind: "siege", key: "str" });
    assert.deepEqual(calls, [[fixture.actor, "str", false, "blindroll"]]);
    assert.equal(fixture.rolls.length + fixture.messages.length + fixture.cards.length, 0);
    assert.equal(fixture.notifications.length, sent ? 0 : 1);
  }
});

test("SIEGE provides a full preview and forwards confirmed level, burden and privacy to the result card", async () => {
  const fixture = await setup({ dialog: { hiddenChallenge: true, levelMode: "custom", customLevel: 4, situationalModifier: 1 } });
  fixture.runtime.game.user.isGM = true;
  fixture.runtime.game.settings.get = (_, key) => key === "enableEncumbrance" ? true : undefined;
  await fixture.execute({ kind: "siege", key: "str" });
  assert.equal(fixture.requests[0].siege.levelContribution, 2);
  assert.equal(fixture.requests[0].bonusRows[0].value, "+2");
  const [card] = fixture.cards;
  assert.equal(card.hidden, true);
  assert.equal(card.levelContribution, 4);
  assert.equal(card.automaticFailure, true);
  assert.equal(card.abilityBonus, 2);
  assert.equal(card.situationalModifier, 1);
  assert.equal(card.roll.formula, "1d20 + 2 + 4 + 1");
});

test("bridges revalidate permission after prompting before evaluating or posting", async () => {
  const fixture = await setup();
  fixture.context.revalidate = async () => { throw new Error("Permission revoked"); };
  await assert.rejects(fixture.execute({ kind: "siege", key: "str" }), /Permission revoked/);
  assert.equal(fixture.rolls.length + fixture.cards.length + fixture.messages.length, 0);
});

test("monster save uses floored nonnegative HD and standard system message options", async () => {
  const fixture = await setup({ type: "monster" });
  await fixture.execute({ kind: "monsterSave" });
  assert.equal(fixture.rolls[0].formula, "1d20 + 2 + 3");
  assert.equal(fixture.cards.length, 0);
  assert.deepEqual(fixture.messages[0].options, { messageMode: "gm" });
});

test("Hit Dice uses the system formula helper for chat only", async () => {
  const fixture = await setup({ type: "monster" });
  fixture.context.skipDialog = true;
  await fixture.execute({ kind: "hitDice" });
  assert.equal(fixture.rolls[0].formula, "2d8 + 1");
  assert.equal(fixture.requests.length, 0);
  assert.equal(fixture.messages.length, 1);
});

test("units use generic attack, damage, and numeric morale requests without targeted weapon automation", async () => {
  const fixture = await setup({ type: "unit" });
  fixture.actor.system.mainAttack = { bonus: 4, name: "Main", damage: "2d6 + @lvl" };
  fixture.actor.system.morale = { value: "2" };
  for (const key of ["mainAttack", "mainDamage", "morale"]) await fixture.execute({ kind: "unit", key });
  assert.deepEqual(fixture.rolls.map((roll) => roll.formula), ["1d20 + 4 + 3", "2d6 + @lvl + 3", "1d20 + 2 + 3"]);
  assert.equal(fixture.cards.length, 0);
});

test("all six SIEGE abilities use fresh prime/secondary settings and Ctrl defaults", async () => {
  const fixture = await setup();
  fixture.context.skipDialog = true;
  for (const [index, key] of ["str", "dex", "con", "int", "wis", "cha"].entries()) {
    fixture.actor.system.abilities[key] = { bonus: index - 2, ccprimary: index % 2 === 0 };
    await fixture.execute({ kind: "siege", key });
    const card = fixture.cards.at(-1);
    assert.equal(card.challengeBase, index % 2 === 0 ? 10 : 17);
    assert.equal(card.roll.formula, `1d20 + ${index - 2} + 2`);
    assert.equal(card.challengeLevel, 0);
    assert.equal(card.challengeModifier, 0);
    assert.equal(card.rollMode, "publicroll");
  }
  assert.equal(fixture.requests.length, 0);
});

test("removed abilities and empty spell damage are rejected before rolling", async () => {
  for (const payload of [{ kind: "siege", key: "str" }, { kind: "spellDamage" }]) {
    const fixture = await setup();
    fixture.context.item = itemFixture(fixture.actor, { type: "spell", system: { spelldmg: { value: "1d6" } } });
    fixture.context.item.system.spelldmg.value = "";
    fixture.context.revalidate = async () => {
      delete fixture.actor.system.abilities.str;
      return fixture.context;
    };
    await assert.rejects(fixture.execute(payload), /unavailable/i);
    assert.equal(fixture.rolls.length + fixture.messages.length + fixture.cards.length, 0);
  }
});

test("bridge permission revoked during evaluation prevents chat/card posting", async () => {
  const fixture = await setup();
  fixture.runtime.Roll.prototype.evaluate = async function () { fixture.actor.isOwner = false; return this; };
  await assert.rejects(fixture.execute({ kind: "siege", key: "str" }), /permission/i);
  assert.equal(fixture.rolls.length, 1);
  assert.equal(fixture.messages.length + fixture.cards.length, 0);
});

test("monster saves handle negative and missing Hit Dice without document updates", async () => {
  for (const number of [-1.8, undefined, "invalid"]) {
    const fixture = await setup({ type: "monster" });
    fixture.actor.system.hitDice.number = number;
    fixture.actor.system.msaves = { value: "<save text>" };
    fixture.actor.update = () => { throw new Error("Unexpected Actor write"); };
    fixture.context.skipDialog = true;
    await fixture.execute({ kind: "monsterSave" });
    assert.equal(fixture.rolls[0].formula, "1d20");
    assert.match(fixture.messages[0].chatData.flavor, /&lt;save text&gt;/);
  }
});

function promptedItem(fixture, type = "feature") {
  const item = itemFixture(fixture.actor, { type });
  item.getRollWorkflowRequest = () => ({
    title: item.name, formula: "1d20 + 3", defaultRollMode: "blindroll", skipDialog: false,
  });
  item.roll = async (options) => { fixture.rolls.push({ item, options }); };
  fixture.context.item = item;
  return item;
}

test("pending Feature and Item rolls stop if the player loses ownership before confirmation", async () => {
  for (const type of ["feature", "item"]) {
    const fixture = await setup();
    const item = promptedItem(fixture, type);
    fixture.adapter.helpers.promptRollWorkflowOptions = async () => {
      fixture.actor.isOwner = false;
      return { situationalModifier: 3, rollMode: "blindroll" };
    };
    await assert.rejects(fixture.execute({ kind: "item" }), /permission/i);
    assert.equal(fixture.rolls.length + item.requests.length, 0);
  }
});

test("prompted Features preserve the blind default and send the selected options once to the fresh Item", async () => {
  const dialog = { situationalModifier: -2, rollMode: "gmroll" };
  const fixture = await setup({ dialog });
  const item = promptedItem(fixture);
  const fresh = { ...item, roll: async (options) => { fixture.rolls.push({ item: fresh, options }); } };
  fixture.context.revalidate = async () => ({ actor: fixture.actor, item: fresh });
  await fixture.execute({ kind: "item" });
  assert.deepEqual(fixture.requests, [item.getRollWorkflowRequest()]);
  assert.equal(item.requests.length, 0);
  assert.equal(fixture.rolls.length, 1);
  assert.equal(fixture.rolls[0].item, fresh);
  assert.deepEqual(fixture.rolls[0].options, dialog);
});

test("changed formula or visibility invalidates the pending Feature", async () => {
  for (const change of [{ formula: "1d6" }, { defaultRollMode: "publicroll" }]) {
    const fixture = await setup();
    const item = promptedItem(fixture);
    const request = item.getRollWorkflowRequest();
    fixture.context.revalidate = async () => {
      item.getRollWorkflowRequest = () => ({ ...request, ...change });
      return { actor: fixture.actor, item };
    };
    await assert.rejects(fixture.execute({ kind: "item" }), /stale/i);
    assert.equal(fixture.rolls.length + item.requests.length, 0);
  }
});

test("canceling an Item generates no roll and spell descriptions never cast", async () => {
  const fixture = await setup({ dialog: null });
  const item = promptedItem(fixture);
  await fixture.execute({ kind: "item" });
  assert.equal(fixture.requests.length, 1);
  assert.equal(fixture.rolls.length + item.requests.length, 0);
  const spell = promptedItem(fixture, "spell");
  spell.getRollWorkflowRequest = () => ({ formula: "", skipDialog: true });
  await fixture.execute({ kind: "item" });
  fixture.context.skipDialog = true;
  await fixture.execute({ kind: "item" });
  assert.deepEqual(spell.requests, []);
  assert.equal(fixture.cards.length, 2);
  for (const card of fixture.cards) {
    assert.equal(card.item, spell);
    assert.deepEqual(card.options, { descriptionOnly: true });
  }
  assert.equal(fixture.requests.length, 1);
});
