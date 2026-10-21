# Runtime coverage checkpoint — 2026-10-21

## Current beta: 0.1.1-beta.1

The maintainer authorized preparation of a beta with disclosed Core 2.1.2 issues and reload guidance. [BETA-RELEASE.md](BETA-RELEASE.md) records separate tests of the exact 11-file beta ZIP on the same C&C 2.0.6 / Foundry 13.351 and 14.368 basis, including packaged notes and actual version-order assertions. Stable P6/P7 remains open. Dev.6 and earlier sections below retain their original versions, counts and failure evidence; they are not relabeled as beta tests.

| Build / route | Scenario assertions | Caught negative-case console entries | Resource 404s | Unhandled Core resize errors |
| --- | --- | --- | --- | --- |
| v13 default | 44 / 44 | 12 | 0 | 0 |
| v13 prefix | 44 / 44 | 12 | 0 | 0 |
| v14 default | 44 / 44 | 12 | 0 | 2 |
| v14 prefix | 44 / 44 | 12 | 0 | 2 |

Each beta startup checks actual version ordering and served notes. All current Core page errors retain their installed stacks; no beta exception is treated as a Core fix. See the linked beta record for snapshots and stopped state.

## Historical dev.6 baseline / C&C 2.0.6

The maintainer requested the published 2.0.6 system as the new test basis. Reforged **0.1.0-dev.6** now selects that exact reviewed version, with unchanged Core **2.1.2** and socketlib **v1.1.3**. [CNC-2.0.6-ACCEPTANCE.md](CNC-2.0.6-ACCEPTANCE.md) is the current record for exact package/source hashes, changed native authorization contracts, each build/route run, rendered background HTTP checks and remaining gates. The new 44-case suite contains **43 functional cases and one Core lifecycle comparison**. The former weapon-authorization limitation now requires successful denial with no chat/HP changes.

The prior 2.0.5 source, installed packages/worlds and dev.5 artifact/evidence were preserved. The sections below are the **historical dev.5 / C&C 2.0.5 checkpoint**, retained for comparison. Their four-open-issue status, 42+2 case split and 404/error counts do not describe the new baseline. Core's two defects remain open; no verified compatibility, local dependency patch or external review is claimed.

| Build / route | Scenario assertions | Caught negative-case console entries | Resource 404s | Unhandled Core resize errors |
| --- | --- | --- | --- | --- |
| v13 default | 44 / 44 | 12 | 0 | 0 |
| v13 prefix | 44 / 44 | 12 | 0 | 0 |
| v14 default | 44 / 44 | 12 | 0 | 3 |
| v14 prefix | 44 / 44 | 12 | 0 | 2 |

CNC-01/CNC-02 pass their explicit 2.0.6 regressions on both builds/routes. Core TAH-01/TAH-02 remain open. Current named reports, full error attribution and closure limits are in the linked acceptance assessment. Both servers/listeners are stopped and prefixes restored to `null`.

## Historical dev.5 checkpoint — superseded for the current baseline

Reforged **0.1.0-dev.5** targets C&C **2.0.5**, published Core **2.1.2**, and socketlib **v1.1.3**, in separate synthetic worlds on Foundry **13.351 / Node 22.23.2** and **14.368 / Node 24.15.0**, using Edge **155.0.4283.62**. No live world or purchased content was used. The [HUD-owned readiness assessment](HUD-READINESS.md) is complete; P6 dependency failures and final P7 sign-off remain open. Passing attribution comparisons do not establish verified compatibility. On October 21 the maintainer removed mandatory Claude/tool-based review and requested [an upstream-error handoff](UPSTREAM-ERRORS.md) for separate system work.

The maintainer explicitly authorized isolated v13 testing on October 20. The existing isolated v14 activation was copied into the prepared v13 Config and compared without displaying contents or hashes. No new EULA was accepted. Only one server ran at a time. Both servers are now stopped, and both temporary `routePrefix` settings have been restored to `null`.

## Recorded runs

| Run | v13 | v14 | Evidence under each `RuntimeTests/<generation>/evidence/` |
| --- | --- | --- | --- |
| Historical dev.3 default route | 30 pass / 0 fail | 30 pass / 0 fail | `acceptance-20261020-full30.json` |
| Historical dev.3 `cnc-acceptance` prefix | 32 pass / 0 fail | 32 pass / 0 fail | `acceptance-20261020-prefix32.json` |
| Historical dev.4 default route | 43 pass / 0 fail | 43 pass / 0 fail | `acceptance-dev4-default43.json` |
| Historical dev.4 `cnc-acceptance` prefix | 43 pass / 0 fail | 43 pass / 0 fail | `acceptance-dev4-prefix43.json` |
| Current dev.5 default route | 44 pass / 0 fail | 44 pass / 0 fail | `acceptance-dev5-default44.json` |
| Current dev.5 `cnc-acceptance` prefix | 44 pass / 0 fail | 44 pass / 0 fail | `acceptance-dev5-prefix44.json` |

The current **44-case suite contains 42 functional cases and two limitation comparisons**, for public-dialog ownership revocation and Core close/reopen customization. Historical dev.4 suites contain 41 functional cases plus those two comparisons; historical 32-case suites contain 31 functional cases plus the ownership comparison. Critical/finesse/legacy cases each contain multiple deterministic HUD/direct-request comparisons. A passing attribution comparison is not satisfaction of the affected invariant.

Prefix runs verify actual browser responses for the adapter and all seven installed system import files. System dialogs/cards and the player-to-GM socket workflow also execute under the prefix. Current dev.5 diagnostics are:

| Build / route | Caught negative-case console entries | Resource-404 console entries | Unhandled page errors |
| --- | --- | --- | --- |
| v13 default | 12 | 0 | 0 |
| v13 prefix | 12 | 14 | 0 |
| v14 default | 12 | 0 | 1, installed Core `GroupResizer` stack |
| v14 prefix | 12 | 14 | 2, installed Core `GroupResizer` stacks |

The resource counts above are counted from actual console entries, not an absent `failedResources` array. The earlier direct-system/prefix probes below identify the two failed decoration paths. All current JavaScript responses recorded in `runtimeFiles` succeed. The added caught entry is the deliberate asynchronous sheet-render rejection; its native retry passes. Neither prefix 404s nor Core page errors satisfy the console gate. Historical dev.4 prefix runs have 14 decoration 404s plus 11 caught negative-case errors; v14 default has three unhandled resize errors, and the other three dev.4 runs have none. Historical dev.3 runs contain five expected negative-case errors. Preserve all failed evidence.

The new dev.5 case, `right-click sheet promises suppress duplicates, catch rejection and recover`, temporarily wraps the public Item-sheet render method with a held promise. Two actual right-clicks make one render request; rejection is caught; the original property descriptor is restored before a successful native sheet retry. No chat message is added. This is an explicit fault model, not a claim that every system sheet naturally rejects. It passes on all four current runs, alongside normal native right-click coverage.

The main reports remain `acceptance.json`; filtered runs write `acceptance-filtered.json`. Use the named snapshots above when comparing evidence, because a later diagnostic can replace a main/filtered report. Logs, setup probes, failed attempts, and the harness are local ignored inputs, not release files.

## Mapping to the P6 matrix

| Family | Observed in both generations | Work still required before full acceptance |
| --- | --- | --- |
| Startup/layout | Three roles, real Core registration/default groups/extender, cold start/reload, prefixed imports, saved edit/reload/reset | Core loses its customization menu after full HUD close/reopen; reload only restores the client, it does not fix lifecycle behavior |
| Selection/context | Single/multiple/actor-only, world versus synthetic level-data dispatch, pending and pre-click deletion/deselection, stale weapon mode refresh, registered alternate-sheet fallback | Third-party sheets/plugins beyond the deliberate probes are outside this tested baseline |
| Weapons | Explicit and all-false legacy modes, STR/DEX finesse, untargeted/one/multiple targets, changed/deleted targets, auto/manual damage, all critical modes/disabled, natural 1/20 settings, deterministic direct parity | Public dialog ownership gap remains; release assessment required |
| System cards | Attack/SIEGE/targeted spell cards, owner request authored by active GM socket, GM-only HP controls, repeated damage once, deleted-target plain roll | Prefix decorations still 404; system-owned controls and authority are preserved |
| Visibility | Public/self/GM/blind content across actual clients, feature blind default with Ctrl, public description-only Item | Review scope against exact cases; this does not claim every third-party request implementation |
| SIEGE/spells | Prime and secondary configured bases, challenge/negative modifiers, Actor-data damage, manual preparation, cancel/close, changed/deleted targets, formula and asynchronous rejection recovery | System helper seams remain version-pinned; no fabricated casting/resource workflow |
| Monsters/units | Normal and zero stats, chat-only HD/HP/XP invariants, zero-HD saves, blank attacks/nonnumeric morale, main/formation/morale/damage paths | Actual model rejects negative/fractional HD; those defensive legacy inputs are source tests, not illegal runtime document injections |
| Initiative | Linked-token isolation, owner rolls, rerolls, mixed existing/missing combatants, no encounter in new scene, inactive encounter refusal, actor-only exclusion | No implicit Combat/Combatant creation; explicit Core utility remains the creation path |
| Permissions/errors | Non-owner denial, bridge revocation/deletion, stale modes, native malformed Item error, rejected request and sheet-render recovery, pending sheet duplicates, missing-capability fallback | Weapon revocation remains unsatisfied; capability omission and render rejection use explicit controlled models |
| Refresh/package | Item edits/deletion and Combat changes through Core, saved layout/reset, installed dev.5 ten-file hashes, source/runtime inventory | Core close/reopen failure, current v14 resize errors and compatibility assessment remain open |

This table maps the finite named [P6 requirements](IMPLEMENTATION-PLAN.md#p6--validate-the-packaged-module-in-real-foundry), rather than requiring an unbounded Cartesian product of settings. Consult exact named dev.5 runs for current-artifact coverage. The remaining gates are concrete dependency failures and [final validation/release assessment](IMPLEMENTATION-PLAN.md#p7--validation-handoff-and-release-readiness); an external reviewer or CLI is not required.

## Confirmed dependency concerns

1. **Weapon dialog ownership:** both generations still post a weapon roll after ownership is revoked inside the public system dialog. Direct `actor.sheet.requestWeaponRoll` reproduces the HUD result. Reforged-owned bridges reject revocation. See each named report's comparison/material concern and `public-revocation-comparison.json`. A system API improvement or explicit independent release assessment remains necessary; do not copy rule engines or call private sheet methods to mask it.
2. **Prefix decoration URLs:** C&C's stylesheet uses root-absolute `/systems/castles-and-crusades/assets/tlg_watermark.webp` and `/ui/parchment.jpg`, omitting the configured prefix. The source locations include `styles/castles_crusades.css:283–284`, `2035`, and `2219–2220`. A direct `item.sheet.render(true)` reproduces both 404s without a HUD action. Evidence: `RuntimeTests/v14/evidence/prefix-resource-hud-20261020.json`, `prefix-resource-direct-system-20261020.json`, and `RuntimeTests/evidence/v14-20261020-direct-sheet-resources.txt`. Functional cards still render, but the missing decorations and console errors remain unresolved. No system/reference CSS was patched.
3. **Core close/reopen customization:** normal deselect/wait/reselect fully removes and recreates the HUD root. Core's `_rootListenersAttached` remains true, so its `_onRender` guard skips listeners on that new root (`module/applications/token-action-hud.mjs:203–205`). The initially working Edit menu then disappears despite unlocked/customization-enabled state. Reload restores the menu. All four named dev.4 suites record it separately from saved customization; the isolated v14 reproduction is `acceptance-dev4-core-lifecycle-prefix.json`. No pinned Core edit or private-listener workaround was made; lifecycle acceptance remains unsatisfied.

4. **Core resize during refresh:** `acceptance-dev4-default43.json` for v14 contains three owner-client `Cannot read properties of null (reading 'customWidth')` page errors, labeled temporally as finesse/direct-request and malformed-spell cases. The focused cases alone did not reproduce them. A concurrent GM Actor-update/owner-hover probe then reproduced the same error with a stack in the installed Core bundle's `GroupResizer.resizeGroup` (`:1:56979`, `:1:53339`); see `RuntimeTests/v14/evidence/acceptance-dev4-resize-parallel-probe.json`. Pinned source `module/handlers/group-resizer.mjs:296` dereferences nullable `getGroupSettings()`. The original report lacks stacks; the new probe supplies actual runtime attribution for the matching failure. It uses ordinary UI/public document updates, restores Actor level, and changes no dependency code. The driver now retains stacks. Refresh/browser-error acceptance remains unsatisfied; no v13 resize reproduction is claimed.

Current-artifact update — October 21: dev.5 reproduces the same installed Core stack once on v14 default and twice on v14 prefix, temporally during finesse and/or malformed-spell cases. Both dev.5 v13 reports have no unhandled page errors; that observation does not close the v14 defect. Both ownership/menu comparisons still reproduce their respective limitations on all four runs, and both prefixed runs retain the 14 resource-404 console entries. No dependency was changed.

## Release impact and next action — 2026-10-20

This is the implementation author's assessment, not acceptance of the failures. All four issues remain open against the full P6 scope. The maintainer removed the external/Claude review gate on October 21; this does not waive runtime failures.

| Failure | Impact on the planned release | Evidence needed to close the gate |
| --- | --- | --- |
| C&C weapon-dialog ownership | A previously authorized click can still post after ownership is revoked during the dialog. This contradicts the authorization invariant, even though the direct system request behaves identically. | Denied/cancelled native requests create no chat after confirmation; retained-owner requests still preserve modifiers, roll mode, modes, targets, cards and one system request. Any proposed exception needs an explicit maintainer decision. |
| C&C prefix decorations | Root-absolute stylesheet URLs omit the configured route prefix. Default-route success does not satisfy planned prefix-resource acceptance. | Direct sheet and HUD paths load the existing watermark/parchment through the prefix without 404s; source/content boundaries and normal styling remain intact. |
| Core close/reopen menu | Ordinary full HUD close/reopen removes editing access until reload. A successful post-reload saved-layout test does not satisfy lifecycle behavior. | Reopened roots have one working context menu; repeated renders introduce no duplicate listener/menu behavior; saved edit/reload/reset still passes on both builds. |
| Core concurrent resize | Actual owner-client page errors occur while the GM updates an Actor and the owner hovers groups. Passing roll assertions do not satisfy refresh/error acceptance. | The same concurrent-refresh probe and affected scenarios complete without unhandled resize errors or lost groups/actions; retain the original failed report and stack evidence. |

Read-only official release checks at `2026-10-21T04:54:55Z` still returned Core **2.1.2** and C&C **v2.0.5**. The [Core release](https://github.com/Larkinabout/fvtt-token-action-hud-core/releases/tag/2.1.2) and [C&C release](https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades/-/releases/v2.0.5) were inspected without refreshing any checkout. Metadata is retained in `RuntimeTests/evidence/upstream-releases-20261020.json`. No newer published candidate was identified; this is a timestamped observation, not a claim about future releases or unreleased branches.

The pinned weapon request has no ownership callback after its native prompt. It does accept preselected `situationalModifier`/`rollMode` with `skipDialog`, so a separate adapter prompt is technically possible. However, the system's formula-preview builder is private; replacing the complete native request dialog would change the approved workflow and preview. That alternative is not silently adopted. Core's exported API does not expose its HUD class or resizer; resetting private listener flags or intercepting global chat creation would also change the integration contract.

Maintainer decision — 2026-10-21: document these errors for the separate C&C system update thread and remove the mandatory Claude review requirement. [UPSTREAM-ERRORS.md](UPSTREAM-ERRORS.md) distinguishes the two C&C failures from two separate HUD Core failures. No local dependency changes or messages to the other thread were requested. Required runtime/release-assessment gates remain open until corrected dependencies are identified and retested; no compatibility waiver, dependency patch, review claim or publication is implied.

## Repeatability and provenance

- The approved `RuntimeTests/evidence/v14-acceptance.mjs` now accepts `CNC_FOUNDRY_GENERATION=v13|v14` (default v14), `CNC_ROUTE_PREFIX` (empty or a simple slug), and optional regex `CNC_CASE_FILTER`. World/port/evidence paths are bounded to the two prepared generations. Its historical filename does not mean v13 results use a v14 world.
- For a prefix run, configure the **isolated** `Config/options.json` `routePrefix` before startup and restore it afterward. The v13 `--routePrefix` attempt was ignored; the harness did not count the resulting setup failure as acceptance. Confirm startup options/listener before launching clients.
- Use the public Core module API for extenders; the published release is bundled and does not serve reference-source module paths. The deliberate alternate sheet is registered through Foundry's public sheet registry, then removed with its ephemeral Actor/Token. No private system roll method is used.
- Target toggles use Shift and avoid Foundry's 250ms double-click interval. Targets behind dialogs/transient chat cards are invalid test preconditions. v13 also collapses an already-active chat tab when clicked; the driver now establishes sidebar state instead of blindly toggling it. Stable system dialog action selectors work across both generations. Failed reports/screenshots remain preserved.
- The v13 bootstrap is `RuntimeTests/evidence/v13-bootstrap-20261020.mjs`; its fixture record is `RuntimeTests/v13/evidence/fixture-setup.json`. Setup used public synthetic document APIs and the guarded fixture macro. The telemetry welcome prompt was dismissed without selecting a preference.
- Current dev.5 ZIP SHA-256: `0b3beb0645e55ff7100bb37ef96c6d27273c3bd0e8489c6da446c0ff8e892b46`; all ten installed files matched in both roots before testing. A test-first fix now awaits public Item-sheet promises. Exact dev.4 and dev.3 ZIPs/inventories remain in `RuntimeTests/artifacts/` with their original hashes.
- `RuntimeTests/evidence/20261020-runtime-inventory.json` records installed C&C/Core/socketlib software hashes. C&C data-model, helper, and stylesheet text matches the pinned source after CRLF normalization; raw checkout/release hashes differ. The released `system.json` expands its source `download` placeholder; all other parsed fields match. Preserve those distinctions instead of reporting byte identity.
- Fresh dev.5 checks: 55 active and 13 conformance tests pass on Node 22.23.2 and 24.15.0; eight legacy reproductions and four clean pinned references also pass. See `RuntimeTests/evidence/20261021-hud-sheet-*.txt`, `20261021-hud-{legacy,references,build,package,installed}.txt` and `20261021-hud-<generation>-<route>44.txt`. Hosted CI and independent review were not run.
- Final host inspection records no test Foundry process or listener and both prefixes restored to `null`: `RuntimeTests/evidence/20261021-hud-stopped-state.json`.
