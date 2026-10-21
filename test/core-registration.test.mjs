import assert from "node:assert/strict";
import test from "node:test";
import { registerIntegration } from "../module.js";
import { loadCncWorkflows } from "../scripts/cnc-workflows.js";
import { createRuntime, coreApi } from "./fixtures/runtime.mjs";

test("active integration declares the Core 2.1 API family", async () => {
  const { runtime, hooks } = createRuntime();
  const forkModule = runtime.game.modules.get("token-action-hud-cnc-reforged");
  await registerIntegration({ api: coreApi }, { runtime, loadAdapter: async () => ({}) });
  assert.equal(forkModule.api.requiredCoreModuleVersion, "2.1");
  const manager = new forkModule.api.SystemManager();
  assert.ok(manager instanceof coreApi.SystemManager);
  assert.ok(manager.getActionHandler() instanceof coreApi.ActionHandler);
  assert.ok(manager.getRollHandler() instanceof coreApi.RollHandler);
  assert.equal(hooks.length, 1);
});

test("default layout routes each system group to one child beneath custom containers", async () => {
  const { runtime } = createRuntime();
  const forkModule = runtime.game.modules.get("token-action-hud-cnc-reforged");
  await registerIntegration({ api: coreApi }, { runtime, loadAdapter: async () => ({}) });
  const defaults = await new forkModule.api.SystemManager().registerDefaults();
  assert.equal(defaults.layout.length, 8);
  assert.equal(defaults.groups.length, 17);
  for (const container of defaults.layout) assert.equal(container.type, "custom");
  const actionTargets = defaults.layout.flatMap((container) => [container, ...container.groups])
    .filter((group) => group.type === "system");
  for (const group of defaults.groups) {
    assert.equal(actionTargets.filter((target) => target.id === group.id).length, 1, group.id);
  }
  assert.deepEqual(defaults.layout.find((group) => group.id === "combat").groups.map((group) => group.nestId), ["combat_combat"]);
});

test("concurrent registration shares adapter loading and emits readiness once", async () => {
  const { runtime, hooks } = createRuntime();
  let loads = 0;
  const options = { runtime, loadAdapter: async () => { loads++; return {}; } };
  await Promise.all([registerIntegration({ api: coreApi }, options), registerIntegration({ api: coreApi }, options)]);
  assert.equal(loads, 1);
  assert.equal(hooks.length, 1);
});

test("workflow imports respect route prefixes and isolate a missing helper family", async () => {
  const { runtime, diagnostics } = createRuntime({ prefix: "/foundry" });
  const routes = [];
  const exports = Object.fromEntries([
    "determineLegacyWeaponAttackType", "createDamageChatCard", "getWeaponAttackModes",
    "buildBonusRollFormula", "appendRollFormulaModifier", "promptRollWorkflowOptions",
    "createSiegeCheckChatCard", "postTargetedDamageCards", "getRollToMessageOptions",
    "buildMonsterHitPointFormula",
  ].map((name) => [name, () => {}]));
  const adapter = await loadCncWorkflows({ runtime, importModule: async (route) => {
    routes.push(route);
    if (route.endsWith("actor-siege-workflow.js")) throw new Error("Missing SIEGE helper");
    return exports;
  } });
  assert.equal(routes.length, 7);
  assert.equal(new Set(routes).size, 7);
  assert.ok(routes.every((route) => route.startsWith("/foundry/systems/castles-and-crusades/")));
  assert.equal(adapter.capabilities.siege, false);
  assert.equal(adapter.capabilities.modes, true);
  assert.equal(adapter.capabilities.spellDamage, true);
  assert.equal(diagnostics.length, 1);
});

test("registration failure is caught inside the callback and never emits ready", async () => {
  const { runtime, hooks, diagnostics } = createRuntime();
  const registered = await registerIntegration({ api: coreApi }, {
    runtime, loadAdapter: async () => { throw new Error("Failed initialization"); },
  });
  assert.equal(registered, null);
  assert.equal(hooks.length, 0);
  assert.equal(diagnostics.length, 1);
});
