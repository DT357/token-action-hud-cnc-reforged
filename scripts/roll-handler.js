import { decodeAction, isOwned, localize, tokenDocument } from "./constants.js";

export function createRollHandler(coreApi, workflows, runtime) {
  return class CncRollHandler extends coreApi.RollHandler {
    #pending = new Set();

    /** Core does not await this method; every rejection must terminate inside it. */
    async handleActionClick(event, buttonValue) {
      let pendingKey;
      let locked = false;
      try {
        const snapshot = {
          actorUuid: this.actor?.uuid, tokenUuid: this.token?.controlled ? tokenDocument(this.token)?.uuid : undefined,
          tokenUuids: (this.token ? [this.token] : this.tokens ?? []).filter((token) => token?.controlled).map((token) => tokenDocument(token).uuid),
          skipDialog: Boolean(this.isCtrl || event?.ctrlKey), renderItem: this.isRenderItem(),
        };
        const payload = decodeAction(buttonValue, this.delimiter);
        if (payload.kind === "initiative") {
          const same = [...new Set(payload.tokenUuids)].sort().join("|") === [...new Set(snapshot.tokenUuids)].sort().join("|");
          if (!same) throw new Error("Stale token selection");
        } else if (payload.actorUuid !== snapshot.actorUuid || (payload.tokenUuid && payload.tokenUuid !== snapshot.tokenUuid)) {
          throw new Error("Stale actor context");
        }
        pendingKey = JSON.stringify([payload.kind, payload.actorUuid, payload.itemId, payload.key, payload.mode,
          [...(payload.tokenUuids ?? [])].sort(), snapshot.renderItem]);
        if (this.#pending.has(pendingKey)) return;
        this.#pending.add(pendingKey);
        locked = true;
        if (payload.kind === "initiative") return await this.#initiative(payload);
        const revalidate = () => this.#resolve(payload);
        const context = await revalidate();
        // Core's renderItem helper drops the sheet promise; retain it for catch/finally.
        if (context.item && snapshot.renderItem) return await context.item.sheet.render(true);
        if (payload.kind === "openItem") return await context.item.sheet.render(true);
        if (payload.kind === "openActor") return await context.actor.sheet.render(true);
        return await workflows.execute(payload, { ...context, skipDialog: snapshot.skipDialog, revalidate });
      } catch (error) {
        runtime.console.error("C&C Reforged | Action failed", error);
        runtime.ui.notifications.warn(localize(runtime, "CNCREFORGED.ActionFailed"));
      } finally {
        if (locked) this.#pending.delete(pendingKey);
      }
    }

    async #resolve(payload) {
      const actor = await runtime.fromUuid(payload.actorUuid);
      if (!isOwned(actor, runtime)) throw new Error("Actor missing or permission denied");
      if (payload.tokenUuid) {
        const token = await runtime.fromUuid(payload.tokenUuid);
        if (token?.actor?.uuid !== actor.uuid) throw new Error("Token missing or actor changed");
      }
      const item = payload.itemId ? actor.items.get(payload.itemId) : undefined;
      if (payload.itemId && (!item || item.actor !== actor)) throw new Error("Item missing or moved");
      if (payload.kind === "weapon" && item.type !== "weapon") throw new Error("Invalid weapon Item");
      if (payload.kind === "spellDamage" && item.type !== "spell") throw new Error("Invalid spell Item");
      if (payload.kind === "item" && !["feature", "spell", "item", "armor", "container"].includes(item.type)) throw new Error("Invalid Item type");
      if ((["siege", "save"].includes(payload.kind) && actor.type !== "character")
        || (["monsterSave", "hitDice"].includes(payload.kind) && actor.type !== "monster")
        || (payload.kind === "unit" && actor.type !== "unit")) throw new Error("Invalid actor type");
      if (!isOwned(actor, runtime)) throw new Error("Permission revoked");
      return { actor, item };
    }

    async #initiative(payload) {
      const combat = runtime.game.combat;
      if (!combat || combat.isActive === false) {
        runtime.ui.notifications.warn(localize(runtime, "CNCREFORGED.NoCombat"));
        return;
      }
      const ids = new Set();
      let ineligible = 0;
      const tokens = await Promise.all([...new Set(payload.tokenUuids)].map((uuid) => runtime.fromUuid(uuid)));
      if (runtime.game.combat !== combat || combat.isActive === false) throw new Error("Active Combat changed");
      // Check eligibility after all asynchronous lookups, immediately before the request.
      for (const token of tokens) {
        const actor = token?.actor;
        if (!isOwned(actor, runtime) || (combat.scene?.id && combat.scene.id !== token.parent?.id)) { ineligible++; continue; }
        const combatants = combat.getCombatantsByToken(token).filter((combatant) =>
          (runtime.game.user.isGM || combatant.isOwner !== false)
          && (!combatant.sceneId || combatant.sceneId === token.parent?.id));
        if (!combatants.length) ineligible++;
        for (const combatant of combatants) ids.add(combatant.id);
      }
      if (ineligible || !ids.size) runtime.ui.notifications.warn(runtime.game.i18n.format("CNCREFORGED.MissingCombatants", { count: ineligible }));
      if (ids.size) return combat.rollInitiative([...ids]);
    }
  };
}
