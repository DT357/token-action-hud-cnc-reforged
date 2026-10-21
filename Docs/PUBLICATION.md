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

## Published result

- Repository is public; `main` tracks `origin/main`. Original upstream history is retained.
- Source commit: [`bfde1cca87899bf785068209facb3e3a48e55898`](https://github.com/DT357/token-action-hud-cnc-reforged/commit/bfde1cca87899bf785068209facb3e3a48e55898), with annotated tag `v0.1.1-beta.1` at that exact commit. Follow-up publication documentation is committed on `main` without moving the tag.
- [GitHub prerelease](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.1), ID `419971103`, published **2026-10-21 19:30:42 UTC** with `draft=false`, `prerelease=true` and no stable/latest promotion.
- [Hosted Validate module run](https://github.com/DT357/token-action-hud-cnc-reforged/actions/runs/39661822191) passed for the tagged source on Ubuntu/Node 22 (`npm run check`, `npm run build`). Local publication preflight also passed 56 active tests, 20 syntax checks and all five clean references.
- The prepared notes match the release body. All five uploaded GitHub SHA-256 digests and unauthenticated HTTP 200 downloads match the prepared assets. All 11 decompressed ZIP file hashes match the published inventory. The release was not rebuilt or modified for publication.

| Public asset | SHA-256 |
| --- | --- |
| `token-action-hud-cnc-reforged.zip` | `96a58ef0ef6eb0b711727a4768aa4ac17acd9dd4c1b79a524c755a7e8cfbd8a5` |
| `module.json` | `473e84a319aa900229e5e00dd0b93fbdc4a97b938e0fb0d1b448de72c247017b` |
| `RELEASE-NOTES.md` | `f2685374fb3b33580ae3e12464dc8b56451233032584092ac1b0addd67499905` |
| `package-inventory.json` | `60db200213a76e7a1c06da684decf4f5d39d1b452199feda38e4b6d49408f06b` |
| `SHA256SUMS.txt` | `f744baa858f85b99ffc910741c17d96bdb05f765fbd62cd934ee6b81f42f481b` |

Install using the [public beta manifest](https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.1/module.json). This explicit version URL pins beta.1; it is not an automatically advancing beta channel. The manifest still omits `compatibility.verified`.

## Installation and evidence

Installed the downloaded public ZIP into the authorized isolated v14 module destination after checking the path/reparse boundaries and stopped-server state. All 11 installed hashes match the public inventory. Four focused scenarios pass on Foundry **14.368 / Node 24.15.0**, C&C **2.0.6**, Core **2.1.2**, socketlib **v1.1.3**, Edge **155.0.4283.62**, default route/port **31468**, with simultaneous GM role 4, owner role 1 and non-owner role 1 contexts:

1. Core registration, module version, beta ordering and served release notes.
2. Explicit weapon modes and one default group destination.
3. Native Item-sheet rendering without chat, including decoration URLs.
4. HUD/direct native weapon requests denied after ownership revocation, targeted/untargeted and skip-dialog, without chat or HP changes.

The focused run recorded zero console/page errors and no failed resources. It does not supersede the four full beta suites or erase their two known Core failures. The byte-identical ZIP preserves the full Foundry 13.351/14.368 default/prefixed beta test basis. Both isolated servers/listeners are stopped and route prefixes are `null`.

Ignored local evidence under `RuntimeTests/evidence/`: `20261021-publication-source-inventory.json`, `20261021-published-repository.json`, `20261021-release-upload.json`, `20261021-published-release.json`, `20261021-publication-ci-source.json`, `20261021-public-downloads.json`, `20261021-published-v14-smoke.txt`, `20261021-publication-stopped-state.json` and `20261021-publication-qa.json`. The named client report is `RuntimeTests/v14/evidence/acceptance-published-beta1-smoke.json`. Download-verification/install helpers and raw downloads remain local. One initial download attempt encountered a transport reset; retrying without credentials produced matching HTTP 200 assets. Historical beta reports were preserved.

No live-world deployment, stable compatibility claim, marketplace submission or dependency patch is included. No active code became unreachable; earlier archived cleanup remains a separate maintainer decision.
