import assert from "node:assert/strict";
import test from "node:test";
import { createRollHandler } from "../scripts/roll-handler.js";
import { encodeAction, decodeAction } from "../scripts/constants.js";
import { coreApi, createRuntime } from "./fixtures/runtime.mjs";
import { actorFixture, itemFixture, tokenFixture } from "./fixtures/documents.mjs";

function setup() {
  const harness = createRuntime();
  const actor = actorFixture({ uuid: "Scene.scene-1.Token.token-1.Actor.actor-1" });
  const token = tokenFixture(actor);
  const item = itemFixture(actor, { type: "weapon" });
  harness.documents.set(actor.uuid, actor);
  harness.documents.set(token.document.uuid, token.document);
  const calls = [];
  const workflows = { execute: async (...args) => { calls.push(args); } };
  const Handler = createRollHandler(coreApi, workflows, harness.runtime);
  const handler = new Handler();
  handler.hudManager = { actor, token, tokens: [token] };
  const payload = { kind: "weapon", actorUuid: actor.uuid, tokenUuid: token.document.uuid, itemId: item.id, mode: "melee" };
  return { ...harness, actor, token, item, calls, handler, workflows, payload,
    click: (value = payload) => handler.handleActionClick({}, encodeAction(value)),
  };
}

test("payload encoding round-trips delimiters and rejects unexpected commands/fields", () => {
  const payload = { kind: "item", actorUuid: "Actor.actor", itemId: "id|é" };
  assert.deepEqual(decodeAction(encodeAction(payload)), { v: 1, ...payload });
  for (const value of [{ ...payload, kind: "deleteActor" }, { ...payload, formula: "1d20" },
    { ...payload, v: 2 }, { ...payload, actorUuid: null }]) assert.throws(() => decodeAction(encodeAction(value)));
});

test("save clicks require a valid ability on the owned character and captured token", async () => {
  const fixture = setup();
  const { actorUuid, tokenUuid } = fixture.payload;
  const save = { kind: "save", key: "dex", actorUuid, tokenUuid };
  assert.throws(() => decodeAction(encodeAction({ ...save, key: "monster" })), /ability/);
  await fixture.click(save);
  await fixture.click({ ...save, tokenUuid: "Token.other" });
  fixture.actor.type = "monster";
  await fixture.click(save);
  fixture.actor.type = "character";
  fixture.actor.isOwner = false;
  await fixture.click(save);
  assert.equal(fixture.calls.length, 1);
  assert.deepEqual(fixture.calls[0][0], { v: 1, ...save });
  assert.equal(fixture.notifications.length, 3);
});

test("click resolves the captured synthetic Actor and passes the live embedded Item", async () => {
  const fixture = setup();
  await fixture.click();
  assert.equal(fixture.calls.length, 1);
  assert.equal(fixture.calls[0][1].actor, fixture.actor);
  assert.equal(fixture.calls[0][1].item, fixture.item);
  assert.equal(fixture.calls[0][1].skipDialog, false);
});

test("unmodified right-click opens the Item and does not dispatch a workflow", async () => {
  const fixture = setup();
  fixture.handler.hudManager.isRightClick = true;
  await fixture.click();
  assert.equal(fixture.item.renders.length, 1);
  assert.equal(fixture.calls.length, 0);
});

test("right-click catches asynchronous sheet failures and allows a later retry", async () => {
  const fixture = setup();
  fixture.handler.hudManager.isRightClick = true;
  let rejectRender;
  const rendering = new Promise((_resolve, reject) => { rejectRender = reject; });
  // Keep the red reproduction handled by the runner while checking whether
  // the dispatcher itself observes the same rejected sheet promise.
  rendering.catch(() => {});
  fixture.item.sheet.render = () => rendering;
  const click = fixture.click();
  await new Promise((resolve) => setImmediate(resolve));
  rejectRender(new Error("Expected sheet rendering failure"));
  await click;
  assert.equal(fixture.diagnostics.length, 1);
  assert.equal(fixture.notifications.length, 1);
  assert.equal(fixture.calls.length, 0);
  let retries = 0;
  fixture.item.sheet.render = async () => { retries++; };
  await fixture.click();
  assert.equal(retries, 1);
  assert.equal(fixture.diagnostics.length, 1);
});

test("right-click suppresses duplicates until asynchronous sheet rendering finishes", async () => {
  const fixture = setup();
  fixture.handler.hudManager.isRightClick = true;
  let finishRender;
  let renders = 0;
  const rendering = new Promise((resolve) => { finishRender = resolve; });
  fixture.item.sheet.render = () => { renders++; return rendering; };
  const first = fixture.click();
  await new Promise((resolve) => setImmediate(resolve));
  await fixture.click();
  finishRender();
  await first;
  assert.equal(renders, 1);
  assert.equal(fixture.diagnostics.length + fixture.notifications.length + fixture.calls.length, 0);
});

test("Ctrl skips the system dialog without injecting a roll mode", async () => {
  const fixture = setup();
  fixture.handler.hudManager.isCtrl = true;
  await fixture.click();
  assert.equal(fixture.calls[0][1].skipDialog, true);
  assert.equal(fixture.calls[0][1].rollMode, undefined);
});

test("stale selection, deleted Actor/Item, denied owner, and forged Item type never dispatch", async () => {
  const mutations = [
    (fixture) => { fixture.handler.hudManager.actor = actorFixture(); },
    (fixture) => { fixture.documents.delete(fixture.actor.uuid); },
    (fixture) => { fixture.documents.delete(fixture.token.document.uuid); },
    (fixture) => { fixture.actor.items.clear(); },
    (fixture) => { fixture.actor.isOwner = false; },
    (fixture) => { fixture.item.type = "feature"; },
  ];
  for (const mutate of mutations) {
    const fixture = setup(); mutate(fixture); await fixture.click();
    assert.equal(fixture.calls.length, 0);
    assert.equal(fixture.notifications.length, 1);
  }
});

test("post-dialog revalidation stays on the captured Actor and checks live ownership", async () => {
  const fixture = setup();
  let checked = false;
  fixture.workflows.execute = async (_payload, context) => {
    fixture.handler.hudManager.actor = actorFixture();
    assert.equal((await context.revalidate()).actor, fixture.actor);
    fixture.actor.isOwner = false;
    await assert.rejects(context.revalidate(), /permission/i);
    checked = true;
  };
  await fixture.click();
  assert.equal(checked, true);
});

test("pending duplicate clicks are ignored; rejected requests release the guard", async () => {
  const fixture = setup();
  let release;
  let requests = 0;
  fixture.workflows.execute = async () => { requests++; await new Promise((resolve) => { release = resolve; }); throw new Error("Rejected request"); };
  const first = fixture.click();
  await new Promise((resolve) => setImmediate(resolve));
  await fixture.click();
  assert.equal(requests, 1);
  release(); await first;
  fixture.workflows.execute = async () => { requests++; };
  await fixture.click();
  assert.equal(requests, 2);
  assert.equal(fixture.diagnostics.length, 1);
});

test("informational movement opens the Actor sheet without a chat workflow", async () => {
  const fixture = setup();
  await fixture.click({ kind: "openActor", actorUuid: fixture.actor.uuid, key: "move" });
  assert.equal(fixture.actor.renders.length, 1);
  assert.equal(fixture.calls.length, 0);
});

test("initiative targets only the selected token's existing combatants", async () => {
  const fixture = setup();
  const rolled = [];
  fixture.runtime.game.combat = {
    scene: { id: "scene-1" },
    getCombatantsByToken: (document) => document.id === "token-1" ? [
      { id: "combatant-1", sceneId: "scene-1", isOwner: true },
      { id: "other-scene", sceneId: "scene-2", isOwner: true },
    ] : [],
    rollInitiative: async (ids, options) => rolled.push({ ids, options }),
  };
  await fixture.click({ kind: "initiative", tokenUuids: [fixture.token.document.uuid] });
  assert.deepEqual(rolled, [{ ids: ["combatant-1"], options: undefined }]);
  assert.equal(fixture.calls.length, 0);
});

test("initiative without an active combat reports the problem and creates nothing", async () => {
  const fixture = setup();
  await fixture.click({ kind: "initiative", tokenUuids: [fixture.token.document.uuid] });
  assert.equal(fixture.notifications.length, 1);
  assert.equal(fixture.calls.length, 0);
});

test("initiative refuses a Combat changed while token resolution is pending", async () => {
  const fixture = setup();
  const rolled = [];
  const combat = { scene: { id: "scene-1" },
    getCombatantsByToken: () => [{ id: "old-combatant", isOwner: true }],
    rollInitiative: async (ids) => rolled.push(ids),
  };
  fixture.runtime.game.combat = combat;
  fixture.runtime.fromUuid = async (uuid) => {
    fixture.runtime.game.combat = { ...combat };
    return fixture.documents.get(uuid);
  };
  await fixture.click({ kind: "initiative", tokenUuids: [fixture.token.document.uuid] });
  assert.deepEqual(rolled, []);
  assert.equal(fixture.notifications.length, 1);
});

test("multiple-token initiative deduplicates eligible linked tokens and skips denied or absent combatants", async () => {
  const fixture = setup();
  const second = tokenFixture(fixture.actor, "token-2");
  const denied = tokenFixture(actorFixture({ uuid: "Actor.denied", owned: false }), "denied");
  const missing = tokenFixture(fixture.actor, "missing");
  fixture.handler.hudManager = { tokens: [fixture.token, second, denied, missing] };
  for (const token of [second, denied, missing]) fixture.documents.set(token.document.uuid, token.document);
  const rolled = [];
  fixture.runtime.game.combat = { scene: { id: "scene-1" },
    getCombatantsByToken: (token) => token.id === "missing" ? [] : [{ id: `c-${token.id}`, isOwner: true }],
    rollInitiative: async (ids) => rolled.push(ids),
  };
  await fixture.click({ kind: "initiative", tokenUuids: [fixture.token.document.uuid, second.document.uuid,
    second.document.uuid, denied.document.uuid, missing.document.uuid] });
  assert.deepEqual(rolled, [["c-token-1", "c-token-2"]]);
  assert.equal(fixture.notifications.length, 1);
});

test("different pending actions keep their own context while a duplicate stays guarded", async () => {
  const fixture = setup();
  let release;
  fixture.workflows.execute = async (payload) => {
    fixture.calls.push(payload.kind);
    if (payload.kind === "weapon") await new Promise((resolve) => { release = resolve; });
  };
  const first = fixture.click();
  await new Promise((resolve) => setImmediate(resolve));
  fixture.item.type = "feature";
  await fixture.click({ kind: "item", actorUuid: fixture.actor.uuid, tokenUuid: fixture.token.document.uuid, itemId: fixture.item.id });
  await fixture.click();
  assert.deepEqual(fixture.calls, ["weapon", "item"]);
  release(); await first;
});

test("a no-longer-controlled token cannot dispatch stale initiative or token-bound actions", async () => {
  for (const kind of ["initiative", "weapon"]) {
    const fixture = setup();
    fixture.token.controlled = false;
    const rolls = [];
    fixture.runtime.game.combat = { getCombatantsByToken: () => [{ id: "c", isOwner: true }],
      rollInitiative: async (ids) => rolls.push(ids),
    };
    await fixture.click(kind === "initiative" ? { kind, tokenUuids: [fixture.token.document.uuid] } : fixture.payload);
    assert.equal(rolls.length + fixture.calls.length, 0);
    assert.equal(fixture.notifications.length, 1);
  }
});

test("actor-only Item clicks remain on the assigned Actor despite an uncontrolled synthetic candidate", async () => {
  const fixture = setup();
  const assigned = actorFixture();
  const item = itemFixture(assigned);
  fixture.documents.set(assigned.uuid, assigned);
  fixture.handler.hudManager.actor = assigned;
  fixture.token.controlled = false;
  await fixture.click({ kind: "item", actorUuid: assigned.uuid, itemId: item.id });
  assert.equal(fixture.calls.length, 1);
  assert.equal(fixture.calls[0][1].actor, assigned);
  assert.equal(fixture.calls[0][1].item, item);
});
