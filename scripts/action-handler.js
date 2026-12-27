import { ABILITY_KEYS, encodeAction, escapeHtml, isOwned, localize, tokenDocument } from "./constants.js";

export function createActionHandler(coreApi, workflows, runtime) {
  return class CncActionHandler extends coreApi.ActionHandler {
    isGenericActionExcluded(actionId) {
      // Core's assigned-character fallback can attach an uncontrolled scene token.
      if (["toggleCombat", "toggleVisibility"].includes(actionId)
        && !(this.token ? [this.token] : this.tokens ?? []).some((token) => token?.controlled)) return true;
      return super.isGenericActionExcluded?.(actionId) ?? false;
    }

    async buildSystemActions(groupIds) {
      const groups = new Map();
      const add = (group, name, payload, { item, primary = false, badge, tooltip = name, unavailable = false } = {}) => {
        if (groupIds && !groupIds.includes(group)) return;
        const identity = [payload.actorUuid ?? "selection", payload.kind, payload.itemId ?? payload.key ?? "",
          payload.mode ?? "", ...(payload.tokenUuids ?? [])].join(":");
        const action = {
          // Core's Item Macro extender matches the primary action using the embedded Item ID.
          id: primary ? item.id : `cnc:${identity}`, name, fullName: name, system: { v: 1, ...payload },
          encodedValue: encodeAction(payload, this.delimiter), systemSelected: true,
          tooltip: escapeHtml(unavailable ? `${name}: ${localize(runtime, "CNCREFORGED.UseSheet")}` : tooltip),
          ...(item && { isItem: true, img: item.img }),
          ...(badge !== undefined && { info1: { text: String(badge) } }),
        };
        if (!groups.has(group)) groups.set(group, []);
        groups.get(group).push(action);
      };
      const tokens = (this.token ? [this.token] : this.tokens ?? []).filter((token) => token?.controlled);
      const tokenUuids = [...new Set(tokens.map((token) => tokenDocument(token)?.uuid).filter(Boolean))];
      if (tokenUuids.length) add("combat", localize(runtime, "CNCREFORGED.Initiative"), { kind: "initiative", tokenUuids });
      const actor = this.actor;
      if (isOwned(actor, runtime)) {
        const context = { actorUuid: actor.uuid, ...(this.token?.controlled && { tokenUuid: tokenDocument(this.token).uuid }) };
        const actorAction = (group, name, kind, key, options) => add(group, name, { ...context, kind, ...(key && { key }) }, options);
        actorAction("combat", localize(runtime, "CNCREFORGED.OpenActor"), "openActor");
        if (actor.type === "character") {
          const canSave = typeof actor.sheet?.requestAdjudication === "function";
          const saveLabel = localize(runtime, "TLGCC.SaveAction");
          for (const key of ABILITY_KEYS) {
            const ability = actor.system.abilities?.[key];
            if (!ability) continue;
            const abilityKey = `TLGCC.Ability${key[0].toUpperCase()}${key.slice(1)}`;
            const label = localize(runtime, abilityKey);
            actorAction("attributes", label, workflows.capabilities.siege ? "siege" : "openActor", key,
              { badge: `${ability.value ?? 0}${ability.ccprimary ? " P" : ""}`, unavailable: !workflows.capabilities.siege });
            actorAction("saves", `${label} ${saveLabel}`, canSave ? "save" : "openActor", canSave ? key : `save-${key}`,
              { badge: ability.ccprimary ? "P" : undefined, tooltip: localize(runtime, `${abilityKey}Save`), unavailable: !canSave });
          }
        }
        for (const item of actor.items.values()) {
          const payload = { ...context, itemId: item.id };
          if (item.type === "weapon") {
            const available = workflows.capabilities.modes && typeof actor.sheet?.requestWeaponRoll === "function";
            if (!available) { add("combat", item.name, { ...payload, kind: "openItem" }, { item, primary: true, unavailable: true }); continue; }
            const modes = workflows.weaponModes(item);
            let primary = true;
            for (const mode of ["melee", "ranged"]) {
              if (!(mode === "melee" ? modes.canMelee : modes.canRanged)) continue;
              const label = mode === "melee" ? "TLGCC.Melee" : modes.rangedMode === "thrown" ? "CNCREFORGED.Thrown" : "TLGCC.Ranged";
              const state = item.system.equipped?.value === false ? localize(runtime, "CNCREFORGED.Unequipped") : undefined;
              add("combat", `${item.name} — ${localize(runtime, label)}`, {
                ...payload, kind: "weapon", mode, ...(mode === "ranged" && { rangedMode: modes.rangedMode }),
              }, { item, primary, badge: state });
              primary = false;
            }
          } else {
            let group = item.type === "feature" ? "features" : "inventory";
            let badge;
            if (item.type === "spell") {
              const level = Number(item.system.spell?.spelllevel ?? item.system.spellLevel?.value ?? 0);
              if (!Number.isInteger(level) || level < 0 || level > 9) {
                add("inventory", item.name, { ...payload, kind: "openItem" }, { item, primary: true, unavailable: true });
                continue;
              }
              group = level === 0 ? "cantrips" : `level${level}`;
              badge = item.system.prepared?.value ?? 0;
            } else if (!["feature", "item", "armor", "container"].includes(item.type)) continue;
            const available = item.type === "spell" ? workflows.capabilities.spellDescription : typeof item.requestRoll === "function";
            add(group, item.name, { ...payload, kind: available ? "item" : "openItem" }, { item, primary: true, badge, unavailable: !available });
            if (item.type === "spell" && String(item.system.spelldmg?.value ?? "").trim()) {
              const damageAvailable = typeof actor.sheet?.requestDamageRoll === "function";
              add(group, `${item.name} — ${localize(runtime, "TLGCC.Damage")}`, {
                ...payload, kind: damageAvailable ? "spellDamage" : "openItem",
              }, { item, unavailable: !damageAvailable });
            }
          }
        }
        if (actor.type === "monster") {
          actorAction("combat", localize(runtime, "TLGCC.MonsterSaves"), workflows.capabilities.monsterSave ? "monsterSave" : "openActor",
            workflows.capabilities.monsterSave ? undefined : "monsterSave", { unavailable: !workflows.capabilities.monsterSave });
          if (workflows.capabilities.hitDice && workflows.hitDiceFormula(actor).ok) {
            actorAction("combat", localize(runtime, "CNCREFORGED.HitDice"), "hitDice");
          }
          for (const key of ["xp", "treasureType", "alignment", "size", "type", "intelligence", "move"]) {
            const value = actor.system[key === "intelligence" ? "monsterINT" : key]?.value;
            if (value !== undefined && value !== null && value !== "") {
              actorAction("monsterStats", localize(runtime, `CNCREFORGED.Stats.${key}`), "openActor", key, { badge: value });
            }
          }
        }
        if (actor.type === "unit") {
          for (const field of ["mainAttack", "formationAttack"]) {
            const attack = actor.system[field];
            if (!attack || !(attack.name || attack.damage || attack.bonus)) continue;
            const attackLabel = attack.name || localize(runtime, `CNCREFORGED.${field}`);
            actorAction("combat", attackLabel, workflows.capabilities.unit ? "unit" : "openActor",
              field, { unavailable: !workflows.capabilities.unit });
            if (String(attack.damage ?? "").trim()) {
              actorAction("combat", `${attackLabel} — ${localize(runtime, "TLGCC.Damage")}`, workflows.capabilities.unit ? "unit" : "openActor",
                field === "mainAttack" ? "mainDamage" : "formationDamage", { unavailable: !workflows.capabilities.unit });
            }
          }
          if (Number.isFinite(Number.parseInt(String(actor.system.morale?.value ?? ""), 10))) {
            actorAction("combat", localize(runtime, "CNCREFORGED.Morale"), workflows.capabilities.unit ? "unit" : "openActor",
              "morale", { unavailable: !workflows.capabilities.unit });
          }
          for (const key of ["unitType", "level", "sizeRatio", "savesPrimes", "squadCount", "move"]) {
            const value = actor.system[key]?.value;
            if (value !== undefined && value !== null && value !== "") actorAction("unitStats", localize(runtime, `CNCREFORGED.Stats.${key}`), "openActor", key, { badge: value });
          }
        }
      }
      for (const [id, actions] of groups) this.addActions(actions, { id, type: "system" });
    }
  };
}
