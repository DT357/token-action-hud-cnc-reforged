export function actorFixture({ type = "character", uuid = "Actor.actor-1", system = {}, owned = true } = {}) {
  const renders = [];
  return {
    id: uuid.split(".").at(-1), uuid, type, name: "Fixture actor", isOwner: owned,
    system: {
      level: { value: 2 }, abilities: { str: { value: 16, bonus: 2, ccprimary: true } },
      move: { value: "0" }, ...system,
    },
    items: new Map(), sheet: { render: (...args) => renders.push(args) }, renders,
    getRollData() { return { ...this.system, lvl: this.system.level?.value }; },
  };
}

export function itemFixture(actor, { id = "item-1", type = "feature", system = {}, modes } = {}) {
  const requests = [];
  const renders = [];
  const item = {
    id, uuid: `${actor.uuid}.Item.${id}`, actor, type, name: "Fixture item", system,
    requests, renders, testModes: modes,
    requestRoll: async (options) => { requests.push(options); },
    sheet: { render: (...args) => renders.push(args) },
    update() { throw new Error("Unexpected Item write"); },
  };
  actor.items.set(id, item);
  return item;
}

export function tokenFixture(actor, id = "token-1", sceneId = "scene-1") {
  const document = { uuid: `Scene.${sceneId}.Token.${id}`, id, actor, parent: { id: sceneId } };
  return { document, actor, controlled: true };
}

export function actionWorkflows() {
  return {
    capabilities: { modes: true, siege: true, spellDescription: true, monsterSave: true, hitDice: true, unit: true },
    weaponModes: (item) => item.testModes,
    hitDiceFormula: () => ({ ok: true, formula: "2d8" }),
  };
}
