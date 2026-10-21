export function createRuntime({ prefix = "" } = {}) {
  const documents = new Map();
  const hooks = [];
  const diagnostics = [];
  const notifications = [];
  const runtime = {
    game: {
      user: { isGM: false, targets: new Set() },
      modules: new Map([["token-action-hud-cnc-reforged", {}]]),
      i18n: { localize: (key) => key, format: (key) => key },
      settings: { get: () => undefined },
    },
    foundry: { utils: { getRoute: (route) => `${prefix}/${route}` } },
    Hooks: { callAll: (...args) => hooks.push(args) },
    console: { warn: (...args) => diagnostics.push(args), error: (...args) => diagnostics.push(args) },
    ui: { notifications: { warn: (key) => notifications.push(key), error: (key) => notifications.push(key) } },
    fromUuid: async (uuid) => documents.get(uuid),
  };
  return { runtime, documents, hooks, diagnostics, notifications };
}

// Model Core's context accessors; assigning actor directly must not conceal wiring bugs.
export const coreApi = {
  ActionHandler: class {
    delimiter = "|";
    groups = [];
    get actor() { return this.hudManager?.actor; }
    get token() { return this.hudManager?.token; }
    get tokens() { return this.hudManager?.tokens ?? []; }
    addActions(actions, group) { this.groups.push({ actions, group }); }
  },
  RollHandler: class {
    delimiter = "|";
    get actor() { return this.hudManager?.actor; }
    get token() { return this.hudManager?.token; }
    get tokens() { return this.hudManager?.tokens ?? []; }
    get isCtrl() { return this.hudManager?.isCtrl; }
    isRenderItem() { return this.hudManager?.isRightClick && !(this.hudManager?.isCtrl || this.hudManager?.isAlt || this.hudManager?.isShift); }
    renderItem(actor, itemId) { actor.items.get(itemId).sheet.render(true); }
  },
  SystemManager: class {},
};
