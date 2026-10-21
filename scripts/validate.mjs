import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, resolve, relative, isAbsolute } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const readJson = (name) => JSON.parse(readFileSync(resolve(root, name), "utf8"));

export function validatePackage({ releaseFiles = readJson("release-files.json") } = {}) {
  const manifest = readJson("module.json");
  const packageMetadata = readJson("package.json");
  assert.equal(manifest.id, basename(root));
  assert.equal(manifest.id, packageMetadata.name);
  assert.equal(manifest.version, packageMetadata.version);
  assert.ok(Array.isArray(manifest.authors));
  assert.equal(new Set(releaseFiles).size, releaseFiles.length, "Duplicate release entry");
  const runtimeFiles = new Set(["module.json", "RELEASE-NOTES.md", ...manifest.styles, manifest.license, ...(manifest.languages ?? []).map((language) => language.path)]);
  const visit = (filename) => {
    if (runtimeFiles.has(filename)) return;
    runtimeFiles.add(filename);
    const location = resolve(root, filename);
    assert.ok(existsSync(location), `Missing runtime import: ${filename}`);
    const source = readFileSync(location, "utf8");
    const imports = [
      ...source.matchAll(/\b(?:import|export)\s+(?:[^"'();]*?\sfrom\s*)?["']([^"']+)["']/g),
      ...source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']/g),
    ];
    for (const [, specifier] of imports) {
      assert.ok(specifier.startsWith("."), `Unsupported runtime import: ${specifier}`);
      const imported = resolve(location, "..", specifier);
      const relativePath = relative(root, imported).replaceAll("\\", "/");
      assert.ok(!relativePath.startsWith("..") && !isAbsolute(relativePath), `Unsafe runtime import: ${specifier}`);
      visit(relativePath);
    }
  };
  manifest.esmodules.forEach(visit);
  for (const filename of runtimeFiles) {
    assert.ok(existsSync(resolve(root, filename)), `Missing runtime asset: ${filename}`);
    assert.ok(releaseFiles.includes(filename), `Runtime asset omitted from release allowlist: ${filename}`);
  }
  for (const entry of releaseFiles) {
    const relativePath = relative(root, resolve(root, entry));
    assert.ok(!relativePath.startsWith("..") && !isAbsolute(relativePath), `Unsafe package path: ${entry}`);
    assert.ok(runtimeFiles.has(entry), `Development or unreferenced input in package: ${entry}`);
  }
  return { manifest, runtimeFiles: [...runtimeFiles], releaseFiles };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const validated = validatePackage();
  const javascriptFiles = [
    ...validated.runtimeFiles.filter((filename) => /\.[cm]?js$/.test(filename)),
    ...["scripts", "test"].flatMap((folder) => readdirSync(resolve(root, folder), { recursive: true })
      .filter((name) => /\.[cm]?js$/.test(name)).map((name) => `${folder}/${name}`)),
  ];
  for (const filename of new Set(javascriptFiles)) {
    const syntaxCheck = spawnSync(process.execPath, ["--check", resolve(root, filename)], { encoding: "utf8" });
    assert.equal(syntaxCheck.status, 0, syntaxCheck.stderr || syntaxCheck.error?.message || filename);
  }
  console.log(`Package validation passed: ${new Set(javascriptFiles).size} JavaScript files; ${validated.releaseFiles.length} release files.`);
}
