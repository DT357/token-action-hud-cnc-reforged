export const MODULE_ID = "token-action-hud-cnc-reforged";
export const SYSTEM_ID = "castles-and-crusades";
export const CORE_API_FAMILY = "2.1";
export const ABILITY_KEYS = ["str", "dex", "con", "int", "wis", "cha"];

export function localize(runtime, key) {
  return runtime.game.i18n.localize(key);
}

export function isOwned(actor, runtime) {
  return Boolean(actor && (runtime.game.user.isGM || actor.isOwner));
}

export function tokenDocument(token) { return token?.document ?? token; }

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

const ACTION_FIELDS = {
  weapon: ["itemId", "mode", "rangedMode"], item: ["itemId"], spellDamage: ["itemId"],
  openItem: ["itemId"], openActor: ["key"], siege: ["key"], save: ["key"], monsterSave: [], hitDice: [],
  unit: ["key"], initiative: ["tokenUuids"],
};

export function encodeAction(payload, delimiter = "|") {
  return `cnc${delimiter}${encodeURIComponent(JSON.stringify({ v: 1, ...payload }))}`;
}

export function decodeAction(value, delimiter = "|") {
  if (typeof value !== "string" || !value.startsWith(`cnc${delimiter}`) || value.length > 16384) {
    throw new Error("Invalid action payload");
  }
  const payload = JSON.parse(decodeURIComponent(value.slice(3 + delimiter.length)));
  const fields = ACTION_FIELDS[payload?.kind];
  const validString = (field) => typeof field === "string" && field.length > 0 && field.length <= 512;
  if (payload?.v !== 1 || !fields || Array.isArray(payload)) throw new Error("Unknown action");
  const allowed = new Set(["v", "kind", ...fields, ...(payload.kind === "initiative" ? [] : ["actorUuid", "tokenUuid"])]);
  if (Object.keys(payload).some((key) => !allowed.has(key))) throw new Error("Unknown action field");
  if (payload.kind === "initiative") {
    if (!Array.isArray(payload.tokenUuids) || !payload.tokenUuids.length || payload.tokenUuids.length > 100
      || !payload.tokenUuids.every(validString)) throw new Error("Invalid token selection");
  } else {
    if (!validString(payload.actorUuid) || (payload.tokenUuid !== undefined && !validString(payload.tokenUuid))) {
      throw new Error("Invalid actor context");
    }
    if (fields.includes("itemId") && !validString(payload.itemId)) throw new Error("Invalid Item");
  }
  if (payload.kind === "weapon" && (!["melee", "ranged"].includes(payload.mode)
    || (payload.mode === "ranged" && !["thrown", "propelled"].includes(payload.rangedMode)))) throw new Error("Invalid weapon mode");
  if (["siege", "save"].includes(payload.kind) && !ABILITY_KEYS.includes(payload.key)) throw new Error("Invalid ability");
  if (payload.kind === "unit" && !["mainAttack", "mainDamage", "formationAttack", "formationDamage", "morale"].includes(payload.key)) {
    throw new Error("Invalid unit action");
  }
  return payload;
}
