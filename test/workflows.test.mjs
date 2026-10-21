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
    createDamageChatCard: async () => {},
    postTargetedDamageCards: async (card) => { cards.push(card); },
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

test("untargeted spell damage supplies actor data, escapes flavor, and leaves preparation alone", async () => {
  const fixture = await setup();
  fixture.context.item = itemFixture(fixture.actor, { type: "spell", system: {
    spelldmg: { value: "1d6 + @lvl" }, prepared: { value: 0 },
  } });
  fixture.context.item.name = "<img src=x>";
  await fixture.execute({ kind: "spellDamage" });
  assert.equal(fixture.rolls[0].formula, "1d6 + @lvl + 3");
  assert.equal(fixture.rolls[0].rollData.lvl, 2);
  assert.deepEqual(fixture.messages[0].options, { messageMode: "gm" });
  assert.match(fixture.messages[0].chatData.flavor, /&lt;img src=x&gt;/);
  assert.equal(fixture.context.item.system.prepared.value, 0);
});

test("targeted spell damage delegates system card creation using targets at confirmation", async () => {
  const fixture = await setup();
  fixture.context.item = itemFixture(fixture.actor, { type: "spell", system: { spelldmg: { value: "1d6" } } });
  const target = { name: "Target" };
  fixture.helpers.promptRollWorkflowOptions = async (request) => {
    fixture.runtime.game.user.targets.add(target);
    return { situationalModifier: 0, rollMode: "blindroll" };
  };
  // The imported helper reference is captured at initialization; replace it in the adapter's reviewed helper table.
  fixture.adapter.helpers.promptRollWorkflowOptions = fixture.helpers.promptRollWorkflowOptions;
  await fixture.execute({ kind: "spellDamage" });
  assert.deepEqual(fixture.cards[0].targetedTokens, [target]);
  assert.equal(fixture.cards[0].createDamageCard, fixture.helpers.createDamageChatCard);
  assert.equal(fixture.cards[0].rollMode, "blindroll");
  assert.equal(fixture.rolls.length + fixture.messages.length, 0);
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

test("bridge revalidation rejects removed abilities and emptied spell damage before rolling", async () => {
  for (const payload of [{ kind: "siege", key: "str" }, { kind: "spellDamage" }]) {
    const fixture = await setup();
    fixture.context.item = itemFixture(fixture.actor, { type: "spell", system: { spelldmg: { value: "1d6" } } });
    fixture.context.revalidate = async () => {
      delete fixture.actor.system.abilities.str;
      fixture.context.item.system.spelldmg.value = "";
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
