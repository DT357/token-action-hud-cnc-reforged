# Scaffold validation — 2026-10-04

## 2026-12-30 — 0.1.1-beta.5 Foundry verification

On Foundry 13.351 and 14.371, **Manage Modules** showed **Compatibility Unknown** for the public beta.4 ZIP. With the local beta.5 ZIP the same row showed the green verified badge and the localized verified tooltip. The checkbox stayed enabled and checked. Both builds recognized beta.5 as newer than beta.4. Later Foundry builds have their own compatibility checks.

| Foundry / Node | Gameplay | Registration and Saves, prefixed route |
| --- | ---: | ---: |
| 13.351 / 22.24.0 | 44/44 | 8/8 |
| 14.371 / 24.24.0 | 44/44 | 8/8 |

- The 71 active tests passed on both Node versions. Each isolated world used published C&C 2.1.2, Core 2.1.2 and socketlib 1.1.3 with separate CK, owner and observer clients. No client resources failed. Server logs included fetch warnings during offline checks. The [Core resize issue](https://github.com/Larkinabout/fvtt-token-action-hud-core/issues/389) remains open.
- The 11-file candidate is based on `ff780b40`. Only the manifest, release notes and entry point version comment changed in the ZIP. SHA-256 `5cb3ea53ce6e7948d4ba16b402ff1631ba10519995260a5308e81300898be7d3`.
- Local evidence in the TLG workspace is under `.runtime-tests/token-action-hud-cnc-reforged/verified-20261230/verification.json` and the adjacent `verify5-20261230-*` runs. See the [beta.5 release notes](RELEASE-0.1.1-beta.5.md) for installation and known limitations.

## 2026-12-27 — 0.1.1-beta.4 character saves

The same local beta.4 ZIP was installed in each disposable world. All 11 files matched source. SHA-256 `985ec3cf062b8d0685b753953fa8fd92ff93940557c036d979fa7d9269f75db8`. HUD source was `main` at `481b8a3c` plus the local compatibility and Saves changes. The C&C packages match the published 2.1.1 and development 2.1.2 hashes below.

| Foundry / Node | 2.1.2 gameplay | 2.1.2 Saves, prefixed route | 2.1.1 Saves, default route |
| --- | ---: | ---: | ---: |
| 13.351 / 22.24.0 | 44/44 | 8/8 | 8/8 |
| 14.371 / 24.24.0 | 44/44 | 8/8 | 8/8 |

- All six abilities opened their native save dialogs. Ctrl still prompted. Cancelling posted nothing. In a fixture with different check and save bonuses, both the HUD and sheet produced a +8 STR save modifier against challenge class 15. The ordinary STR check used +11. A player’s private WIS request exposed only the CK verdict.
- Confirmed prime markers, tooltip content, unlinked characters, observer restrictions and separate monster and unit actions. The six buttons fit at 1024 × 768 without overlap. Enter opened the dialog. Adding Saves under Attributes on an older custom layout preserved the renamed Features group after reload.
- The first narrow-screen runs hit a persistent software-rendering warning over the menu. The test client dismissed that notice on rerun. The HUD archive was unchanged. No unexpected client errors or failed HTTP resources appeared in the final runs.
- Both Node versions passed 70 active tests. The five pinned references, 13 conformance checks and eight legacy reproductions passed. Foundry runs used Core 2.1.2, socketlib 1.1.3, Playwright 1.62.1 and headless Chromium 151.0.7922.34 with separate CK, owner and observer clients on localhost ports 31351 and 31468. All test servers stopped.
- Local evidence in the TLG workspace is under `.runtime-tests/token-action-hud-cnc-reforged/` in `saves27-dev-broad01`, `saves27-dev-save01`, `saves27-dev-save02`, `saves27-released-save01` and `saves-20261227/verification.json`. See the [beta.4 release notes](RELEASE-0.1.1-beta.4.md) for installation. The independent Core resize issue remains open.

## 2026-12-26 — 0.1.1-beta.3 local compatibility repair

Foundry’s module manager showed published beta.2 inactive with a disabled checkbox on the 2.1.2 development ZIP on both builds. The dependency test also failed against the 2.1.1 maximum. Raising only the C&C ceiling to 2.1.2 made the checkbox available and checked on both builds. All three clients registered `CncActionHandler`. The 2.1.1 minimum and gameplay code are unchanged.

| Foundry / Node | 2.1.2 gameplay | 2.1.2 focused, prefixed route | 2.1.1 smoke |
| --- | ---: | ---: | ---: |
| 13.351 / 22.24.0 | 44/44 | 19/19 | 9/9 |
| 14.371 / 24.24.0 | 44/44 | 19/19 | 9/9 |

**Browser exception** — During the v13 saved-layout test, the owner client logged one uncaught `activeGM` read in socketlib 1.1.3 (`src/socketlib.js:227`) during concurrent reloads. Layout persistence and reset passed. The separate v13 registration and reload retest passed 2/2 without the exception. The initial error remains recorded. No failed HTTP resources or other unexpected client errors appeared. The [Core resize issue](https://github.com/Larkinabout/fvtt-token-action-hud-core/issues/389) has a separate stress test, which was outside this activation check.

- Local Reforged changes on `main` at `481b8a3c`. ZIP SHA-256 `9c5ac42315e989da9efe9c0ba5561c0e7e41ffc5dc9434fd11dc9fc26fe3228d`. All 11 allowlisted files matched source and each installation. Versioned beta.1 and beta.2 archives are intact.
- C&C development ZIP from `7968cbf1` plus local changes, SHA-256 `d8f45ec493feaee651af663c7a05e7b47415c85d0760c1695b46b4223a4b4842`. All 50 runtime JavaScript files matched the working tree. The 2.1.1 comparison used the published ZIP recorded below.
- Core 2.1.2, socketlib 1.1.3, Playwright 1.62.1 and headless Chromium 151.0.7922.34. Separate CK, owner and observer clients used isolated worlds on localhost ports 31351 and 31468. All test servers stopped and transient license files were removed.
- The 66 active checks passed on each Node version. Five pinned references, 13 conformance checks, eight legacy reproductions and 12 supplemental checks using development system helpers passed.
- Local evidence in the TLG workspace under `.runtime-tests/token-action-hud-cnc-reforged/` includes `dev212-before01`, `dev212-broad01`, `dev212-focus01`, `dev212-reload01`, `dev212-retained01` and `dev-check-20261226/functional-results.json`. No live deployment, publication or verified compatibility claim.

## 2026-12-22 — Reforged 0.1.1-beta.2 for C&C 2.1.1

Prerelease based on `87393cd5`. The [current release notes](RELEASE-0.1.1-beta.2.md) include the Core workaround discovered after packaging. Stable acceptance remains open. The earlier published 0.1.1-beta.1 remains unchanged. Exact ZIP and inventory are in `dist/beta/0.1.1-beta.2/`. All 11 allowlisted files match the source and each final installation.

- HUD ZIP SHA-256 `06d987182be023ebaced9f8781fa7274613121f15254805795e8240b32be2ddd`
- C&C 2.1.1 published ZIP at `7968cbf1` with SHA-256 `77c00aad1bf9cc76b6a3b4b2168053722e19276bfd836048075e5ff53480751d`
- Published Core 2.1.2 at `ec6457e9` and socketlib 1.1.3
- 66 active checks passed on Node 22.24.0 and 24.24.0. Five reference checkouts verified, 13 pinned checks and eight legacy reproductions passed. Two pinned tests isolate 2.0.6 card helpers that predate the new workflow. Twelve supplemental checks exercised published 2.1.1 helpers and Item methods with modeled clients.
- Portable Foundry 13.351 on port 31351 and 14.371 on port 31468. Playwright 1.62.1 and dedicated headless Chromium 151.0.7922.34 clients for CK, owner and observer. Each server used a fresh synthetic world. Both default-route broad suites passed 44/44, and both `cnc-acceptance` prefix runs passed 19/19 focused functional checks. Module activation, full SIEGE options, CK privacy and requests, effects, DEX failure, spell levels, description-only preparation, caster overrides, stale damage, blind defaults, owner revocation, reopened Edit forms and saved layouts passed.
- TAH-02 is still open in Core. Each additional stress exercise used 80 updates and 40 three-group hover cycles. The default layout logged eight uncaught Core width errors on v13 and three on v14. Foundry VTT Dark Docked Left logged zero on both. Neither final broad run recorded a resize error. One earlier v13 broad run also logged this error. The packaged note records the earlier 14.368 observation. Current evidence extends it to both builds. No private Core patches or forced user settings. Direct C&C Item requests can still post a pending Feature after revocation. Reforged rechecks before committing the roll.
- Earlier reports were retained. Harness corrections scoped selectors to HUD actions, waited for the CK breakdown to close and for Core to finish rebuilding actions for the selected token. All 44 broad scenarios were retained and updated for 2.1.1. No failed HTTP resources or other unexpected client errors appeared in the selected reports.

Local evidence is under `.runtime-tests\token-action-hud-cnc-reforged\fix211-work`. See `REPORT.md`, `verification.json`, `final02/v13`, `final01/v14`, and `focus02/v13` and `focus02/v14` for detailed outcomes and shutdown checks.

Current implementation evidence and policy are in the latest dated entries below. The authorized beta is now public; [PUBLICATION.md](PUBLICATION.md) records tagged-source hosted CI, public asset hashes and installed public-ZIP checks. On 2026-10-21 the maintainer removed mandatory Claude/CLI review and requested a separate upstream-error handoff. Earlier review prerequisites and scaffold/design/dev.1 records are historical; they do not reinstate that removed gate or describe current acceptance.

Environment: Windows PowerShell host, Node 24.15.0, npm 11.12.1, Git 2.53.0.windows.2. CI targets Node 22 on Ubuntu; that CI environment has not been executed in this local session.

| Gate | Result | Evidence / limit |
| --- | --- | --- |
| Test-first scaffold definition | 4 expected failures before implementation | Old ID/metadata/assets did not satisfy the fork scaffold tests |
| `npm run check` | Passed; 4 tests, 6 JavaScript syntax checks | Identity/manifest/assets/license and static release boundary |
| `npm run verify:references` | Passed; 4 checkouts | Exact commits, origins, clean trees, selected source hashes, Core release-manifest hash |
| `npm run test:compatibility` | Passed; 8 tests | Reproduces pristine upstream defects with doubles and actual pinned helper implementations |
| `npm run package:zip` | Passed | Four staged files; ZIP entry list equals allowlist; every decompressed file hash equals staged/source bytes |
| `git diff --check` | Passed | CRLF-aware attributes preserve inherited blobs without full-file normalization |
| Upstream license/style preservation | Passed | Byte comparison against pristine original reference |
| Git ignore/release source boundary | Passed | Reference checkouts/archive/output ignored; only reference metadata intended for tracking |
| Real Foundry 13/14 | Not run | No isolated installations/worlds configured or authorized for deployment |
| UI/Canvas/Playwright/GM-player/socket acceptance | Not run | Requires real Foundry runtime and the compatibility implementation |
| Claude independent review | Pending | Handoff provides repeatable verification commands; no reviewer was invoked |
| GitHub creation/publication | Pending | Intended origin configured locally; no commit/push/tag/release created |

Development ZIP: `dist/token-action-hud-cnc-reforged.zip`.
SHA-256 for the archive generated in this pass: `2ee2a916458b2397d5a4335ce4ef64ea5d7cac5f76ff3f52b1fbf399f30d0617`.
Per-file inventory: `dist/package-inventory.json`. ZIP metadata/timestamps may change on later builds; source file hashes are the content comparison.

Contents only: `module.json`, `module.js`, `styles/tah-cnc.css`, `LICENSE.txt`. No reference source, archive, test, development documentation, credentials, or runtime world data enters this package.

Packaging initially exposed PowerShell array wrapping and unavailable cmdlet handling in the new script. Both were corrected; final verification uses .NET SHA-256 and passes. No upstream/system reference was changed to satisfy a test.

The module remains a development scaffold with a known Core registration blocker and legacy roll defects. Passing checks establishes scaffolding/investigation/package integrity; it does not establish repaired Foundry compatibility.

## Refactor design validation — 2026-10-04

Scope: documentation only. Created [the design](DESIGN.md), expanded [the implementation plan](IMPLEMENTATION-PLAN.md), and updated README, compatibility follow-up, changelog, runtime contract, and current handoff. The scaffold results above remain historical evidence; no new implementation or ZIP is implied.

| Check | Result / practical limit |
| --- | --- |
| Source/API mapping | Inspected public weapon and Item requests, private sheet workflow semantics, and ten named exported helpers across seven system files; export presence checked against pinned 2.0.5 |
| Official Foundry API review | Reviewed Combat/Actor initiative and route helper contracts for both generations; linked in the design |
| `npm run verify:references` | Passed for all four pinned, clean checkouts; no reference refresh or edits |
| Documentation links/format | Local file targets and final newlines checked; no trailing whitespace introduced in reviewed document content |
| Runtime/package preservation | SHA-256 unchanged from start of design pass for `module.js`, `module.json`, `styles/tah-cnc.css`, `LICENSE.txt`, `package.json`, and `release-files.json` |
| `git diff --check` | Passed for tracked changes; separate content/link checks cover untracked design documents |
| Runtime tests, new active tests, rebuild, Claude review | Not run in this documentation pass; planned P0–P7 gates remain pending |

An initial document whitespace scan flagged inherited trailing spaces in the retained upstream changelog. Its historical section was preserved; the corrected scan checked the current development section and other documents. API/export presence checks establish source availability, not runtime behavior. Remaining design risks are version-sensitive helper imports, alternate-sheet capabilities, and public request permission changes during dialogs; these require the planned implementation/runtime review.

## Product default confirmation — 2026-10-05

Recorded the maintainer's acceptance of the three defaults in the design, plan, handoff, and changelog: no standalone weapon-damage button initially; manual spell preparation with unprepared spells visible; multiple-token actions limited to initiative and token utilities.

Documentation checks passed for those four updated files and their 19 local file links. All six runtime/package SHA-256 values matched the start-of-pass snapshot. `git diff --check` passed; inherited changelog whitespace was preserved. This pass changes decision records only: active tests, reference checks, packaging, Foundry acceptance, and Claude review were not rerun, and implementation phases remain pending. No code became unreachable.

## P0–P5 development implementation — 2026-10-05

Version: `0.1.0-dev.1`. Root remains `main` at inherited HEAD `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6`, without tracking. All work is uncommitted; intended origin/upstream unchanged. No commit, publication, license use, or live deployment occurred.

Implemented: API family 2.1/once-only registration, isolated capability imports, action/roll factories, direct public weapon/Item requests, system-helper SIEGE/spell damage/monster/unit bridges, current data/containers/passive stats, manual preparation, safe synthetic context/right-click/pending dispatch, and token-specific existing Combat initiative. See [design](DESIGN.md) and [plan](IMPLEMENTATION-PLAN.md) for contracts and open gates.

| Gate | Result / limitation |
| --- | --- |
| Active tests | 46 pass on Node 22.23.2 and 24.15.0; reference-independent, minimal Core/document/runtime doubles |
| Syntax/package validator | 19 JavaScript files; ten runtime files; transitive local imports, manifest languages/assets, allowlist/path boundaries |
| Actual helper conformance | Six pass; actual C&C mode/legacy resolver, formula/HD, SIEGE card, target damage, v13/v14 message options, actual Core compatibility/Item Macro extender |
| Legacy reproductions | Eight pass against pristine original; characterize old defects only |
| Reference integrity | All four pinned commits/origins/clean checkouts and selected hashes pass; no reference edits, installs, builds, or refresh |
| Development ZIP | Ten allowlisted entries; decompressed hashes match staging/source; no system/Core sources or runtime/development inputs |
| License/styles preservation | Byte comparison against original HUD passes; CSS diagnostic hook retained |
| Node 22 parity | Active tests and validator pass locally on 22.23.2; hosted Ubuntu CI has not executed |
| Foundry server setup | Both copied applications boot with fresh isolated data and released dependencies; both require license activation |
| Activated-world acceptance | Not run; license copy authorization or maintainer activation required |
| UI/Canvas/cards/GM-player/socket matrix | Pending on both builds; activation-page observation is not module acceptance |
| Independent Claude review | Not run; no installed executable or callable integration found; [review packet](../Handoffs/CLAUDE-REVIEW.md) prepared |
| Release verification | No `compatibility.verified`; prerelease retained; all runtime/review gates remain required |

### Test-first record

Local logs are ignored under `RuntimeTests/evidence/`. Registration first failed because the inherited API declared 2.0 instead of 2.1. Action/dispatch tests then failed against empty handler factories; workflow tests failed because execution was not yet implemented. These define missing behavior, not independent proof that every old formula was exercised. Package tests failed for the missing transitive validation API. A later initiative regression failed because a changed active Combat still received a roll; the fix resolves all tokens first and rechecks the active Combat before selecting eligible IDs.

Red logs: `p0-registration-red.txt`, `p2-actions-red.txt`, `p2-dispatch-red.txt`, `p3-workflows-red.txt`, `p1-package-red.txt`, `p5-initiative-red.txt`. Green logs: `active-green-node22.txt`, `active-green-node24.txt`, `reference-conformance-green.txt`, `legacy-green.txt`, `reference-integrity-green.txt`, `package-green.txt`.

Harness corrections: an early Proxy import double was accidentally thenable and hung; it was replaced with named exports. Two action assertions omitted the intended general actor-sheet action and were scoped to the operation under test. An initial literal wildcard copy was rejected without copying files, then corrected to returned directory entries. Socketlib's manifest version includes `v1.1.3`; the disposable installer check was corrected to accept that exact release labeling. No reference/source change was used to satisfy these harness corrections.

### Package and source boundaries

Archive generated in the dev.1 pass: SHA-256 `0b11bfc509b9f464dd83feaafd4ce7892a6fd28325d354397f1cd2f3c2d35893`, retained under `RuntimeTests/artifacts/token-action-hud-cnc-reforged-0.1.0-dev.1.zip`. Its contents were manifest, entry point, five runtime `.js` files, English language file, inherited CSS, inherited license. System/Core helper code is imported from installed dependencies and is never shipped in this ZIP. At the end of that pass, installed Reforged files on both disposable generations matched all ten source hashes; the current artifact/installations are recorded below.

The exact pre-refactor monolith remains in `Archive/Implementation/0.1.0-dev.0/module.js`, SHA-256 `3cb5490664d27d6b9e61b4f81392fe9c6c7b699f97b696fc3b9f0e47556bdfb4`. Its old registration/dispatch paths and Number Appearing handler/icon are no longer active. Retention/removal was requested; no historical copy was deleted.

### Disposable runtime setup and outstanding acceptance

Copies only: Foundry 13.351 application from `F:\FoundryVTT\FoundryVTT-WindowsPortable-13.351\App\resources\app`; Foundry 14.368 from `F:\Projects\Foundry Development\Portable\FoundryVTT-WindowsPortable-14.368\App\resources\app`. Both source application trees had no reparse points. Destinations are `RuntimeTests/v13/application` and `v14/application`, with separate `data` roots and ports 31351/31468. No original application, Config, or world was modified. Fresh data contains only test packages/config/logs; no existing world content was copied.

| Artifact | Official origin | SHA-256 |
| --- | --- | --- |
| C&C 2.0.5 | [Released ZIP](https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades/-/releases/v2.0.5/downloads/castles-and-crusades-v2.0.5.zip) | `f008c970008be6efd27e6bf82629045a7fd03d104c2d39208da3eee0c4798170` |
| Core 2.1.2 | [Released ZIP](https://github.com/Larkinabout/fvtt-token-action-hud-core/releases/download/2.1.2/module.zip) | `f56b81717ce302f3e4c6122979af620ddd128dea161c208b1552e5a40b696879` |
| socketlib v1.1.3 | [Released ZIP](https://github.com/farling42/foundryvtt-socketlib/releases/download/v1.1.3/module.zip) | `e62ce67da405218a89389e16f03f1d8b676f3bcec0eee621c3bea607af82f02e` |

The official latest C&C manifest downloaded during setup identified 2.0.5 and its exact release URL; the guessed versioned generic-manifest endpoint returned 404. No reference baseline was changed. C&C's seven imported source files in the published ZIP match pinned checkout text after CRLF/LF normalization; raw byte hashes differ because of line endings. Published Core is used because the reference source manifest identifies 2.1.0 and is not its built release package. ZIP entries were checked for containment before extraction; installed IDs/versions were checked.

Foundry 13 boot: Node 22.23.2, port 31351, log `RuntimeTests/v13/data/Logs/debug.2026-10-05.log`. Foundry 14 boot: Node 24.15.0, port 31468, equivalent v14 log. Both report license signature required. A host-accessible v14 server returned HTTP 200 with the license form; evidence `RuntimeTests/evidence/v14-license-http.json`. The in-app browser visibly showed License Key Activation and Version 14 Build 368. No key was entered or EULA accepted; no HUD or system world was exercised.

The standalone Playwright launch failed with `spawn UNKNOWN` before opening a browser. This is a harness failure. The supported browser tool worked; its default 1280×720 viewport caused Foundry's minimum-height warning, so actual world acceptance must use at least 1024×768. Initial sandbox-only localhost probes were denied/unreachable; host-accessible startup resolved the HTTP check. An immediate restart saw the stale data lock; retry after expiration succeeded. These setup failures do not establish product defects or product acceptance.

No license file has been read/copied. Exact local license-copy authorization was requested; elapsed time does not grant it. Required next work: activate both roots, execute every P6 world/client scenario, record browser/world/roles/settings and exact installed hashes, resolve failures, then complete Claude independent verification and P7 release assessment. Public system-dialog authorization gaps remain a dependency concern requiring direct sheet comparison and explicit assessment.

Final documentation checks passed for ten current documents and 50 local link targets; current text/newlines/whitespace and `git diff --check` pass. Inherited changelog whitespace remains untouched. The final development artifact is installed in both disposable package destinations; no activated world acceptance is implied.

## Core context and layout audit — 2026-10-05

Current version: `0.1.0-dev.2`. This follow-up fixes confirmed P1/P2/P5 contract defects while P6 activation and P7 review remain pending. It changes selection handling and default group routing, without adding rule automation or widening dependency/Foundry ranges. Version metadata and download URL were updated together; no release was published.

### Findings and corrections

1. Pinned Core's `CharacterHandler.#handleSingleToken` uses the assigned world Actor when no tokens are controlled, but can attach an uncontrolled scene token matched by Actor ID. An unlinked candidate can have a different synthetic Actor UUID. Reforged previously added that token's initiative and bound actor-only actions to its token UUID. The action builder and click snapshot now accept token context only from controlled tokens. Actor-only payloads remain on the assigned Actor; stale token-bound actions are rejected if control is lost before the click. Later selection changes after a valid snapshot still do not redirect an Actor request.
2. Core's generic combat/visibility utilities also use its token fallback; they can operate on the uncontrolled candidate. Reforged excludes these two utilities without a controlled selection and preserves inherited exclusions. Selected single/multiple contexts retain Core utilities and behavior.
3. The scaffold's ordinary default layout marked both parent and child with the same system group ID/type. Actual Core routed actions to both, creating hidden parent actions and a second Item Macro entry. Top-level containers now have type `custom`, with `system` children. The familiar IDs/nest IDs and 17 system-group choices remain. This establishes correct source routing, not a claim that a duplicated button was observed in a browser.

The five new active regressions cover actor-only payloads, stale token control, live assigned-Actor dispatch, inherited utility exclusions, and one default system-group destination. Five new optional conformance tests import pinned Core's actual SystemManager, HudManager, ActionHandler, RollHandler, selection/layout/group handlers, and Item Macro extender. They exercise manager initialization/settings registration, child routing, zero spell counts, actor-only fallback, single-to-multiple refresh, extender registration, right-click, and internally caught asynchronous rejection. Small doubles supply the Foundry document/settings/UI-class boundary; no UI class is instantiated and no Canvas or sockets are run.

### Test-first and final evidence

Expected failures are preserved under ignored `RuntimeTests/evidence/`:

- `p2-actor-only-context-red.txt`: two failures reproduce unselected initiative and stale-token dispatch.
- `p1-layout-context-red.txt`: after the context fix, the default-layout assertion still fails because containers have system type.
- `p2-token-utilities-red.txt`: the missing exclusion exposes Core token utilities without control.
- `p1-core-manager-red.txt`: actual Core independently confirms duplicate system-group matches, exposed actor-only utilities, and two Item Macro entries. Its remaining two tests already pass; the three failures are product contract defects, not missing Foundry globals.

| Gate | Result / limitation |
| --- | --- |
| Active checks | 51 tests pass on Node 22.23.2 and 24.15.0; logs `context-audit-active-green-node22.txt` / `context-audit-active-green-node24.txt` |
| Pinned Core/system conformance | 11 pass on both Node versions; logs `context-audit-conformance-green-node22.txt` / `context-audit-conformance-green.txt` |
| Syntax/package validator | 20 JavaScript files and ten runtime files pass; includes the new optional test file |
| Reference integrity | Four checkouts still match pinned commits/origins/selected hashes and are clean; `context-audit-reference-integrity-green.txt` |
| Legacy reproductions | Eight pass separately; `context-audit-legacy-green.txt`; no repaired-runtime claim |
| Build/ZIP | Ten allowlisted entries and all decompressed hashes pass; `context-audit-build-green.txt` / `context-audit-package-green.txt` |
| Installed artifact | Both disposable Reforged package directories are dev.2; all ten hashes match inventory; `context-audit-installed-packages.json` |
| Original boundaries | License/styles preservation passes; references, archives, CSS diagnostic hook, dependency ranges, and live data remain untouched |
| Foundry / independent review | No new world/client acceptance or Claude review; P6/P7 gates remain pending |

An initial combined Core import probe lacked the UI-class globals imported by Core's settings module. The new harness supplies only class definitions and settings metadata at that boundary; it never invokes forms or Foundry startup. That initial import error was a harness limitation. No pinned Core or system source was altered.

### Current artifact and next gate

Current archive: `dist/token-action-hud-cnc-reforged.zip`, SHA-256 `7a4c05ce333510d9bf372cea00a2587da0d60ee7d34d6d6e6e4aa1f016bc3382`. Inventory: `dist/package-inventory.json`. Both isolated installations match all ten files. Extraction checked ZIP entry containment, exact disposable module destinations, and ancestor/package reparse points. The prior dev.1 ZIP was hash-checked and retained before rebuilding; no historical copy was deleted.

The existing host-accessible v14 server session 84653 remained running at this audit's process check. Both data roots still await license activation; no license contents were read/copied, no EULA accepted, and no world/client matrix row executed. The earlier exact license-copy authorization and independent review-method questions remain unanswered. The independent Claude gate requires an available authorized reviewer/tool. Complete P6/P7 after those prerequisites are resolved; no verified compatibility claim is warranted yet.

No additional code became unreachable in this correction. The old archived monolith and its orphan Number Appearing handler/icon remain pending the previously requested retention decision. Documentation/current handoff/review packet are updated; ten documents and 50 local file targets pass newline/link/current-whitespace checks, and `git diff --check` passes. Git remains on inherited `main`/HEAD with the same remotes and one root worktree; no staged changes or Git mutations were introduced. Repeatable evidence distinguishes authored tests, actual pinned-source contracts, prepared servers, and still-pending runtime/review gates.

## P6/P7 prerequisite audit — 2026-10-05

The preceding goal turn made progress by correcting Core context/layout, adding meaningful tests, and installing the verified dev.2 artifact. This continuation rechecked the remaining prerequisites; it does not claim new implementation or acceptance.

- Process session 84653 is confirmed live by its process handle. The existing browser tab remains at `http://127.0.0.1:31468/license`, with License Key Activation visible; only URL/heading visibility was inspected, without reading input values.
- Neither disposable Config contains `license.json`; both disposable world directories contain zero worlds. License-copy authorization or maintainer activation remains unanswered. No license contents were read/copied, no agreement accepted, and no world tests executed.
- No Claude command is available on PATH or at the inspected native/npm default locations, and no callable Claude reviewer is exposed. The independent review-method request remains unanswered; no review has occurred.
- All ten installed files on each generation still match the inventory, and the dev.2 ZIP remains SHA-256 `7a4c05ce333510d9bf372cea00a2587da0d60ee7d34d6d6e6e4aa1f016bc3382`. Git root/HEAD/branch/remotes/worktree/status remain consistent with the prior pass. No passing tests were rerun without a changed concern.

The same activation/review prerequisites have now blocked required work across three consecutive goal turns. Code/source-contract checks cannot substitute for the explicit P6 real-world/client matrix or P7 independent review. No further required acceptance work is possible without user input or external-state change. The full goal is therefore blocked, not completed; its scope remains unchanged. Resolve activation and reviewer access, then resume P6/P7 and fix any findings. Historical copies, live worlds, active source, and packaged bytes remain untouched in this audit.

## Authorized v14 runtime work and dev.3 correction — 2026-10-05/06

The maintainer authorized `F:\FoundryVTT\FoundryVTT-WindowsPortable-14.368` for testing, then explicitly approved a Playwright harness for simultaneous GM, owner, and non-owner contexts. This resolves the v14 activation prerequisite recorded above. Its existing `Config/license.json` was copied into the isolated v14 Config and compared without displaying contents/hashes. Foundry verifies the license. No new EULA was accepted, no original application/data was modified, and only one server was run at a time. A separate v13 activation/test authorization question remains pending.

Runtime baseline: Foundry 14.368, Node 24.15.0, C&C 2.0.5, published Core 2.1.2, socketlib v1.1.3. Current app is the authorized portable `App/resources/app/main.mjs`, with explicit workspace `RuntimeTests/v14/data`, port 31468, and world `cnc-reforged-v14-acceptance`. Sessions 84653 and 70176 are terminal/missing; current server session is 27368. Recheck its handle before restarting. Foundry and package versions were inspected from actual clients, not inferred from source manifests.

The disposable world initially contained three synthetic Actors, nine Items, five tokens, a blank acceptance scene, the default Foundry scene, a guarded setup macro, and users Gamemaster, CNC Owner, and CNC Observer. An actor-only scene with one unlinked token was subsequently added. No purchased content or live-world export was used. Some fixture HP/ownership/encounter values were changed for tests; ownership and test settings are restored by the harness. Runtime data and evidence remain ignored/excluded from the release.

### Real defect repaired through a regression

The monster sheet showed INT `P`, but Reforged's passive HUD stats omitted it. The current model stores `monsterINT.value`; the builder read the obsolete `intelligence.value` field. The meaningful failing test in `p6-monster-int-red.txt` demonstrated reading an obsolete value instead of `P`. Dev.3 changes that one lookup while retaining the Intelligence label/action identity. Its real HUD badge is verified by the runtime case and `RuntimeTests/v14/evidence/monster-intelligence.png`.

Active checks: 52 tests pass on Node 22.23.2 and 24.15.0; 11 Core/system conformance tests pass on both; eight legacy reproductions and four clean pinned reference checks pass. Syntax/package validation covers 20 JavaScript files and ten runtime files. Logs: `p6-int-active-green*.txt`, `p6-int-conformance-green*.txt`, `p6-reference-integrity-green.txt`, `p6-legacy-green.txt`, and `p6-int-package-green.txt` under `RuntimeTests/evidence/`. No reference checkout, inherited license/style, or CSS diagnostic hook was changed.

Current dev.3 ZIP SHA-256: `ac2fd461b321abfd3fba693b7e4bb793a0e8a30dbd9fd41db6c0d90e340fd2e5`. The ten-file inventory and decompressed ZIP bytes pass. Both isolated module directories were refreshed and match the inventory; v13 is installed but has not run world acceptance. Prior dev.1/dev.2 artifacts are retained under `RuntimeTests/artifacts/`. Version metadata/download URL changed together; no verified compatibility field or publication was added.

### Runtime evidence and its scope

GM smoke on dev.2 exercised real HUD mode discovery, the C&C weapon dialog, cancellation with no new messages, an untargeted thrown attack, right-click Item sheet, configured SIEGE challenge/modifier card, unprepared Actor-data spell damage, targeted spell damage, and repeated GM damage application. The target changed from 15 HP to 10 once after a rolled damage total of 5; the duplicate click reported that the action had already been used. Screenshot: `RuntimeTests/evidence/v14-siege-spell-smoke.jpg`. This smoke also found the INT defect; dev.3 acceptance verifies the corrected package separately.

Approved harness: `RuntimeTests/evidence/v14-acceptance.mjs`, using installed Edge 154.0.4258.53, three isolated 1400×1000 contexts, actual Foundry documents/Canvas/socket clients, and ordinary HUD inputs. The current checkpoint/final report is `RuntimeTests/v14/evidence/acceptance.json`; targeted runs use `acceptance-filtered.json`, with copied named reports and console logs. The prior twelve-case all-pass baseline is retained under `baseline-12-pass/`. Consult the latest report for exact final counts; a green comparison of a known limitation is not full authorization acceptance.

Covered runtime scenarios include concurrent role startup/handler construction; legal weapon modes and one default action-group destination; non-owner control denial; right-click sheets; Ctrl preserving feature blind defaults; public description-only Items; targeted spell cards with GM-only HP controls and duplicate application protection; actual owner attack-card damage request executed by the active GM; monster INT/zero stats; chat-only HD without HP/XP writes; unit attack/formation/morale/damage; synthetic Actor UUID dispatch; all four visibility modes across clients; duplicate pending/cancelled spell requests; captured Actor preservation when selection changes; owned bridge rejection after permission revocation; linked-token initiative isolation; actor-only world Actor with an uncontrolled synthetic candidate; configured SIEGE bases/challenges; and inactive encounter refusal. Screenshots and per-case values support only those exercised paths.

### Confirmed dependency limitation

The public weapon-dialog comparison temporarily revoked the owner's Character permission while its dialog was open. The HUD request and direct `actor.sheet.requestWeaponRoll` both posted the same `1d20 + 2 + 2` roll afterward. Evidence: `RuntimeTests/v14/evidence/public-revocation-comparison.json` and `RuntimeTests/evidence/v14-public-revocation-targeted3.txt`. The system's public method has no post-dialog ownership callback; Reforged-owned SIEGE/spell bridges do reject revocation. This is a material release concern requiring independent assessment/system API improvement. Matching direct-system behavior proves attribution/parity, not that the authorization invariant is satisfied. No rule engine was copied or private sheet method called to hide it.

### Harness corrections and remaining gates

Cached Chromium failed with `spawn UNKNOWN`, including the host-accessible launch; installed Edge works. Early runs were blocked by the new-player configuration window, default multi-selection/disabled Left Click Release, Foundry's 250ms double-click handling, camera panning, and existing fixture encounters. The driver closes onboarding, uses Shift-release with spaced pointer gestures, reads current coordinates, establishes a visible camera target, and handles/reinitializes the existing fixture tracker. Card selectors are scoped to `#chat`, because v14 also renders hidden notification copies. Blind rolls legitimately show `?` placeholders; privacy assertions reject numeric content rather than all dice markup. Damage application is reserved to the active GM; the player socket case uses attack-card damage requests. Unit morale's sheet formula includes its numeric bonus. These corrected expectations are harness issues, not additional module defects. Failed reports/screenshots remain in attempt directories.

A client redraw is used between the independent public-revocation comparison paths after restoring ownership, avoiding stale token visibility as a precondition. The comparison itself is measured before that redraw. Expected internally caught permission errors are preserved and labeled by case; they are distinct from unhandled client failures.

The full P6 matrix is not yet complete. Outstanding coverage includes remaining mode/finesse/critical/automatic-damage and multiple/changed/deleted target combinations, further document-deletion/fallback/customization/extender cases, configured route-prefix acceptance, and v13 acceptance. P7 independent Claude review has not occurred and its method remains unresolved. No additional active code became unreachable; archived originals remain retained pending the prior cleanup decision. The full implementation goal remains incomplete.

Final current report: the 22-case run has zero failed assertions, comprising 21 functional cases and one direct-system comparison that confirms the material revocation limitation. There are no unhandled client errors; the expected caught permission error is attached to its successful SIEGE-revocation case. Linked-token isolation records A's initiative unchanged when the owner rolls B. Report: `RuntimeTests/v14/evidence/acceptance.json`; log: `RuntimeTests/evidence/v14-acceptance-final-run.txt`.

Additional targeted cases pass for system-owned automatic damage (exactly one attack card and one damage card, without automatic HP application) and two-target spell damage (one system card per target, with HP/preparation unchanged). Logs: `v14-auto-multiple-targeted.txt` and `v14-multiple-targeted2.txt`; the first multiple-target attempt required the normal Shift-add targeting gesture and is preserved separately. These extend the scope above; remaining finesse/critical/changed/deleted-target combinations and the other listed gates are still open. The current approved harness includes these extra cases, so its next full run will contain 24 cases. Do not describe a targeted pass as a completed full-matrix run.

## Resumed v13/v14 acceptance — 2026-10-20

Current Git root/HEAD/branch/remotes/worktree and complete dirty status were inspected before work. They remain the inherited `main` at `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6`, no tracking, intended DT357 origin/original upstream, one root worktree, no staged changes. All pre-existing changes and the historical `HANDOFF_20261008.md` were preserved. No commit, publication, live deployment, reference refresh, or runtime product-code change occurred; the version remains dev.3.

### Authorization and exact setup

The prior v14 process handle was missing, and host process/port checks confirmed no test server running. The old external portable v14 application path was absent; the prepared project application copy is still 14.368. Both ten-file installed Reforged packages matched `dist/package-inventory.json`, and the ZIP is still SHA-256 `ac2fd461b321abfd3fba693b7e4bb793a0e8a30dbd9fd41db6c0d90e340fd2e5`.

The maintainer explicitly answered **“Authorize isolated v13 testing.”** Its existing isolated v14 activation was copied into the verified isolated v13 Config and compared without displaying contents or hashes. No new EULA was accepted. v13 now has a dedicated `cnc-reforged-v13-acceptance` world, three synthetic Actors/nine initial Items/five initial tokens, and Gamemaster/CNC Owner/CNC Observer. The guarded fixture macro and public document APIs were used; a later actor-only case adds its synthetic scene/token. `RuntimeTests/v13/evidence/fixture-setup.json` records setup. The welcome telemetry prompt was dismissed without choosing a preference.

| Runtime | Application/data | Browser / dependencies |
| --- | --- | --- |
| Foundry 13.351 / Node 22.23.2 / port 31351 | `RuntimeTests/v13/application`, `RuntimeTests/v13/data`, named v13 acceptance world | Edge 155.0.4283.62; C&C 2.0.5, published Core 2.1.2, socketlib v1.1.3, Reforged dev.3 |
| Foundry 14.368 / Node 24.15.0 / port 31468 | `RuntimeTests/v14/application`, `RuntimeTests/v14/data`, named v14 acceptance world | Same browser/package versions; independent data and clients |

Only one licensed server ran at a time. Both are now stopped; host verification found zero matching server processes and zero listeners on 31351/31468. Both isolated temporary `routePrefix` settings are restored to `null`. Process handles from earlier entries are historical, not a reason to assume a server is live.

### Results and actual scope

Each generation has **30/30 default-route cases** and **32/32 configured `cnc-acceptance` prefix cases**. Named snapshots under `RuntimeTests/<generation>/evidence/` are `acceptance-20261020-full30.json` and `acceptance-20261020-prefix32.json`. Full logs include `v14-20261020-full30.txt`, `v13-20261020-full3.txt`, `v13-20261020-prefix-full32-final.txt`, and `v14-20261020-prefix-full32.txt` under `RuntimeTests/evidence/`. The 32 comprise 31 functional cases and one comparison confirming a known limitation, not authorization acceptance. [The coverage map](RUNTIME-COVERAGE.md) identifies unexecuted P6 rows explicitly.

New runtime evidence covers:

- Deterministic direct-system/HUD parity for melee, DEX-favored finesse, thrown STR damage, and propelled damage; all three critical settings, critical disabled, natural 1 failure despite a large bonus, and natural 20 automatic-hit enable/disable.
- Confirmation-time targets for weapons/spell damage; no roll after pending Item/Token/Actor deletion; unchanged preparation and recovery of the same action after a malformed formula is corrected.
- A registered alternate sheet with no public weapon request, providing Item-sheet fallback without chat; and a real installed Core action-handler extender rendered exactly once in its system child group.
- Existing GM/owner/non-owner visibility, system cards, actual GM socket authority, duplicate damage safety, actor-only/synthetic context, linked-token tracker isolation, cancellation, passive stats and monster/unit cases on v13 as well as v14.
- Actual successful browser responses for Reforged's adapter plus all seven system import files under the configured prefix. This proves those installed routes, not that every system asset is prefix-safe.

The approved harness now takes bounded `CNC_FOUNDRY_GENERATION`, `CNC_ROUTE_PREFIX`, and regex `CNC_CASE_FILTER` settings. It retains separate full/filtered reports and records failing resource paths without query strings. v13 bootstrap and direct-sheet resource probes are ignored local development inputs. No private system workflow was called, copied, or replaced.

### Remaining dependency concerns and failure classification

The public weapon-dialog revocation comparison still reproduces on **both generations**: the system request and HUD delegation post after ownership is revoked. Reforged-owned bridges reject revocation/deletion. The comparison remains a material authorization concern requiring independent assessment/system API improvement.

The prefix runs contain **14 resource-404 console entries each**, plus **five expected caught negative-case errors**; there are no unhandled `pageerror` entries. The missing decoration requests are `/systems/castles-and-crusades/assets/tlg_watermark.webp` and `/ui/parchment.jpg`, emitted by the system stylesheet's root-absolute URLs. A direct `item.sheet.render(true)` with no HUD action reproduces them. See `RuntimeTests/v14/evidence/prefix-resource-hud-20261020.json`, `prefix-resource-direct-system-20261020.json`, and `RuntimeTests/evidence/v14-20261020-direct-sheet-resources.txt`; source locations are recorded in runtime coverage. Functional cases passing does **not** establish a clean resource/console gate. Reference/system CSS and the inherited diagnostic hook were not patched.

Preserved failures include a 23/24 v14 run with a repeated target click inside Foundry's double-click interval; a target point hidden by transient cards; v13 icon-bearing Roll/Cancel labels, sidebar-collapse behavior, and a leftover v14-specific world guard; a probe that incorrectly assumed reference Core module paths existed in its bundled release; and prefix setup attempts using an ignored CLI option or a still-fresh shutdown lock. These are driver/setup errors, not module regressions. The driver uses Shift/spaced targeting, unobstructed points, system dialog action selectors, actual sidebar state, the published Core API, configured isolated prefix options, and ready-server checks. Failed reports/screenshots/logs remain under attempt folders. A lock was never removed to force startup.

### Source and package boundaries

Fresh Node 24.15.0 checks pass: **52 active tests**, **11 conformance tests**, **eight legacy reproductions**, **four clean pinned references**, and the 20-JavaScript/ten-release-file validator. Logs: `RuntimeTests/evidence/resume-20261020-active.txt`, `-conformance.txt`, `-legacy.txt`, and `-references.txt`. Earlier Node 22/24 source-test evidence remains historical; actual v13 server execution this pass uses Node 22.23.2. Hosted CI and independent Claude review were not run.

Installed dependency hashes are in `RuntimeTests/evidence/20261020-runtime-inventory.json`. C&C data-model/helper/stylesheet text matches pinned source after CRLF normalization, while raw checkout/release bytes differ. Published `system.json` expands the source `download` placeholder; all other parsed fields match. Core's source/published manifest discrepancy is still preserved. No reference or installed system code was modified.

The active version/package bytes are unchanged, so this pass did not rebuild the ZIP. The original license/styles, archives, and orphan Number Appearing elements remain intact; no additional active code became unreachable. The review packet, plan, runtime README, coverage map, changelog, and current handoff are updated. Finish the remaining P6 matrix rows and obtain actual independent Claude review before P7 sign-off or verified compatibility. The goal remains incomplete.

Final documentation/package QA: nine updated documents and 58 local link targets pass UTF-8/newline/link checks; three active harness/probe scripts pass syntax checks; `git diff --check` passes. Thirty source/installed module-file comparisons match the ten-file inventory, and 18 normalized system software/style comparisons match pinned text. One unchanged upstream changelog trailing-space line was confirmed against HEAD and preserved. Evidence: `RuntimeTests/evidence/20261020-document-package-qa.json`. Final host checks confirm no test server/listener and restored null prefixes.

## 2026-10-20 — Dev.4 fallback repair and completion of named runtime scenarios

### Product change and red/green evidence

With monster-save capability unavailable, Open Actor Sheet and the save-to-sheet fallback used the same `openActor` payload/ID. Actual Core deduplicated them, leaving one shortcut. A new active regression and an actual-Core conformance regression both failed with `1 !== 2`. Dev.4 adds the `monsterSave` discriminator only to that fallback; normal save actions are unchanged. No new active code became unreachable.

Logs under `RuntimeTests/evidence/`: `p6-fallback-identity-active-red.txt`, `-core-red.txt`, `-active-green.txt`, and `-core-green.txt`. The complete checks pass: **53 active tests and 12 conformance tests on Node 24.15.0**, and the same **53/12 on Node 22.23.2** (`p6-dev4-node22-active-green.txt`, `-core-green.txt`). Eight unchanged legacy reproductions pass (`p6-dev4-legacy.txt`); four pinned references verify clean (`p6-dev4-references.txt`). Validator: 20 JavaScript files and ten release entries.

Version metadata changed together to `0.1.0-dev.4`, including package lock, entry-point JSDoc and download tag. Build and decompressed ZIP entry/hash checks pass (`p6-fallback-identity-build.txt`, `-package.txt`). ZIP SHA-256: `53d3fd9eee6d3f7b9583bba561850ba9c9e61c6588824aad4b203997ff838cd7`. Both isolated installs match all ten files (`p6-fallback-identity-installed.txt`). The bounded `RuntimeTests/evidence/install-isolated-package.ps1` rejects live test servers, unexpected files/reparse points, path escapes and inventory discrepancies. It neither deletes unknown files nor targets a live installation. Exact dev.3 ZIP/inventory remain under `RuntimeTests/artifacts/`, with the earlier recorded hash.

### Real runtime scope

The approved three-client harness now defines **43 cases: 41 functional cases and two dependency-limitation comparisons**. Exact per-generation/default/prefix results and named snapshots are in [runtime coverage](RUNTIME-COVERAGE.md). Tested software remains Foundry 13.351/Node 22.23.2 and 14.368/Node 24.15.0, C&C 2.0.5, Core 2.1.2, socketlib v1.1.3, Edge 155.0.4283.62. Only one activated isolated server runs at a time. No live world, purchased content, new EULA, telemetry preference, or license disclosure was involved.

Added cases exercise legacy weapon fallback/direct parity; targets deleted before confirmation; configured secondary SIEGE base, negative challenge/situational modifiers and window-close cancellation; blank unit and zero-HD monster inputs; missing/mixed combatants, reroll and no encounter in a new scene; stale pre-click payloads after deselection, Item deletion and mode edits; native malformed Item formula plus rejected-request recovery; missing-capability sheet shortcuts through installed factories and real Core; and saved layout/edit/reload/reset. Actor-only dispatch now distinguishes world level 2 from synthetic-candidate level 9 using an actual spell roll. Natural-one-always-fails disabled is also compared with the direct system request.

Boundaries: current monster HD is an integer with minimum zero, so negative/fractional defensive cases remain source-level tests rather than illegal runtime document injections. Capability omission sets the adapter's returned capability false while retaining installed factories/Core/documents/UI; it is not a physically missing shared system file. Public Item rejection uses a documented temporary instance-method fault after separately observing C&C's native formula-error handling, then restores the native request. Registered alternate sheet/extender probes do not claim testing unrelated third-party plugins.

### New dependency failure and corrected driver assumptions

**Core 2.1.2 loses its customization context menu after full HUD close/reopen on both builds.** A normal initial unlocked Features right-click shows Edit; deselecting long enough for full close and selecting again creates a different root. `_rootListenersAttached` remains true, so Core's `_onRender` guard at `module/applications/token-action-hud.mjs:203–205` skips root listeners. The new unlocked/customization-enabled root shows no menu. Client reload restores it. The explicit comparison captures before/after state; it is attribution evidence, not lifecycle acceptance. A subsequent, separate saved-layout case starts after that reload and verifies persistence/reset through actual Core forms and disk storage. No private listener call, Core/reference patch or silent workaround was introduced.

The public weapon-dialog ownership gap and prefixed C&C decoration 404s also remain. Direct system requests/sheets reproduce them. The current reports retain both comparison concerns; decoration failures are in `failedResources` and console evidence. The final v14 default report also records three unhandled resize errors, detailed below. These failures leave P6 acceptance and the relevant compatibility claims open even when all functional/comparison assertions pass.

Preserved driver failures: initial legacy fixtures were unequipped, adding a badge to the accessible name; native `Item.roll` catches malformed formulas internally, so it does not reject the caller; the first customization cleanup restored layout JSON but left the lock flag set, making later clicks edit selection. The driver now equips only its temporary test weapons, distinguishes native caught errors from an explicit rejected request, and restores layout, position and lock state. Full 35/42 and 41/42 attempts remain in evidence. Importantly, repeated 41/42 menu failures persisted after the lock correction and led to the genuine Core lifecycle reproduction; they were not erased or relabeled as a solved driver bug.

### Remaining gates

Dependency resolution/release-impact assessment, actual independent Claude review, findings resolution and final compatibility sign-off remain required. Claude was again absent from PATH; no independent review, hosted CI, commit, remote creation, publication, release, archive deletion or live deployment occurred. The original license/styles/CSS diagnostic hook and pinned sources remain intact. The historical `HANDOFF_20261008.md` is unchanged; current continuation and review inputs are in `Handoffs/`.

Final dev.4 runtime results: **43/43 functional/comparison assertions on default and prefixed routes for each generation**, comprising 41 functional cases and two confirmed-limitation comparisons per run. Named reports are `RuntimeTests/<generation>/evidence/acceptance-dev4-default43.json` and `acceptance-dev4-prefix43.json`; logs are `RuntimeTests/evidence/p6-dev4-<generation>-<route>43.txt`. Default runs contain 11 expected caught negative-case errors and no failed resources; prefix runs contain those 11 errors plus 14 decoration 404s. **V14 default additionally has three unhandled owner-client `customWidth` null errors; the other three reports have none.** This was caught by final record QA, correcting an earlier quick summary; the original report is preserved.

The unhandled events were temporally labeled finesse/direct-request (one) and malformed-spell (two). Original capture retained messages without stacks. A focused rerun of those two cases did not reproduce them. A concurrent-update/hover probe then reproduced the same error with an actual installed Core `GroupResizer.resizeGroup` stack (`dist/token-action-hud-core.min.mjs:1:56979`, `:1:53339`), matching source `module/handlers/group-resizer.mjs:296`'s nullable group-settings dereference. Evidence: `RuntimeTests/v14/evidence/acceptance-dev4-resize-parallel-probe.json` and `RuntimeTests/evidence/p6-dev4-v14-parallel-resize-probe.txt`. It uses 80 public GM Actor-level updates concurrent with 40 owner hover cycles and restores the original level; it does not replace methods or patch dependencies. A prior less-concurrent probe had no page errors. No v13 resize reproduction is claimed. The driver now retains stacks. This is a fourth dependency concern; refresh/browser-error acceptance remains open. Final shutdown state and document/package QA are recorded separately after diagnostics.

Final record/package QA passes: ten updated documents, 60 local Markdown targets, 30 source/installed module-file hashes, exact dev.4 and retained dev.3 ZIP hashes, unchanged license/styles, version/download consistency, harness syntax and `git diff --check`. Installer PowerShell syntax also passes. Evidence: `RuntimeTests/evidence/20261020-dev4-document-package-qa.json` and `p6-dev4-final-qa.txt`. QA explicitly preserves the three failing v14 browser errors; it validates record consistency, not runtime acceptance. After the resize diagnostic, both test servers and ports are stopped and both prefixes are null (`20261020-dev4-stopped-state.json`).

## 2026-10-20 — Dependency resolution and release-impact assessment

The previous goal turn made progress: it fixed the fallback identity and produced new runtime defect evidence. This continuation inspected current Git/source/report state and checked supported integration seams rather than repeating already-passed suites. Root remains the sole worktree on `main`, HEAD `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6`, no tracking branch or staged changes; existing modifications/untracked work are preserved.

Anonymous official release APIs checked at `2026-10-21T04:54:55Z` returned Core 2.1.2 and C&C v2.0.5; no newer published candidate was identified. See `RuntimeTests/evidence/upstream-releases-20261020.json`. Browser reads also inspected the official release/package pages; GitLab page fetches were unavailable, so direct official API responses supply the recorded version observations. No checkout was fetched/refreshed and no installed dependency was modified.

Source review confirms C&C's public weapon request has no post-dialog ownership callback. Its `skipDialog` path does accept explicit situational modifier and roll mode, but an adapter-owned prompt would lack the privately assembled native formula preview and alter the complete delegated workflow. That design tradeoff was not silently substituted. Core's published API exports integration handlers/managers, not the HUD/resizer classes; the existing render/context hooks do not repair the missing root listener or nullable resize internals through the supported integration contract.

[Runtime coverage](RUNTIME-COVERAGE.md#release-impact-and-next-action--2026-10-20) now records an author assessment and closure evidence for each failure. This is not independent release sign-off or a compatibility waiver. The maintainer was asked to authorize separate local dependency fixes in disposable copies, preserving references/excluding fixes from the Reforged ZIP, or wait for upstream fixes. A second question asks how the required Claude review will run; Claude remains absent from PATH and no callable Claude integration is exposed. No independent review has occurred.

No active source/version/package bytes changed; no new code became unreachable. Existing dev.4 tests/ZIP/runtime evidence remain applicable. Source tests and runtime suites were not rerun merely for this documentation/read-only investigation. Reference integrity, document/package consistency and final stopped-server state are checked separately below. P6/P7 and the full goal remain open while those concrete dependency/review decisions are pending.

Continuation checks pass: four clean pinned references (`continuation-20261020-dependency-references.txt`), ten documents/62 local targets, 30 source/installed module hashes, unchanged ZIP/archive/license/style/version checks and Git whitespace (`continuation-20261020-dependency-qa.json` / `.txt`). The QA record still explicitly retains all known failing browser evidence. Host inspection confirms both test servers/listeners absent and both prefixes null (`continuation-20261020-dependency-stopped.json`). These checks do not resolve the acceptance failures or substitute for Claude review.

## 2026-10-21 — Upstream-error handoff and reviewer-policy change

The maintainer answered the outstanding questions: create a Markdown file for the separate C&C 2.0.5 system update thread, and remove the Claude CLI review requirement from `AGENTS.md`. This does not authorize dependency edits, messages to that thread, a compatibility waiver or publication.

Created [UPSTREAM-ERRORS.md](UPSTREAM-ERRORS.md) with tested versions/commits, reproduction steps, observed/expected outcomes, source locations, existing report/stack evidence and regression criteria. It explicitly routes CNC-01/CNC-02 to the C&C system work and identifies TAH-01/TAH-02 as separate Token Action HUD Core defects. Local ignored evidence availability and the difference between scenario assertions and clean runtime acceptance are stated.

Removed mandatory Claude/external tool review from project instructions and P7. P7 now requires validation handoff, findings resolution and final release assessment, with optional external review. Updated current-facing README/design/coverage/compatibility/handoff text so a missing CLI cannot reappear as a completion gate. The former Claude packet and dated validation/changelog entries are preserved as history and explicitly superseded; no review is falsely claimed.

This is documentation/instruction work only. Module source, manifests, package version, ZIP, installed module copies and pinned dependencies are unchanged. No product code became unreachable. No Foundry server or browser suite was started; earlier runtime results remain historical evidence, and the four upstream failures remain unresolved. No active source tests or rebuild are needed for these documentation-only changes; document/policy/package and reference checks are recorded below.

Checks pass: 12 documents, 91 local Markdown targets, 30 source/installed module hashes, unchanged dev.4/retained dev.3 ZIPs and license/styles/version metadata, harness syntax and Git whitespace. Explicit policy checks confirm zero Claude mentions in `AGENTS.md`, no mandatory external reviewer in current P7, all four issue headings present and the handoff excluded from the module inventory. All four pinned references verify clean. Evidence: `RuntimeTests/evidence/20261021-upstream-document-qa.json`, `.txt` and `20261021-upstream-references.txt`. The generated QA script is separate from the historical QA runner; previous results were not overwritten. Runtime acceptance remains open for the existing upstream failures, not for a missing review CLI.

## 2026-10-21 — Remaining HUD work and dev.5 readiness

The maintainer requested all remaining HUD work independent of the upstream C&C/Core fixes. [HUD-READINESS.md](HUD-READINESS.md) audits P0–P7 deliverables, source/runtime evidence, package contents, metadata/license/attribution and retention/release decisions. No further independent HUD feature is identified. Final P6/P7 acceptance still requires corrected dependencies and retesting; no compatibility waiver, mandatory external review, dependency edit or publication is implied.

### Test-first sheet-render correction

Code inspection found that right-click used Core's `renderItem()` helper, which invokes the Item sheet but returns a boolean rather than its asynchronous render promise. The dispatcher therefore released its pending guard too early and could not catch a later render rejection. Two active regressions failed first: missing caught diagnostic (`0 !== 1`) and duplicate render requests (`2 !== 1`). An actual-Core entry-point regression also failed with a missing diagnostic. Logs are `RuntimeTests/evidence/20261021-hud-sheet-active-red.txt` and `20261021-hud-sheet-core-red.txt`.

`scripts/roll-handler.js` now awaits the captured live Item's public `sheet.render(true)` directly after the usual revalidation. Core's `isRenderItem()` still decides right-click/modifier behavior. The existing catch/finally contains render failures, retains the operation guard until completion and permits later retry. No private API, global interception, extra abstraction or dependency workaround was added. No active code became unreachable. The archived monolith/orphan elements remain pending the prior cleanup decision.

### Source/package checks

| Check | Result | Evidence under `RuntimeTests/evidence/` |
| --- | --- | --- |
| Node 24.15.0 active check | 55 pass; 20 JavaScript files / ten release entries validate | `20261021-hud-sheet-active-green.txt` |
| Node 24.15.0 actual Core/system conformance | 13 pass | `20261021-hud-sheet-core-green.txt` |
| Node 22.23.2 active/conformance | 55 / 13 pass; command-local PATH selects Node 22 for npm children | `20261021-hud-sheet-node22-active.txt`, `20261021-hud-sheet-node22-core.txt` |
| Legacy defect reproductions / pinned reference integrity | Eight reproductions pass; all four checkouts clean | `20261021-hud-legacy.txt`, `20261021-hud-references.txt` |
| Build / ZIP | Ten allowlisted files, exact entries and decompressed hashes pass | `20261021-hud-build.txt`, `20261021-hud-package.txt` |
| Isolated installation | Both generations match all ten current hashes | `20261021-hud-installed.txt` |

Manifest/package/lockfile/entry-point versions are **0.1.0-dev.5**; the download tag matches. The dev.5 ZIP SHA-256 is `0b3beb0645e55ff7100bb37ef96c6d27273c3bd0e8489c6da446c0ff8e892b46`. Exact dev.4 ZIP/inventory were retained before rebuilding; dev.3 remains retained too. Original license/styles and CSS diagnostic hook are intact. No references, system/Core code, development docs, archives, runtime data or purchased content enter the release. Hosted CI was not run; compatibility remains unverified with unchanged dependency bounds.

### Installed dev.5 client evidence

The authorized isolated Foundry 13.351/Node 22.23.2 and 14.368/Node 24.15.0 copies ran one server at a time, using concurrent GM/owner/non-owner Edge 155.0.4283.62 contexts. Dependencies remain C&C 2.0.5, Core 2.1.2 and socketlib v1.1.3. Each default/prefix report has **44/44 scenario assertions**: 42 functional cases plus two comparisons that reproduce known upstream limitations. Reports are `RuntimeTests/<generation>/evidence/acceptance-dev5-default44.json` and `acceptance-dev5-prefix44.json`; logs are `RuntimeTests/evidence/20261021-hud-<generation>-<route>44.txt`.

The added `right-click sheet promises suppress duplicates, catch rejection and recover` case temporarily replaces only the fixture Item's public sheet-render method with a held promise, verifies two real right-clicks issue one request, rejects it and observes Reforged's caught diagnostic. It restores the original property descriptor before a successful native-sheet retry and verifies no new chat. This explicit fault model passes on all four runs; a focused v14 report is also retained as `acceptance-dev5-sheet-targeted.json`. Ordinary native right-click coverage still passes.

Each default run records **12 expected caught negative-case console entries**; each prefix run records those 12 plus **14 resource-404 console entries**. Current resource counts are derived from actual console events, not an absent `failedResources` report property. Earlier direct-system/prefix probes identify the two decoration paths. All recorded current JavaScript import responses succeed. Both v13 reports have no unhandled page errors; **v14 default has one and v14 prefix has two**, all with actual installed Core `GroupResizer.resizeGroup`/`customWidth` stacks. These events occur temporally during finesse and/or malformed-spell scenarios. Preserve historical dev.4 failures too; passing assertions do not close browser/resource acceptance.

All four issues in [UPSTREAM-ERRORS.md](UPSTREAM-ERRORS.md) remain unresolved. In particular, passing weapon-revocation and Core-menu comparisons are attribution evidence, not satisfaction of those invariants. The maintainer's separate system work must identify corrected builds; Core fixes require their own identified build. No system/Core source or installed dependency was patched, and no message was sent to another thread.

After testing, host inspection confirms no Foundry test process or port 31351/31468 listener, with both temporary prefixes restored to `null`: `RuntimeTests/evidence/20261021-hud-stopped-state.json`. Root remains the sole worktree on `main`, HEAD `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6`, without tracking/staged changes. Existing modifications/untracked work are preserved. No commit, repository creation, push, tag, release, marketplace submission, archive deletion or live deployment occurred. Final document/package record QA is recorded below.

Final record QA passes for **13 documents, 117 local Markdown targets and 30 source/installed file hashes**, current and retained dev.4/dev.3 ZIPs, the archived monolith, original license/styles, version/download/compatibility metadata, policy/package boundaries, harness syntax and Git whitespace. The four current runtime reports are checked for their exact assertion/console/page-error counts and installed Core stacks; unknown unhandled errors would fail this audit. This QA explicitly preserves failed upstream evidence and leaves runtime acceptance open. Runner: `RuntimeTests/evidence/hud-dev5-final-qa-20261021.mjs`; outputs: `20261021-hud-final-qa.json` and `.txt`. No source behavior changed after the recorded active/conformance runs.

## 2026-10-21 — Published C&C 2.0.6 baseline / Reforged dev.6

The maintainer requested continuation on released C&C **2.0.6**. [CNC-2.0.6-ACCEPTANCE.md](CNC-2.0.6-ACCEPTANCE.md) is the current source/runtime assessment; earlier dev.4/dev.5 and 2.0.5 statuses above are historical. Core remains pinned to published 2.1.2. No installed dependency source was patched, and no separate-thread message was sent.

### Acquisition, preservation and source review

Official GitLab release/package responses identify annotated tag `v2.0.6` (tag object `10e19a85c5e221bb15a175068e7177dbc01dbdc9`) at commit `2f41879974cb483f2119da6d66439f5350dc5748`. The published 166-file ZIP SHA-256 is `9139f8c487d868ae3ec54737b9fc2a929bc017725905d10a0b3ed1edfcd2a813`; the raw published manifest is separately preserved/hashed in tracked provenance. The clean 2.0.5 checkout moved to `Archive/References/castles-and-crusades-2.0.5`, retaining its old commit/hash record. All five reference checkouts verify clean. The clone's annotated-tag warning resolves to the exact API commit and does not indicate a different source revision.

The new native weapon authorization helper re-resolves the Actor/embedded Item and checks ownership, identity and legal mode. The sheet rechecks after prompting and before posting, with optional `authorizePost` callbacks passed through targeted attack/automatic-damage helpers and checked by damage-card creation. Public `requestWeaponRoll(item, options)` remains the adapter boundary. Relative stylesheet logo/watermark/parchment URLs replace root-absolute paths. Mode/model/SIEGE/visibility helper contracts remain compatible; no active HUD workflow change was necessary.

The bounded installer preserves prior 2.0.5 installed packages and synthetic worlds in each runtime's `backups/`, then extracts the exact published package with 166-entry/path/reparse checks. Both isolated worlds migrate successfully to 2.0.6. All **332 installed system files** are inventoried; text, including SVG, matches pinned source after CRLF normalization, binary assets match bytes. Released `system.json` expands its source download placeholder; all other parsed fields match. Evidence: `RuntimeTests/evidence/20261021-cnc206-runtime-files.json` and each generation's `evidence/cnc206-installed-inventory.json`. Do not describe Windows checkout/release files as uniformly byte-identical.

### Test-first metadata and package validation

The updated baseline test first failed `2.0.5 !== 2.0.6` (`20261021-cnc206-baseline-red.txt`). The manifest now selects **2.0.6–2.0.6**, excluding the prior known authorization defect. Reforged manifest/package/lockfile/JSDoc/download tag advance together to **0.1.0-dev.6**. Active dispatch/adapter behavior and approved product defaults are unchanged. No active code became unreachable; historical safety copies and the CSS diagnostic hook remain intact.

Checks pass on Node **24.15.0** and **22.23.2**: **55 active tests**, **13 actual Core/system conformance tests**, 20 JavaScript syntax/package checks and ten allowlisted runtime files. Eight legacy defect reproductions still pass against the current helper baseline; they remain separate from repaired-module evidence. `npm run verify:references` verifies five clean checkouts and both published manifest snapshots. Build/Windows ZIP checks and both ten-file installed HUD hash comparisons pass. Logs under `RuntimeTests/evidence/` are `20261021-cnc206-{check-green,conformance,node22-check,node22-conformance,legacy,references,build,package,install-system,install-hud}.txt`.

Dev.6 HUD ZIP SHA-256: `e6de37b08da580f196117b7f2e20e82f3afb19bf2c0eb9d1c1991eae124b90d6`. Exact dev.5 ZIP/inventory were retained before rebuilding, alongside dev.4/dev.3. The release still contains no system/Core code, development docs, reference/archive/runtime data, purchased content or activation material. Original license/styles remain unchanged. Hosted CI was not run. No commit, repository creation, publication, release, archive deletion or live deployment occurred; verified compatibility remains absent.

### Real-client acceptance and final records

The current harness asserts the connected system is 2.0.6. Its existing 44 scenarios now comprise **43 functional cases and one Core lifecycle comparison**. Native revocation is a strict success assertion on HUD/direct and targeted/untargeted paths, with automatic damage enabled; denied skip-dialog requests also create no chat or HP mutation. The Item-sheet case checks computed watermark/parchment URLs and HTTP 200 through the actual configured prefix. Retained-owner rules, native cards, visibility, sockets and normal/cancelled workflows remain covered.

An initial focused v14 run failed harness setup/assertions (no explicit single-token selection in a filtered case, and the wrong HP field path). The failed report is preserved as `cnc206-focused-attempt1.json`; the corrected focused run passes three checks in `acceptance-dev6-cnc206-targeted.json`. These are harness failures, not product failures. Current named full reports and exact diagnostics are in the acceptance document. A green scenario/record audit does not waive the two remaining Core failures or grant verified compatibility.

Final installed result: **44/44 scenario assertions on default/prefixed routes for both generations**. Each run contains 43 functional cases and one Core lifecycle comparison, 12 expected caught negative-case console entries, and zero resource 404s. Native HUD/direct dialog and skip-dialog denial creates no chat/HP change with/without targets and automatic damage enabled; computed watermark/parchment URLs return HTTP 200 through each configured prefix. CNC-01/CNC-02 are closed for this exact 2.0.6 baseline. Core's menu defect still reproduces on all four runs; resize errors with installed Core stacks remain on v14 (three default, two prefix), with none on v13. TAH-01/TAH-02 and full P6/P7 sign-off remain open. No unhandled Core error is treated as a passing runtime gate.

Final document/package QA passes: **15 documents, 128 local Markdown targets, 30 source/installed HUD file hashes and 332 installed system file hashes**, current and retained ZIPs, archive/license/style/version/compatibility/policy boundaries, harness syntax and Git whitespace. Runtime report checks require actual C&C 2.0.6, all strict native-denial/resource assertions and no unknown console/page errors; the known Core failures are explicitly retained. Evidence: `RuntimeTests/evidence/20261021-cnc206-final-qa.json` and `.txt`; runner: `cnc206-final-qa-20261021.mjs`. Host inspection confirms no test Foundry process/listener and null prefixes in `20261021-cnc206-stopped-state.json`. All development work remains uncommitted; no hosted CI, external review, publication or live deployment is claimed.

## 2026-10-21 — Core published-release check; no update candidate

The maintainer requested checking whether a newer Core release fixes TAH-01/TAH-02, then updating the testing baseline and rerunning acceptance if one is available. At **2026-10-21 18:44:31 UTC**, the official GitHub latest-release endpoint returns **2.1.2**, published `2026-09-25T21:32:42Z`, stable/non-draft. The 30-entry public release feed contains no later-published candidate or newer prerelease. The [official release page](https://github.com/Larkinabout/fvtt-token-action-hud-core/releases/tag/2.1.2) marks 2.1.2 Latest, and the [Foundry package listing](https://foundryvtt.com/packages/token-action-hud-core) lists it as the newest available version. These are timestamped observations, not a claim about future releases, drafts or unreleased branches.

Downloaded the current `releases/latest/download/module.json` into ignored evidence only. Its version remains 2.1.2, its raw SHA-256 is `0fdb5398063a0fa48dbe561523a2f3cd2c47b7737ae95056d1b424a6be3bdbea`, and its parsed contents match the pinned release snapshot and both installed manifests. The retained Core ZIP SHA-256 `f56b81717ce302f3e4c6122979af620ddd128dea161c208b1552e5a40b696879` matches GitHub's current asset digest. No same-version package replacement was found.

Evidence under `RuntimeTests/evidence/`: `20261021-core-release-check.json` (public release feed), `20261021-core-release-latest.module.json`, and `20261021-core-release-check-summary.json` (endpoint, timestamp, version, URLs, digests and no-update decision). No baseline/source/version/package change or Foundry acceptance rerun was made because the tested dependency is unchanged. The existing dev.6/C&C 2.0.6 four-route suites already reproduce the two Core defects; they remain open. No new active code became unreachable. No build, hosted CI, external review, commit, publication or live deployment is claimed.

All five pinned references verify clean (`20261021-core-check-references.txt`). Host inspection confirms both isolated servers remain stopped and test ports 31351/31468 have no listeners. Documentation/unchanged-package QA is recorded separately below; it checks existing runtime evidence without labeling it a new acceptance run.

Record QA passes: 15 documents/128 local targets, 30 source/installed HUD hashes, 332 installed system hashes, current/retained archives, metadata/policy/license/style boundaries, harness syntax and Git whitespace. Evidence: `RuntimeTests/evidence/20261021-core-release-check-qa.json` and `.txt`; runner: `core-release-check-qa-20261021.mjs`. Earlier acceptance and QA snapshots were preserved, not overwritten. No source tests or runtime suites were rerun for this documentation/release-metadata-only check.

## 2026-10-21 — Authorized beta preparation: 0.1.1-beta.1

The maintainer requested a beta documenting known Core 2.1.2 issues, reload guidance and exact tested versions. [BETA-RELEASE.md](BETA-RELEASE.md) is the current preparation/asset/test record; [RELEASE-NOTES.md](../RELEASE-NOTES.md) is user-facing and included in the ZIP. This is explicit authorization to prepare a beta with disclosed Core limitations. Stable P6/P7 acceptance, verified compatibility, repository creation and publication remain separate; neither Core defect is marked fixed.

### Version, content and test-first contracts

The installed Foundry helpers compare dotted segments, not semantic-version prerelease stages. Actual local v13/v14 helper tests establish beta.1 > dev.6, beta.2 > beta.1 and stable 0.1.2 > beta.1, while same-base stable 0.1.1 does not compare newer. The chosen **0.1.1-beta.1** therefore avoids treating the new beta as a downgrade. Both live-client suites also assert beta-after-dev and stable-after-beta. Evidence: `RuntimeTests/evidence/20261021-beta-version-order.json` and first-case report evidence. The planned later stable version must compare newer in both Foundry generations.

Before metadata/packaging changes, the beta version and required-note packaging contracts fail (`20261021-beta-contract-red.txt`). The manifest/package/lockfile/JSDoc now share the beta version; manifest/download URLs name the explicit beta tag rather than GitHub's stable-only `releases/latest` route. The description identifies the beta/Core limitations. These are future publication URLs, not a claim that a remote release exists or an automatically advancing beta channel.

The allowlist/validator now require root `RELEASE-NOTES.md`, making **11 packaged files**. Tests reject omitting it and require version/build/dependency facts, TAH-01/TAH-02 and reload guidance. Notes distinguish the proven menu reload workaround from temporary layout recovery guidance, which does not fix/prevent the resize race. They include the exact Foundry/Node/C&C/Core/socketlib/browser/role/route basis, workflow defaults, installation and safe issue-reporting details. No startup dialog, runtime rule/dispatch change or private dependency patch was introduced.

Source/package checks pass: **56 active tests and 13 actual Core/system conformance tests on Node 24.15.0 and 22.23.2**, eight separate legacy reproductions, five clean references, 20 JavaScript syntax checks, 11-entry ZIP allowlist/decompressed hashes and 11 installed hashes per generation. Logs under `RuntimeTests/evidence/` are `20261021-beta-{check-green,conformance,node22-check,node22-conformance,legacy,references,build,package,installed}.txt`. No hosted CI or external review was run.

### Artifact and preservation

Beta ZIP SHA-256: `96a58ef0ef6eb0b711727a4768aa4ac17acd9dd4c1b79a524c755a7e8cfbd8a5`. Prepared assets under `dist/beta/0.1.1-beta.1/` are the ZIP, matching `module.json`, `RELEASE-NOTES.md`, `package-inventory.json` and `SHA256SUMS.txt`. Their bytes match the tested/source artifacts; assets are staged for review and no upload was performed. Exact dev.6 ZIP/inventory were retained before rebuilding; prior artifacts/reports remain unchanged.

The five adapter/factory/constant files, languages, styles and original license retain their dev.6 hashes. The entry point matches its old hash after normalizing only the version JSDoc; `module.json` changes beta metadata. Original CSS diagnostics, source references and archived monolith/orphans remain intact. No new active code became unreachable. System/Core/game content, tests, development docs, runtime/activation material and archives remain excluded; the packaged Markdown is deliberately user-facing release documentation.

### Exact installed beta checks

The authorized isolated application/data roots remain Foundry 13.351/Node 22.23.2 and 14.368/Node 24.15.0, with C&C 2.0.6, Core 2.1.2 and socketlib v1.1.3. A single server runs at a time, using separate GM/owner/non-owner Edge contexts. Beta reports have their own version and named snapshots; dev.6 results are not relabeled. The 44 scenarios retain 43 functional cases plus one known Core lifecycle comparison, with actual beta version-order checks and HTTP 200/content checks for packaged release notes added to startup evidence. Strict native authorization, prefixed decoration, visibility/card/socket and error-recovery checks remain.

Final beta result: **44/44 scenario assertions on default/prefixed routes for both generations**, each with 43 functional cases plus one known Core lifecycle comparison. All four starts verify served notes and actual version ordering. Every run has 12 expected caught negative-case console entries and zero resource 404s. V14 records two default/two prefix unhandled resize errors with installed Core stacks; v13 records none. Core's menu defect still reproduces in all four runs. These are disclosed beta exceptions, not successful stable browser/lifecycle acceptance.

Both servers/listeners are stopped, with temporary prefixes restored to `null` (`RuntimeTests/evidence/20261021-beta-stopped-state.json`). Beta snapshots are `RuntimeTests/<generation>/evidence/acceptance-beta1-default44.json` and `acceptance-beta1-prefix44.json`; logs are `20261021-beta-<generation>-<route>44.txt` in the evidence folder. Final QA passes for **17 documents / 144 local targets**, **33 source/installed module hashes**, **332 installed system hashes**, staged asset/checksum equality, current/retained ZIPs, metadata/license/style/policy boundaries, version normalization, harness syntax and Git whitespace. Runner: `RuntimeTests/evidence/beta-final-qa-20261021.mjs`; outputs: `20261021-beta-final-qa.json` and `.txt`. The current audit preserves historical reports rather than overwriting them.

Passing beta preparation does not imply clean stable acceptance, a Core fix, a GitHub release or live deployment. All work remains uncommitted on existing `main`; no repository creation, commit/tag, publication or marketplace submission occurred. The exact reviewed files are ready for a separately authorized publication action.

## 2026-10-21 — Authorized public repository and beta publication

The maintainer subsequently authorized public repository creation, source commit/push and publishing `v0.1.1-beta.1` with prepared assets/notes. Public repository `DT357/token-action-hud-cnc-reforged` retains the original upstream history. Source commit and annotated beta tag resolve to **bfde1cca87899bf785068209facb3e3a48e55898**. The GitHub prerelease was published at **19:30:42 UTC**, with five unchanged prepared assets, exact prepared notes and no stable/latest promotion. Follow-up publication documentation stays on `main` without retagging.

Local preflight passes **56 active tests, 20 JavaScript syntax checks and five clean references**. The [tagged-source hosted CI](https://github.com/DT357/token-action-hud-cnc-reforged/actions/runs/39661822191) passes Ubuntu/Node 22 checks/build. Public unauthenticated HTTP 200 downloads of all five assets match both local SHA-256 and GitHub digests. All 11 decompressed ZIP contents match inventory. ZIP SHA-256 remains **96a58ef0ef6eb0b711727a4768aa4ac17acd9dd4c1b79a524c755a7e8cfbd8a5**; no rebuild occurred.

The downloaded public ZIP was installed in the authorized isolated Foundry **14.368 / Node 24.15.0** root, with all 11 installed hashes verified. Four focused scenarios pass under Edge **155.0.4283.62**, C&C **2.0.6**, Core **2.1.2**, socketlib **v1.1.3**, default route/port **31468**, simultaneous GM/owner/non-owner roles: startup/registration/version/notes, weapon modes/layout, native Item-sheet/resource rendering, and public native weapon authorization revocation through HUD/direct targeted/untargeted and skip-dialog requests. This focused run records zero console/page errors and no failed resources. Report: `RuntimeTests/v14/evidence/acceptance-published-beta1-smoke.json`; log: `RuntimeTests/evidence/20261021-published-v14-smoke.txt`.

Both servers/ports are stopped and route prefixes are `null` (`20261021-publication-stopped-state.json`). Detailed asset hashes, public links and local evidence names are in [PUBLICATION.md](PUBLICATION.md). Historical full beta suites remain the exact-byte Foundry 13.351/14.368 default/prefix basis, including the known Core lifecycle/resize failures. Publication does not close stable P6/P7 or claim verified compatibility. Gameplay source, packaged notes, dependency/reference bytes, original license/styles and archived safety copies are unchanged. No new code became unreachable; no external review, marketplace submission or live deployment is claimed.
