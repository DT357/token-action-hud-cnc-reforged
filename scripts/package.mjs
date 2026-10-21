import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(root, "module.json"), "utf8"));
const releaseFiles = JSON.parse(readFileSync(resolve(root, "release-files.json"), "utf8"));
assert.equal(manifest.id, "token-action-hud-cnc-reforged");
const output = resolve(root, "dist", manifest.id);
mkdirSync(output, { recursive: true });

// Refuse stale output instead of deleting files that may have been placed here by a maintainer.
for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const filename = resolve(entry.parentPath, entry.name);
  assert.ok(releaseFiles.some((allowed) => resolve(output, allowed) === filename), `Unexpected build file: ${filename}`);
}

const inventory = [];
for (const filename of releaseFiles) {
  const destination = resolve(output, filename);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(resolve(root, filename), destination);
  const sourceBytes = readFileSync(resolve(root, filename));
  assert.ok(sourceBytes.equals(readFileSync(destination)), `Package copy differs: ${filename}`);
  inventory.push({ path: filename, bytes: sourceBytes.length, sha256: createHash("sha256").update(sourceBytes).digest("hex") });
}
writeFileSync(resolve(root, "dist", "package-inventory.json"), `${JSON.stringify({ id: manifest.id, version: manifest.version, files: inventory }, null, 2)}\n`);
console.log(`Staged ${inventory.length} verified files in ${output}`);
console.log("Development package only. See Docs/VALIDATION.md for outstanding runtime/review gates.");
