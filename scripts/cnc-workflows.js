import { SYSTEM_ID, escapeHtml, isOwned, localize } from "./constants.js";

const SYSTEM_EXPORTS = {
  "scripts/equipment-rules.js": ["determineLegacyWeaponAttackType"],
  "scripts/roll-helpers.js": ["getWeaponAttackModes", "buildBonusRollFormula", "appendRollFormulaModifier"],
  "scripts/roll-workflow.js": ["promptRollWorkflowOptions"],
  "scripts/actor-siege-workflow.js": ["buildSiegeCheck", "siegeBonusRows", "createSiegeCheckChatCard"],
  "scripts/actor-derived-data.js": ["preparedCharacterEncumbrance"],
  "scripts/spell-preparation.js": ["requestSpellCast"],
  "scripts/adjudication.js": ["askKeeper"],
  "scripts/roll-mode-helpers.js": ["getRollToMessageOptions"],
  "scripts/monster-token-initialization.js": ["buildMonsterHitPointFormula"],
};

/** Import each installed system module once, without copying its implementation. */
export async function loadCncWorkflows({ runtime = globalThis, importModule = (url) => import(url) } = {}) {
  const helpers = {};
  await Promise.all(Object.entries(SYSTEM_EXPORTS).map(async ([filename, names]) => {
    try {
      const route = runtime.foundry.utils.getRoute(`systems/${SYSTEM_ID}/${filename}`);
      const imported = await importModule(route);
      for (const name of names) {
        if (typeof imported[name] === "function") helpers[name] = imported[name];
        else runtime.console.warn(`C&C Reforged | System export unavailable: ${filename}: ${name}`);
      }
    } catch (error) {
      runtime.console.warn(`C&C Reforged | System workflow unavailable: ${filename}`, error);
    }
  }));
  const has = (...names) => names.every((name) => typeof helpers[name] === "function");
  const common = ["promptRollWorkflowOptions", "appendRollFormulaModifier", "getRollToMessageOptions"];
  const workflows = {
    capabilities: {
      modes: has("getWeaponAttackModes", "determineLegacyWeaponAttackType"),
      siege: has("promptRollWorkflowOptions", "buildSiegeCheck", "siegeBonusRows", "createSiegeCheckChatCard",
        "preparedCharacterEncumbrance", "askKeeper"),
      spellDescription: has("requestSpellCast"),
      monsterSave: has(...common),
      hitDice: has(...common, "buildMonsterHitPointFormula"),
      unit: has(...common, "buildBonusRollFormula"),
    },
    weaponModes: (item) => helpers.getWeaponAttackModes(item, {
      determineLegacyWeaponAttackType: helpers.determineLegacyWeaponAttackType,
    }),
    hitDiceFormula: (actor) => helpers.buildMonsterHitPointFormula(actor.system.hitDice),
    helpers,
  };
  const getMode = () => runtime.game.settings.get("core", "rollMode") ?? "publicroll";
  const abilityLabel = (key) => localize(runtime, `TLGCC.Ability${key[0].toUpperCase()}${key.slice(1)}`);
  const siegeBase = (isPrime) => {
    const value = Number(runtime.game.settings.get(SYSTEM_ID, isPrime ? "primeSiegeChallengeBase" : "secondarySiegeChallengeBase"));
    return Number.isFinite(value) ? value : isPrime ? 12 : 18;
  };

  // Only request assembly belongs here. The system owns dialogs, cards, and combat rules.
  const buildRequest = (payload, actor, options) => {
    if (payload.kind === "siege") {
      const ability = actor.system.abilities?.[payload.key];
      if (!ability) throw new Error("Ability unavailable");
      const label = abilityLabel(payload.key);
      const siege = helpers.buildSiegeCheck({
        system: actor.system, abilityKey: payload.key, challengeBase: siegeBase(ability.ccprimary), options,
        encumbrance: helpers.preparedCharacterEncumbrance(actor.system, actor.items, {
          enabled: runtime.game.settings.get(SYSTEM_ID, "enableEncumbrance") ?? false,
        }),
      });
      return {
        title: `${actor.name} · ${label} ${localize(runtime, "TLGCC.SiegeCheck")}`,
        formula: siege.formula, isSiegeCheck: true, siege, isPrime: siege.isPrime, challengeBase: siege.challengeBase,
        bonusRows: helpers.siegeBonusRows(siege, false, label),
      };
    }
    if (payload.kind === "monsterSave") {
      const bonus = Math.max(0, Math.floor(Number(actor.system.hitDice?.number) || 0));
      return { title: localize(runtime, "TLGCC.MonsterSaves"), formula: `1d20${bonus ? ` + ${bonus}` : ""}` };
    }
    if (payload.kind === "hitDice") {
      const formula = workflows.hitDiceFormula(actor);
      if (!formula.ok) throw new Error("Invalid Hit Dice formula");
      return { title: localize(runtime, "CNCREFORGED.HitDice"), formula: formula.formula };
    }
    if (payload.kind === "unit") {
      if (payload.key === "morale") {
        const bonus = Number.parseInt(String(actor.system.morale?.value ?? ""), 10);
        if (!Number.isFinite(bonus)) throw new Error("Morale unavailable");
        return { title: localize(runtime, "CNCREFORGED.Morale"), formula: helpers.buildBonusRollFormula(bonus) };
      }
      const field = payload.key.startsWith("main") ? "mainAttack" : "formationAttack";
      const attack = actor.system[field];
      if (!attack || !(attack.name || attack.damage || attack.bonus)) throw new Error("Unit attack unavailable");
      const isDamage = payload.key.endsWith("Damage");
      const formula = isDamage ? String(attack.damage ?? "").trim() : helpers.buildBonusRollFormula(attack.bonus);
      if (!formula) throw new Error("Unit damage unavailable");
      return { title: `${attack.name || localize(runtime, `CNCREFORGED.${field}`)}${isDamage ? ` ${localize(runtime, "TLGCC.Damage")}` : ""}`, formula };
    }
    throw new Error("Unsupported workflow");
  };

  workflows.execute = async (payload, context) => {
    let { actor, item } = context;
    if (!isOwned(actor, runtime)) throw new Error("Permission denied");
    if (payload.kind === "save") {
      if (!actor.system.abilities?.[payload.key] || typeof actor.sheet?.requestAdjudication !== "function") {
        throw new Error("Save workflow unavailable");
      }
      // Like the sheet's Save button, always prompt for a ruling, even with Ctrl.
      return actor.sheet.requestAdjudication({ ability: payload.key, save: true });
    }
    if (payload.kind === "weapon") {
      if (!workflows.capabilities.modes || typeof actor.sheet?.requestWeaponRoll !== "function") throw new Error("Weapon workflow unavailable");
      const modes = workflows.weaponModes(item);
      if (payload.mode === "melee" ? !modes.canMelee : !modes.canRanged || payload.rangedMode !== modes.rangedMode) {
        throw new Error("Stale weapon mode");
      }
      return actor.sheet.requestWeaponRoll(item, { attackType: payload.mode, skipDialog: context.skipDialog });
    }
    if (payload.kind === "spellDamage") {
      if (!String(item.system.spelldmg?.value ?? "").trim() || typeof actor.sheet?.requestDamageRoll !== "function") {
        throw new Error("Spell damage unavailable");
      }
      return actor.sheet.requestDamageRoll(item, { skipDialog: context.skipDialog });
    }
    const refresh = async () => {
      const fresh = context.revalidate ? await context.revalidate() : context;
      if (!isOwned(fresh.actor, runtime)) throw new Error("Permission denied");
      return fresh;
    };
    if (payload.kind === "item") {
      if (item.type === "spell") {
        if (!workflows.capabilities.spellDescription) throw new Error("Spell description unavailable");
        return helpers.requestSpellCast(item, { descriptionOnly: true });
      }
      if (typeof item.requestRoll !== "function") throw new Error("Item workflow unavailable");
      const request = item.getRollWorkflowRequest?.();
      if (context.skipDialog || request?.skipDialog) {
        // Omitting rollMode lets the system preserve per-Item blind defaults.
        return item.requestRoll({ skipDialog: context.skipDialog });
      }
      // C&C requestRoll proceeds directly from confirmation to roll without rechecking access.
      if (!request || !has("promptRollWorkflowOptions")) throw new Error("Item workflow unavailable");
      const type = item.type;
      const options = await helpers.promptRollWorkflowOptions(request);
      if (!options) return;
      const fresh = await refresh();
      const current = fresh.item?.getRollWorkflowRequest?.();
      if (!current || fresh.item.type !== type || current.formula !== request.formula ||
          current.defaultRollMode !== request.defaultRollMode) throw new Error("Stale Item request");
      return fresh.item.roll(options);
    }
    if (!workflows.capabilities[payload.kind]) throw new Error("System workflow unavailable");
    const options = context.skipDialog ? { situationalModifier: 0, rollMode: getMode() }
      : await helpers.promptRollWorkflowOptions(buildRequest(payload, actor));
    if (!options) return;
    ({ actor } = await refresh());
    const request = buildRequest(payload, actor, options);
    const rollMode = options.rollMode ?? getMode();
    if (request.siege) {
      // A private player request must never fall through to a local roll.
      if (options.hiddenChallenge && !runtime.game.user.isGM) {
        if (!helpers.askKeeper(actor, payload.key, false, rollMode)) {
          runtime.ui.notifications.warn(localize(runtime, "TLGCC.CKRequestFailed"));
        }
        return;
      }
      const roll = new runtime.Roll(request.siege.formula);
      await roll.evaluate();
      ({ actor } = await refresh());
      return helpers.createSiegeCheckChatCard({ actor, abilityLabel: abilityLabel(payload.key),
        ...request.siege, hidden: Boolean(options.hiddenChallenge), roll, rollMode,
      });
    }
    const formula = helpers.appendRollFormulaModifier(request.formula, options.situationalModifier ?? 0);
    const roll = new runtime.Roll(formula, actor.getRollData());
    await roll.evaluate();
    ({ actor } = await refresh());
    let label = request.title;
    if (payload.kind === "monsterSave") label += ` (${localize(runtime, "TLGCC.Level")} ${Number(actor.system.hitDice?.number) || 0})${actor.system.msaves?.value ? ` (${actor.system.msaves.value})` : ""}`;
    let flavor = `Roll: <b>${escapeHtml(label)}</b>`;
    if (payload.kind !== "unit" && (runtime.game.settings.get(SYSTEM_ID, "showDetailedFormulas") ?? true)) flavor += `<br><em>(${escapeHtml(formula)})</em>`;
    await roll.toMessage({ speaker: runtime.ChatMessage.getSpeaker({ actor }), flavor }, helpers.getRollToMessageOptions(rollMode, getMode()));
    return roll;
  };
  return workflows;
}
