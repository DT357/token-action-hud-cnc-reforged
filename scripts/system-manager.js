import { createActionHandler } from "./action-handler.js";
import { createRollHandler } from "./roll-handler.js";
import { localize } from "./constants.js";

export function createSystemManager(coreApi, workflows, runtime) {
  const ActionHandler = createActionHandler(coreApi, workflows, runtime);
  const RollHandler = createRollHandler(coreApi, workflows, runtime);
  return class CncSystemManager extends coreApi.SystemManager {
    getActionHandler() { return new ActionHandler(); }
    getRollHandler() { return new RollHandler(); }
    getAvailableRollHandlers() { return { core: "Core Castles & Crusades" }; }
    async registerDefaults() {
      const groups = ["attributes", "saves", "combat", "inventory", "features", "monsterStats", "unitStats", "token"].map((id) => ({
        id, name: localize(runtime, `CNCREFORGED.Groups.${id}`), type: "system", settings: { collapse: false },
      }));
      const spells = Array.from({ length: 10 }, (_, level) => ({
        id: level === 0 ? "cantrips" : `level${level}`,
        name: runtime.game.i18n.format("CNCREFORGED.SpellLevel", { level }), type: "system", settings: { collapse: false },
      }));
      const layout = groups.map((group) => ({ ...group, type: "custom", nestId: group.id,
        groups: [{ ...group, nestId: `${group.id}_${group.id}` }],
      }));
      layout.splice(3, 0, { id: "spells", type: "custom", nestId: "spells", name: localize(runtime, "CNCREFORGED.Spells"),
        groups: spells.map((group) => ({ ...group, nestId: `spells_${group.id}` })), settings: { collapse: false },
      });
      return { layout, groups: [...groups, ...spells] };
    }
  };
}
