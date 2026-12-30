import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { registerIntegration } from "../module.js";
import { createRuntime, coreApi } from "./fixtures/runtime.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(root, "module.json"), "utf8"));
const moduleId = "token-action-hud-cnc-reforged";

test("fork manifest uses its own identity, repository, and author list", () => {
  assert.equal(manifest.id, moduleId);
  assert.equal(manifest.url, `https://github.com/DT357/${moduleId}`);
  assert.ok(Array.isArray(manifest.authors));
  assert.ok(manifest.authors.some((author) => author.name === "FistanRaist"));
  assert.ok(manifest.authors.some((author) => author.name === "DT357"));
  assert.equal(manifest.version, "0.1.1-beta.5");
  assert.match(manifest.description, /beta/i);
  assert.match(manifest.description, /Core 2\.1\.2/);
  const release = `${manifest.url}/releases/download/v${manifest.version}`;
  assert.equal(manifest.manifest, `${release}/module.json`);
  assert.equal(manifest.download, `${release}/${moduleId}.zip`);
  assert.equal(manifest.readme, `${manifest.url}/blob/v${manifest.version}/RELEASE-NOTES.md`);
});

test("manifest declares the verified Foundry build without changing installation limits", () => {
  assert.deepEqual(manifest.compatibility, {
    minimum: "13.351",
    verified: "14.371",
    maximum: "14.999",
  });
});

test("manifest dependencies describe the intended modern baseline", () => {
  const system = manifest.relationships.systems.find((entry) => entry.id === "castles-and-crusades");
  const core = manifest.relationships.requires.find((entry) => entry.id === "token-action-hud-core");
  assert.equal(system.compatibility.minimum, "2.1.1");
  assert.equal(system.compatibility.maximum, "2.1.2");
  assert.equal(core.compatibility.minimum, "2.1.2");
  assert.equal(core.minimum, undefined);
  assert.ok(manifest.relationships.requires.some((entry) => entry.id === "socketlib"));
});

test("all runtime assets exist, and the entry point registers the fork module", async () => {
  for (const asset of [...manifest.esmodules, ...manifest.styles, manifest.license]) {
    assert.ok(existsSync(resolve(root, asset)), `Missing runtime asset: ${asset}`);
  }
  const { runtime } = createRuntime();
  const forkModule = runtime.game.modules.get(moduleId);
  await registerIntegration({ api: coreApi }, { runtime, loadAdapter: async () => ({}) });
  assert.equal(typeof forkModule.api.SystemManager, "function");
  assert.equal(forkModule.api.requiredCoreModuleVersion, "2.1");
});

test("runtime source has no installation paths pointing at the old module", () => {
  const source = readFileSync(resolve(root, "module.js"), "utf8");
  assert.ok(!source.includes("modules/fvtt-token-action-hud-castles-and-crusades/"));
  assert.ok(!source.includes('game.modules.get("fvtt-token-action-hud-castles-and-crusades")'));
  assert.match(readFileSync(resolve(root, "LICENSE.txt"), "utf8"), /Copyright \(c\) 2025 \[Your Name or xAI Team\]/);
});
