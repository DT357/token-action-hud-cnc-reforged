# Beta 0.1.1-beta.1 publication record

Date: **2026-10-21**. The maintainer explicitly authorized creating public `DT357/token-action-hud-cnc-reforged`, committing/pushing the project and publishing `v0.1.1-beta.1` as a GitHub prerelease using the prepared assets/notes. Earlier preparation-only restrictions are superseded for this action. Stable P6/P7 acceptance and both Core 2.1.2 failures remain open.

## Destination and reviewed inputs

- Public repository: [DT357/token-action-hud-cnc-reforged](https://github.com/DT357/token-action-hud-cnc-reforged).
- Release tag/title: `v0.1.1-beta.1` / Token Action HUD C&C Reforged 0.1.1-beta.1.
- Original history retained from `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6`; active branch remains `main`. No reset, force-push or history rewrite is authorized or needed.
- Prepared asset directory: `dist/beta/0.1.1-beta.1/`.
- ZIP SHA-256: `96a58ef0ef6eb0b711727a4768aa4ac17acd9dd4c1b79a524c755a7e8cfbd8a5`.
- Assets: `token-action-hud-cnc-reforged.zip`, `module.json`, `RELEASE-NOTES.md`, `package-inventory.json`, `SHA256SUMS.txt`.
- The prepared notes remain the release body. They document exact test versions, TAH-01/TAH-02, temporary reload recovery and the open stable acceptance gate. No prepared asset is rebuilt for publication.

The public destination did not exist at the initial check. Git Credential Manager authenticated the DT357 account without printing/storing credentials, and the explicitly requested public repository was created. A source publication scan found no forbidden paths or credential patterns in the proposed tracked files. Inherited history contains only original module, README, style and license paths. Reference checkouts, archives, runtime applications/worlds/activation/evidence, scratch, dependencies and generated assets remain outside the Git source commit; only their allowed documentation/provenance is included. The installable ZIP remains its 11-file allowlist.

## Publication sequence and verification

Commit the reviewed source, push `main`, and create/push an annotated beta tag at that exact commit. Upload the five prepared assets to a draft prerelease, compare GitHub asset digests with local hashes, then publish with `prerelease=true` and no stable/latest promotion. Verify unauthenticated public downloads and their manifest/ZIP hashes; install the downloaded package into the authorized isolated v14 root and run focused startup/workflow checks. The existing four full beta suites remain applicable only if the public ZIP is byte-identical.

Initial beta validation remains **56 active / 13 actual conformance tests on Node 22/24**, five clean references, eight legacy reproductions and four 44-case installed suites on Foundry 13.351/14.368, C&C 2.0.6, Core 2.1.2 and socketlib 1.1.3. Each suite has 43 functional cases and one known Core comparison; v14 also retains two resize errors per route. See [beta preparation](BETA-RELEASE.md) and [validation](VALIDATION.md).

Final source/tag SHAs, release URL, CI results, public download hashes and installation checks are recorded below after publication. No live-world deployment, stable compatibility claim, marketplace submission or dependency patch is included.
