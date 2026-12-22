import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as validator from "../scripts/validate.mjs";

const releaseFiles = JSON.parse(readFileSync(new URL("../release-files.json", import.meta.url), "utf8"));

test("package validation follows local runtime imports and includes language assets", () => {
  assert.equal(typeof validator.validatePackage, "function");
  const validated = validator.validatePackage();
  assert.ok(validated.runtimeFiles.includes("scripts/constants.js"));
  assert.ok(validated.runtimeFiles.includes("languages/en.json"));
});

test("omitting a transitive runtime module, language file, or beta release notes fails validation", () => {
  for (const missing of ["scripts/constants.js", "languages/en.json", "RELEASE-NOTES.md"]) {
    assert.throws(() => validator.validatePackage({ releaseFiles: releaseFiles.filter((file) => file !== missing) }), /omitted/i);
  }
});

test("the beta package includes release notes with tested versions, Core defects and reload guidance", () => {
  const validated = validator.validatePackage();
  assert.ok(validated.runtimeFiles.includes("RELEASE-NOTES.md"));
  const notes = readFileSync(new URL("../RELEASE-NOTES.md", import.meta.url), "utf8");
  for (const detail of [validated.manifest.version, "2.1.1", "2.1.2", "1.1.3", "13.351", "14.371", "TAH-01", "TAH-02"]) {
    assert.ok(notes.includes(detail), `Missing beta release detail: ${detail}`);
  }
  assert.match(notes, /neither action spends a preparation/i);
  assert.match(notes, /reload/i);
  assert.match(notes, /not.*(?:fixed|permanent).*fix|not a fix/i);
});

test("tooling, path escapes, and duplicate release entries are rejected", () => {
  for (const filename of ["scripts/package.mjs", "../module.js", "References/README.md", "module.js"]) {
    assert.throws(() => validator.validatePackage({ releaseFiles: [...releaseFiles, filename] }));
  }
});
