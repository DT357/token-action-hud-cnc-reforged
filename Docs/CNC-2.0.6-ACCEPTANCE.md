# C&C 2.0.6 integration acceptance

Date: **2026-10-21**. The maintainer requested published C&C **2.0.6** as the new testing basis. Reforged **0.1.0-dev.6** remains a development package; verified compatibility is not claimed.

## Baseline and provenance

| Component | Exact tested input |
| --- | --- |
| C&C source | Tag `v2.0.6`, annotated tag object `10e19a85c5e221bb15a175068e7177dbc01dbdc9`, commit `2f41879974cb483f2119da6d66439f5350dc5748` |
| Published C&C ZIP | 166 files; SHA-256 `9139f8c487d868ae3ec54737b9fc2a929bc017725905d10a0b3ed1edfcd2a813` |
| Published manifest | SHA-256 `b18f133967229501d5e84b1377c8d4729702bc3ba726de43a1fab2c548586100`; minimum Foundry 13, verified 14 is the system's declaration |
| Reforged ZIP | Ten files; dev.6 SHA-256 `e6de37b08da580f196117b7f2e20e82f3afb19bf2c0eb9d1c1991eae124b90d6` |
| HUD Core | Unchanged published 2.1.2 / API family 2.1; source commit `ec6457e91ddd928cca2c658191339a9524ec4bc1` |
| Other runtime | socketlib v1.1.3; separate GM/owner/non-owner Edge contexts |
| Foundry applications | Existing authorized isolated 13.351 / Node 22.23.2 and 14.368 / Node 24.15.0 |

The [official release](https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades/-/releases/v2.0.6) and its published manifest/package were acquired from official GitLab release/package endpoints. Exact release metadata is in `RuntimeTests/evidence/20261021-cnc206-release.json`; the tracked [reference lock](../References/provenance/references.json) records source and release hashes. The annotated-tag warning during clone was resolved to the release API's exact commit, not ignored as a different source identity.

The original clean 2.0.5 checkout was preserved at `Archive/References/castles-and-crusades-2.0.5` with its old commit/file hashes retained in the lock. Existing installed 2.0.5 packages and synthetic worlds were backed up inside each isolated runtime before installing/migrating. Dev.5 ZIP/inventory and earlier runtime reports remain unchanged. No reference or installed dependency source was patched. The system repository's own candidate report describes Foundry 14.369 and a different pre-release archive hash; those are upstream evidence, not the application or published package used here.

## Source contract assessment

C&C changes the native weapon request's captured data from an Item object to Actor UUID/Item ID/Item UUID/mode. A new `resolveAuthorizedWeaponRoll` helper resolves the live embedded Item and owner permission. The sheet rechecks after the dialog and immediately before chat creation. Targeted attack/automatic-damage helpers accept optional `authorizePost` callbacks; the damage-card creator also checks its callback. The adapter's public `requestWeaponRoll(item, options)` call signature remains valid and delegates these checks to the system.

Stylesheet logo, watermark and parchment paths are now relative. Model fields, weapon-mode/legacy helpers, SIEGE/roll-mode helpers, manual preparation and the public Item request remain compatible with the reviewed adapter. Existing actual Core/system conformance tests pass. No HUD rule calculation, private API or copied authorization implementation was added.

Manifest bounds now select the reviewed **2.0.6–2.0.6** baseline, avoiding a dependency range that includes the known 2.0.5 weapon-authorization failure. Reforged manifest/package/lockfile/JSDoc/download tag advance together to dev.6. A failing scaffold regression (`2.0.5 !== 2.0.6`) preceded the metadata change. Active source behavior otherwise remains dev.5.

## Acceptance checks and evidence

The current harness requires the actual connected system version to equal 2.0.6. Its 44 scenarios comprise **43 functional cases and one Core lifecycle limitation comparison**. The former weapon limitation comparison now asserts no chat and unchanged target HP for both HUD/direct native requests, targeted/untargeted with automatic damage enabled, plus denied skip-dialog requests. Ordinary retained-owner modes, dialogs, critical settings, cards, damage, visibility and sockets remain in the full suite.

The native Item-sheet case reads computed background URLs, requires both watermark/parchment, checks the configured prefix and fetches the actual resolved URLs successfully. This verifies the rendered installed CSS and served files, not only source string changes. Core lifecycle and resize evidence remain distinct from C&C acceptance.

Initial focused attempt `RuntimeTests/v14/evidence/cnc206-focused-attempt1.json` failed two harness preconditions: omitted controlled-token setup in a filtered sheet case and an incorrect `system.attributes.hp` assertion path. The corrected harness selects the fixture explicitly and uses C&C's existing `system.hitPoints.value`. These failures are preserved as harness failures, not attributed to the package.

## Final installed-client results

| Build / route | Scenario assertions | Caught negative-case console entries | Resource 404s | Unhandled Core resize errors |
| --- | --- | --- | --- | --- |
| v13 default | 44 / 44 | 12 | 0 | 0 |
| v13 prefix | 44 / 44 | 12 | 0 | 0 |
| v14 default | 44 / 44 | 12 | 0 | 3 |
| v14 prefix | 44 / 44 | 12 | 0 | 2 |

Each run contains 43 functional cases plus one comparison that reproduces Core's customization-listener defect. All captured page errors have the installed Core `GroupResizer.resizeGroup` / `customWidth` stack; they remain failed browser evidence despite green scenario assertions. Browser version: **155.0.4283.62**. No unexpected resource or console error is accepted by final record QA.

Named snapshots under each `RuntimeTests/<generation>/evidence/` are `acceptance-dev6-cnc206-default44.json` and `acceptance-dev6-cnc206-prefix44.json`. Logs are `RuntimeTests/evidence/20261021-cnc206-<generation>-<route>44.txt`. A green source/record audit is not full runtime acceptance.

**CNC-01 is closed for this exact 2.0.6 baseline:** both native HUD/direct paths deny revoked dialog and skip-dialog requests, with/without targets and automatic damage enabled, producing no attack/damage chat or target HP change on both builds/routes. Retained-owner rules/cards/socket/visibility cases continue to pass. **CNC-02 is closed for this baseline:** both rendered background URLs return HTTP 200 through default/prefixed routes, with zero resource 404s. Historical failures are retained; closure is not extended to untested releases or every possible third-party sheet.

**TAH-01 and TAH-02 remain open in unchanged Core 2.1.2.** The menu still disappears after full HUD close/reopen; v14 still produces the recorded resize errors. Identify corrected Core source/release hashes before refreshing that separate baseline, rerun its lifecycle/concurrent-resize reproductions and the affected HUD regressions, then reassess P6/P7 and compatibility. The current work does not authorize a dependency source patch, private listener/resizer workaround, publication or live deployment.

Both isolated Foundry servers and ports are stopped; temporary prefixes are restored to `null`. Host evidence: `RuntimeTests/evidence/20261021-cnc206-stopped-state.json`. Final source checks pass on Node 22.23.2 and 24.15.0: 55 active / 13 actual conformance / eight legacy reproductions, with five clean references. Build/ZIP/installed hashes remain the assessed dev.6 artifact. No new active code became unreachable, and original license/styles/diagnostics and archived safety copies remain intact.

Final record QA passes for 15 documents/128 local Markdown targets, 30 source/installed HUD hashes and 332 installed system hashes, current/retained artifacts, metadata/policy boundaries, harness syntax, Git whitespace and stopped state. Runner: `RuntimeTests/evidence/cnc206-final-qa-20261021.mjs`; outputs: `20261021-cnc206-final-qa.json` and `.txt`. This audit rejects unknown errors and explicitly keeps the two known Core gates open. No hosted CI, independent review, commit, repository creation, push, release or live deployment occurred.
