import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve, relative, isAbsolute } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const lock = JSON.parse(readFileSync(resolve(root, "References/provenance/references.json"), "utf8"));
const hashFile = (filename) => createHash("sha256").update(readFileSync(filename)).digest("hex");
for (const reference of lock.references) {
  const checkout = resolve(root, reference.path);
  const relativePath = relative(root, checkout);
  assert.ok(!relativePath.startsWith("..") && !isAbsolute(relativePath), `Reference outside project: ${reference.path}`);
  const git = (...args) => {
    const command = spawnSync("git", ["-C", checkout, ...args], { encoding: "utf8", env: { ...process.env, GIT_OPTIONAL_LOCKS: "0" } });
    assert.equal(command.status, 0, command.stderr || command.error?.message || reference.path);
    return command.stdout.trim();
  };
  assert.equal(git("rev-parse", "HEAD"), reference.commit, `Commit changed: ${reference.path}`);
  assert.equal(git("remote", "get-url", "origin"), reference.origin, `Origin changed: ${reference.path}`);
  assert.equal(git("status", "--porcelain=v1", "--untracked-files=all"), "", `Reference modified: ${reference.path}`);
  for (const file of reference.files) {
    assert.equal(hashFile(resolve(checkout, file.path)), file.sha256, `Reference bytes changed: ${reference.path}/${file.path}`);
  }
  console.log(`Verified ${reference.path} @ ${reference.commit}`);
}
assert.equal(hashFile(resolve(root, lock.coreRelease.localManifest)), lock.coreRelease.sha256, "Published Core manifest changed");
assert.equal(hashFile(resolve(root, lock.systemRelease.localManifest)), lock.systemRelease.sha256, "Published C&C manifest changed");
