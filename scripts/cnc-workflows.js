import { SYSTEM_ID, escapeHtml, isOwned, localize } from "./constants.js";

const SYSTEM_EXPORTS = {
  "castles_crusades.js": ["determineLegacyWeaponAttackType", "createDamageChatCard"],
  "scripts/roll-helpers.js": ["getWeaponAttackModes", "buildBonusRollFormula", "appendRollFormulaModifier"],
  "scripts/roll-workflow.js": ["promptRollWorkflowOptions"],
  "scripts/actor-siege-workflow.js": ["createSiegeCheckChatCard"],
  "scripts/actor-combat-workflow.js": ["postTargetedDamageCards"],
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
      siege: has(...common, "createSiegeCheckChatCard"),
      spellDamage: has(...common, "postTargetedDamageCards", "createDamageChatCard"),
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
  const buildRequest = (payload, actor, item) => {
    if (payload.kind === "siege") {
      const ability = actor.system.abilities?.[payload.key];
      if (!ability) throw new Error("Ability unavailable");
      const isPrime = Boolean(ability.ccprimary);
      return {
        title: `${abilityLabel(payload.key)} ${localize(runtime, "TLGCC.SiegeCheck")}`,
        formula: `1d20 + ${Number(ability.bonus) || 0} + ${Number(actor.system.level?.value) || 0}`,
        isSiegeCheck: true, isPrime, challengeBase: siegeBase(isPrime),
      };
    }
    if (payload.kind === "spellDamage") {
      const formula = String(item.system.spelldmg?.value ?? "").trim();
      if (!formula) throw new Error("Spell damage unavailable");
      return { title: `${localize(runtime, "TLGCC.Damage")} - ${item.name}`, formula, modifierLabel: "TLGCC.DamageModifier" };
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
    if (payload.kind === "weapon") {
      if (!workflows.capabilities.modes || typeof actor.sheet?.requestWeaponRoll !== "function") throw new Error("Weapon workflow unavailable");
      const modes = workflows.weaponModes(item);
      if (payload.mode === "melee" ? !modes.canMelee : !modes.canRanged || payload.rangedMode !== modes.rangedMode) {
        throw new Error("Stale weapon mode");
      }
      return actor.sheet.requestWeaponRoll(item, { attackType: payload.mode, skipDialog: context.skipDialog });
    }
    if (payload.kind === "item") {
      if (typeof item.requestRoll !== "function") throw new Error("Item workflow unavailable");
      // Omitting rollMode lets the system preserve per-Item blind defaults.
      return item.requestRoll({ skipDialog: context.skipDialog });
    }
    if (!workflows.capabilities[payload.kind]) throw new Error("System workflow unavailable");
    const refresh = async () => {
      const fresh = context.revalidate ? await context.revalidate() : context;
      if (!isOwned(fresh.actor, runtime)) throw new Error("Permission denied");
      return fresh;
    };
    let request = buildRequest(payload, actor, item);
    const options = context.skipDialog ? { situationalModifier: 0, rollMode: getMode(), challengeLevel: 0, challengeModifier: 0 }
      : await helpers.promptRollWorkflowOptions(request);
    if (!options) return;
    ({ actor, item } = await refresh());
    request = buildRequest(payload, actor, item);
    const formula = helpers.appendRollFormulaModifier(request.formula, options.situationalModifier ?? 0);
    const rollMode = options.rollMode ?? getMode();
    if (payload.kind === "spellDamage") {
      const targets = Array.from(runtime.game.user.targets ?? []).filter(Boolean);
      if (targets.length) {
        return helpers.postTargetedDamageCards({ actor, item, formula, rollMode, targetedTokens: targets,
          createDamageCard: helpers.createDamageChatCard,
          notifyMissingTarget: (target) => runtime.ui.notifications.warn(runtime.game.i18n.format("TLGCC.ChatActionTargetMissing", { target })),
          targetFallback: localize(runtime, "TLGCC.Target"),
        });
      }
    }
    const roll = new runtime.Roll(formula, actor.getRollData());
    await roll.evaluate();
    ({ actor, item } = await refresh());
    if (payload.kind === "siege") {
      return helpers.createSiegeCheckChatCard({ actor, abilityLabel: abilityLabel(payload.key), isPrime: request.isPrime,
        challengeBase: request.challengeBase, challengeLevel: options.challengeLevel ?? 0,
        challengeModifier: options.challengeModifier ?? 0, roll, rollMode,
      });
    }
    let label = request.title;
    if (payload.kind === "spellDamage") label = `${localize(runtime, "TLGCC.Damage")} → ${item.name}`;
    if (payload.kind === "monsterSave") label += ` (${localize(runtime, "TLGCC.Level")} ${Number(actor.system.hitDice?.number) || 0})${actor.system.msaves?.value ? ` (${actor.system.msaves.value})` : ""}`;
    let flavor = `Roll: <b>${escapeHtml(label)}</b>`;
    if (payload.kind !== "unit" && (runtime.game.settings.get(SYSTEM_ID, "showDetailedFormulas") ?? true)) flavor += `<br><em>(${escapeHtml(formula)})</em>`;
    await roll.toMessage({ speaker: runtime.ChatMessage.getSpeaker({ actor }), flavor }, helpers.getRollToMessageOptions(rollMode, getMode()));
    return roll;
  };
  return workflows;
}
