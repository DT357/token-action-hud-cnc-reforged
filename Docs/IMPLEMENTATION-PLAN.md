# Token Action HUD C&C Reforged: implementation plan

## 2026-12-30 — Foundry compatibility badge

Set only the top-level verification field to the tested build, 14.371. Compare the beta.4 and beta.5 badges in Manage Modules on 13.351 and 14.371. Keep the existing installation limits and the Core resize workaround. See [validation](VALIDATION.md).

## 2026-12-27 — Character saves

Beta.4 adds a custom Saves container with one system subgroup. Each owned character’s available abilities use distinct save actions. Delegate to `actor.sheet.requestAdjudication({ ability, save: true })` even with Ctrl, matching the sheet. An alternate sheet without this method gets a sheet shortcut. Keep Attributes, monster saves and user layouts intact. See [validation](VALIDATION.md).

## 2026-12-26 — Restore activation on C&C 2.1.2

Local beta.3 raises the C&C maximum to 2.1.2. Keep the 2.1.1 minimum and check both endpoints in Foundry’s module manager on v13 and v14. See [validation](VALIDATION.md) for the before and after results.

## 2026-12-22 — C&C 2.1.1 compatibility

The GitHub prerelease is 0.1.1-beta.2 for exactly 2.1.1. Retain the three product defaults below. The description action now explicitly selects description-only mode. Both server builds passed the functional checks with three clients, including stale requests, CK privacy and menu recovery. See [validation](VALIDATION.md) for results. Stable sign-off remains open. Earlier phase records below describe their original versions.

Date: 2026-10-04; progress update: 2026-10-21. P0–P5 implementation is present in **0.1.1-beta.1**, retaining dev.6 workflow behavior. The maintainer requested preparation of a beta with known Core 2.1.2 limitations, reload guidance and exact tested versions; see [beta preparation](BETA-RELEASE.md). This is a narrower beta-readiness decision; P6 Core failures and stable P7 sign-off remain open. C&C stays at **2.0.6**; [its assessment](CNC-2.0.6-ACCEPTANCE.md) retains the dev.6 evidence. [HUD readiness](HUD-READINESS.md), [the design](DESIGN.md), [compatibility](COMPATIBILITY.md) and [current coverage](RUNTIME-COVERAGE.md) record implemented behavior and stable gates. External review is optional.

Confirmed product defaults — 2026-10-05: no standalone HUD weapon-damage button; manual spell preparation with unprepared spells visible; multiple-token actions limited to initiative and token utilities. These are implemented requirements; do not reopen them without new direction.

## Current progress

| Phase | Evidence / remaining gate |
| --- | --- |
| P0 | Realistic Core context fixtures and failing success tests recorded before implementation; legacy tests remain separate |
| P1 | API family 2.1, once-only registration, capability imports, split modules, custom layout containers/system children, complete ten-file package; actual Core manager conformance passes |
| P2 | Action identity, read-only discovery, validated synthetic/actor-only context, controlled-token utilities, right-click, independent pending guards; active and actual Core tests pass |
| P3 | Public weapon/Item delegation and source conformance pass; real v13/v14 explicit/legacy modes, finesse, criticals and direct-request comparisons pass |
| P4 | SIEGE/spell bridges and source conformance pass; configured cards, visibility, targets, cancellation, unchanged preparation, deletion and error recovery exercised on v13/v14 |
| P5 | Monster/unit and captured-token initiative implemented; real v13/v14 tracker isolation, missing/reroll/no-encounter, actor-only/synthetic context and blank/zero stat/HD cases pass |
| P6 | Published C&C 2.0.6 replaces 2.0.5 as the reviewed baseline; 44-case packaged-module suites retain explicit native authorization and prefix-asset assertions. Two unchanged Core failures keep full acceptance open; exact runs are in CNC-2.0.6-ACCEPTANCE.md |
| P7 | HUD-owned assessment/validation/package audit are prepared; the maintainer authorizes a disclosed-issue beta, documented in BETA-RELEASE.md. Stable sign-off still awaits P6. External review is optional |

Validation: 56 active tests and 13 optional pinned Core/system conformance tests pass on Node 22.23.2 and 24.15.0; eight legacy reproductions pass and five reference checkouts verify clean, including retained 2.0.5. The beta ZIP has 11 allowlisted files, including required user-facing notes. Exact installed-artifact evidence is in [BETA-RELEASE.md](BETA-RELEASE.md); historical records remain versioned in [VALIDATION.md](VALIDATION.md).

Runtime authorization — 2026-10-05: the maintainer authorized `F:\FoundryVTT\FoundryVTT-WindowsPortable-14.368` for testing and explicitly approved a Playwright harness for simultaneous GM/owner/non-owner contexts. Its existing activation was copied silently into the isolated v14 Config; original application/data remain unchanged. A real monster INT display defect was reproduced, repaired through a failing regression, and packaged as dev.3. Runtime results and harness limitations are recorded separately from source tests; no full P6 or independent P7 acceptance is claimed.

Runtime update — 2026-10-20: the maintainer explicitly authorized the same existing activation in isolated v13. Both prepared application copies have real synthetic-world evidence. The old external v14 application path is absent; its prepared 14.368 copy is used. Public weapon-dialog revocation remains a material limitation; prefixed C&C decoration URLs also produce 404s reproducible by a direct system-sheet open. A new Core close/reopen reproduction loses its customization context-menu listener until client reload. Keep prerelease labeling and compatibility unverified pending resolution/assessment. Server state and exact current evidence belong in the current handoff, not this historical setup paragraph.

Continuation assessment — 2026-10-20: read-only official release feeds still return Core 2.1.2/C&C v2.0.5, so no newer published fix candidate was identified. [Runtime coverage](RUNTIME-COVERAGE.md#release-impact-and-next-action--2026-10-20) defines the impact and closure evidence for all four failures. The maintainer was asked to authorize isolated dependency fixes or wait for upstream, and to identify how independent Claude review will run. Keep these gates open; do not reset private Core flags, omit native weapon previews, patch references or narrow acceptance to hide them.

Maintainer decision — 2026-10-21: document the upstream errors for the separate C&C 2.0.5 system thread, and remove the mandatory Claude review requirement. [UPSTREAM-ERRORS.md](UPSTREAM-ERRORS.md) separates the two C&C failures from two Token Action HUD Core failures. No dependency edits or thread messages were requested here. Earlier review-method questions are superseded; required runtime acceptance and truthful release assessment remain.

HUD continuation — 2026-10-21: audit the remaining work that does not depend on upstream fixes. A test-first dev.5 repair awaits the public Item-sheet render promise, keeping right-click failures inside the dispatcher and suppressing pending duplicates. Active and actual-Core regressions plus a controlled installed-client failure/retry case pass. The current ten-file artifact is tested on both isolated builds/routes; no further independent HUD feature is identified. See [the readiness assessment](HUD-READINESS.md) for the audit and [current coverage](RUNTIME-COVERAGE.md) for unresolved dependency failures.

New system basis — 2026-10-21: the maintainer requested continued work on published C&C 2.0.6. Preserve 2.0.5 source/provenance/artifacts and prior installed systems/worlds; pin the new exact commit and release ZIP, advance Reforged to dev.6 with exact 2.0.6 bounds, and retest changed native weapon authorization and prefixed stylesheet resources plus the full affected HUD suite. Core stays at 2.1.2. The current 44 scenarios now comprise 43 functional cases and one explicit Core lifecycle comparison; a fixed-system authorization check is no longer counted as a limitation comparison. No dependency patch, new product default or verified-compatibility waiver is authorized by the baseline update.

Core release check — 2026-10-21 18:44:31 UTC: the maintainer authorized checking for a newer published Core and updating/retesting if one exists. Official release APIs, latest manifest and Foundry listing still identify 2.1.2; no newer candidate was found. Manifest/retained ZIP match the current pinned/installed baseline. No reference refresh, version bump or redundant acceptance run was performed. P6/P7 remain open for TAH-01/TAH-02; retain the completed C&C 2.0.6 suites until a new Core build is identified. Read `RuntimeTests/evidence/20261021-core-release-check-summary.json` for the exact timestamp/asset digests.

Beta authorization — 2026-10-21: prepare a beta documenting TAH-01/TAH-02, temporary reload recovery and exact tested versions. Use **0.1.1-beta.1** so the actual Foundry comparators order it after dev.6. Package `RELEASE-NOTES.md`, require its inclusion/version/known-issue content in tests, use explicit beta-tag manifest/download URLs, preserve dev.6 artifacts, and validate the exact beta ZIP separately. Stage reviewable release assets/checksums under `dist/`; do not publish, commit/tag, create a repository or deploy to a live world. This limited beta exception keeps the unresolved Core failures visible and stable acceptance open.

Publication completed — 2026-10-21: the maintainer explicitly authorized public repository creation, source commit/push and a GitHub prerelease at `v0.1.1-beta.1` using the prepared bytes/notes. The repository and prerelease are public; the annotated tag pins source `bfde1cca87899bf785068209facb3e3a48e55898`. Hosted CI passed, all five public assets match prepared hashes, and the downloaded ZIP passed four focused installed v14 scenarios. [PUBLICATION.md](PUBLICATION.md) records the details. This supersedes the earlier preparation-only restriction for that work item; stable P6/P7, marketplace submission, live deployment and Core fixes remain separate.

## Working rules and sequence

Implement small, reviewable increments in this order. Write meaningful failing active-module tests before each behavior change, then make them pass. Preserve existing uncommitted work and upstream attribution. Keep references fixed. Do not combine compatibility fixes with unrelated CSS/log cleanup or delete newly unreachable elements without the maintainer's decision.

Dependency order: P0 → P1 → P2 → P3 → P4 → P5 → P6 → P7. P3 establishes shared bridge dialog/message handling before SIEGE/spell/unit bridges. Each phase must leave a coherent development package; no intermediate phase earns a release compatibility claim.

## P0 — Define active-module success tests and fixtures

**Purpose:** test repaired behavior independently of the existing tests that deliberately reproduce old defects.

Proposed files: `test/core-registration.test.mjs`, `test/actions.test.mjs`, `test/dispatch.test.mjs`, `test/workflows.test.mjs`, and minimal shared fixtures under `test/fixtures/`. Reuse the existing Node runner and only add fixture helpers that remove meaningful duplication.

- Capture the current Git/path/reference state and relevant package hashes. Read project instructions and current handoff.
- Create character, monster, unit, linked-token, synthetic-actor, and embedded-Item fixtures from inspected field contracts; include legal zero values and missing optional fields. Use no purchased content or world export.
- Model Core handler wiring through `hudManager` and the real factory contract. Do not assign nonexistent setters on RollHandler or make a fake Core that conceals registration/version errors.
- Define the success cases for Core family `2.1`, weapon modes/delegation, blind defaults, preparation, movement, and token-specific initiative. Write the first failing registration test against the existing module/readiness hook; introduce the other failing tests immediately before their respective phase, rather than leaving every later phase's test failing from P0.
- Keep `test/legacy-compatibility.test.mjs` and its reference requirement separate. Its passing results continue to characterize pristine upstream.

**Gate:** each new test fails for its stated product behavior, not because a fixture/loader is broken. Record the red result and exact reason. CI's active tests remain reference-independent.

## P1 — Establish registration, module boundaries, and package completeness

**Purpose:** remove the deterministic Core startup blocker and create a small integration seam.

Files: `module.js`, proposed `scripts/constants.js`, `system-manager.js`, `action-handler.js`, `roll-handler.js`, `cnc-workflows.js`; `module.json`/`package.json` only as needed for consistent development metadata; tooling/tests/allowlist.

- Publish `requiredCoreModuleVersion: "2.1"` consistently with the reviewed dependency range and JSDoc.
- Build Core subclasses through factories receiving its readiness API. Preserve Core selection, managers, extenders, and normal lifecycle.
- Implement one cached import loader for the fixed, named system exports in the design. Catch failures per capability family; public Item requests must not depend on SIEGE/card helper availability.
- Resolve system URLs through Foundry's route helper; test default and configured prefixes and reuse the already loaded root system module URL.
- Register once after capability resolution, with caught initialization errors. Verify the actual `tokenActionHudCoreApiReady` → `tokenActionHudSystemReady` lifecycle against Core source and in runtime later.
- Retain unrelated inherited diagnostics in the entry point. Extract relevant code incrementally; do not leave both new and old registration/dispatch paths executing.
- Extend syntax/release validation to all active `.js` modules and their local imports. Add runtime files/languages to the explicit release allowlist as introduced; keep tools/tests/references out.

**Gate:** registration tests pass with realistic Core classes/wiring; duplicate registration is prevented; import failures have bounded diagnostics and isolated effects. A staged development package resolves every local import. A version-string change alone is not acceptance.

## P2 — Build actions and a safe click dispatcher

**Purpose:** establish reliable document identity and interactions before routing rolls.

Files: action/roll handlers, constants/system manager, `languages/en.json`; active action/dispatch tests.

- Build single-actor groups for character, monster, and unit; keep familiar group IDs and add `unitStats` plus Core `token` utilities to defaults. Top-level custom containers hold system children; each default system action group has one destination.
- Keep the raw Item ID for one primary action so Core's Item Macro extender can find it; use distinct operation/actor/item/mode IDs for supplemental actions. Carry a versioned encoded payload with explicit allowed kinds/keys. Test mode/spell collisions, delimiter round trips, malformed payloads, and unknown actions. The actual Core extender is covered by optional conformance tests.
- Read current derived actor fields; show zero stats correctly. Inventory includes containers. Spell groups show all levels/prepared counts without inventing slots or filtering on preparation.
- Snapshot click/action/modifier context before awaiting; preserve token synthetic actor identity. Re-resolve captured document and embedded Item IDs and validate ownership, types, membership, and stale context.
- Keep unmodified right-click Item-sheet behavior. Informational monster/unit stats open the actor sheet. No asynchronous Reforged `onClick` handlers: use an internally caught default dispatcher.
- Add a per-operation pending guard with `finally` cleanup. Test duplicate clicks, simultaneous different actions, rejection cleanup, actor/token deletion, selection changes, and missing/unsupported capability → sheet access.

**Gate:** building actions performs no rolls or writes. Invalid/stale/denied clicks create no messages or updates; right-click opens exactly the intended sheet. Pending actions never switch Actors when HUD selection changes. Core utilities/customization/extenders remain reachable.

## P3 — Delegate weapons, Items, and shared bridge primitives

**Purpose:** replace the highest-risk copied roll logic with system-owned requests.

Files: workflow adapter and handlers; active delegation tests; optional reference conformance tests.

- Use actual `getWeaponAttackModes` with the actual `determineLegacyWeaponAttackType` callback. Red tests cover explicit melee, thrown, propelled, dual modes, explicit modes that contradict weapon names, and all-false legacy fallback.
- Recheck mode legality at click; call live `actor.sheet.requestWeaponRoll(item, { attackType, skipDialog })` exactly once. Do not compute attack/damage, pass rule overrides, or append damage afterward.
- For features/inventory/spell primary requests, call live `item.requestRoll({ skipDialog })`; omit forced global visibility. Test formula/no-formula Items and blind-default features, including Ctrl.
- Unsupported alternate sheets expose sheet access with a clear explanation. No hidden sheet instantiation, private method call, DOM click, or `item.roll()` weapon fallback.
- Introduce the minimal shared bridge sequence: system dialog or Ctrl defaults, cancellation exit, post-dialog context/permission check, modifier helper, evaluated roll with appropriate data, correct visibility options and escaped flavor. Keep this concrete rather than building a generic workflow engine.
- Catch errors within the dispatcher. Falsey public results cause no retry or mutation; helper results are not assumed to be Rolls.

**Gate:** attack tests prove one exact system request and no HUD damage roll. Blind defaults are preserved. Bridge cancellation/denial creates no chat or update. `getRollToMessageOptions` is supplied as the second `Roll.toMessage` argument for bridge messages on both generations.

**Runtime comparison reserved for P6:** melee/ranged finesse, STR/DEX, thrown/propelled damage, target changes during dialogs, zero/one/multiple targets, hit/miss, auto/manual damage, critical settings, target deletion, and damage card buttons. Those rules remain owned by the system, so Node delegation tests cannot replace this comparison.

## P4 — Add SIEGE and spell damage through system helpers

**Purpose:** implement the missing-request bridges with sheet parity and no invented resource cycle.

Files: adapter, action labels, bridge tests; optional reference contract evidence.

- SIEGE red tests cover all allowed abilities, prime/secondary state, changed configured bases, bonus/level/modifier assembly, challenge level/modifier, visibility, Ctrl, cancellation, and removed ability/permission after prompting.
- Connect `promptRollWorkflowOptions` and `createSiegeCheckChatCard` with the sheet's exact request semantics. The system computes the outcome; no HUD result template or hardcoded configured base.
- Spell red tests distinguish Item request from damage, all preparation counts including zero, blank damage, `@lvl`/other actor-data formulas, situational modifier, targets, cancellation, and errors.
- Targeted spell damage calls `postTargetedDamageCards` with system `createDamageChatCard`. Untargeted spell damage follows the sheet's standard evaluated roll with current actor data/message options. Use current targets at confirmation.
- Assert no `prepared.value`, actor HP, effects, quantity, or resource writes by the HUD. Do not infer consumption from helper return values.

**Gate:** active tests establish argument shape/formulas/data/visibility and no unwanted persistence. Optional reference checks confirm export signatures and actual helper behavior. Document any intentional divergence; unchanged imported helper names are not semantic proof.

## P5 — Complete monsters, units, initiative, and selection coverage

**Purpose:** cover current actor types and correct legacy utility behavior.

Files: adapter, action/roll handlers, relevant tests.

- Monster save tests match the sheet's floored/nonnegative HD bonus, modifiers, save text, and ordinary message. Preserve fractional/negative/missing input handling rather than assuming all data is an integer.
- Retain the chat-only Hit Dice action through `buildMonsterHitPointFormula`; test invalid inputs and no HP/XP/initialization updates. Do not call monster token initialization.
- Fix movement lookup; display passive monster/unit stats without synthetic chat rolls. Retain valid zero values.
- Unit tests cover main/formation availability, attack bonus helper, damage strings with actor data, numeric/non-numeric morale, Ctrl/dialog cancellation, and no unsupported targeted combat automation.
- Resolve existing combatants by captured token/scene in active Combat; validate permissions and deduplicate IDs; invoke `combat.rollInitiative(ids)` without a custom formula. Test two linked tokens sharing one Actor, one selected token, synthetic Actor, reroll, missing encounter, missing combatant, and mixed eligible/ineligible selection.
- Multiple selection shows Core utilities and eligible initiative, with no batch Item/SIEGE/spell dialogs. Actor-only HUD supports non-token workflows on the assigned Actor and omits initiative/token utilities. Core's uncontrolled scene-token candidate must not bind these actions to a synthetic Actor or enable token mutations. A token that loses control before clicking cannot dispatch stale initiative or token-bound actions; selection changes after the click snapshot must not switch the captured Actor.

**Gate:** selected combatants alone update; no combat/combatant is created implicitly. Single/multiple/actor-only/no-selection behavior is explicit and tested. Reference-independent CI includes these regressions.

## P6 — Validate the packaged module in real Foundry

**Purpose:** verify installed imports, UI behavior, actual message recipients, and system authority.

Prerequisite: identify an authorized Foundry installation and exact disposable data roots for each generation. Do not deploy to a live world. Record setup/evidence under ignored `RuntimeTests/v13/` and `RuntimeTests/v14/` using [the runtime contract](../RuntimeTests/README.md).

1. Run active checks, unchanged legacy reproductions, and reference verification. Build/ZIP the module and verify entry list, transitive imports/assets, and file hashes. Install that exact artifact in the isolated setup.
2. Record Foundry build, C&C/Core/socketlib versions/hashes, module hash, browser, ports, world, roles, and relevant system settings. Use separate GM, owner player, and non-owner player contexts.
3. Execute the matrix below on both generations. Use deterministic dice controls where available to compare rules, recording differences instead of interpreting random totals as proof.

| Scenario family | Required runtime evidence |
| --- | --- |
| Startup/layout | Clean cold start/reload, registration once, local/system import URLs including configured route prefixes, custom groups, extenders, no stale actions after document edits |
| Selection/context | None/single/multiple, assigned Actor without token, linked/unlinked, actor/token/Item deletion, alternate sheet, selection change while pending |
| Weapons | Every supported mode/fallback, finesse, targeted/untargeted, target change/deletion, auto/manual damage, configured critical/natural-roll behavior; compare sheet outcomes |
| System cards | Attack, SIEGE, targeted spell damage; correct flags/template/controls, authorized player → GM socket workflow, no duplicate damage after repeated clicks |
| Visibility | Public, GM, blind, self; actual recipients/content across clients, including feature blind default and description-only Items |
| SIEGE/spells | Configured bases and challenge modifiers, actor-data damage, preparation unchanged, cancel/close/error, no fabricated casting/effect behavior |
| Monsters/units | Save/HD/stat paths, HP/XP unchanged, main/formation/morale parity, blank/invalid values, zero-valued stats |
| Initiative | Correct tracker IDs/values, linked-token isolation, reroll, missing encounter/combatant; no implicit encounter creation |
| Permissions/errors | Pre-click denial, permission change during dialog, unsupported helper, malformed formula, rejected asynchronous request, pending guard recovery |
| Refresh/package | Actor/Item/combat changes through Core; installed ZIP completeness; console/UI evidence and no unwanted writes |

**Gate:** evidence links and pass/fail results for every relevant scenario on each tested build. For permission revocation inside public system dialogs, record the system's observed limitation and assess release impact; the adapter cannot claim a check it cannot insert. Reproduce failures with direct sheet requests to distinguish dependency issues from HUD defects. Fix failures and rerun affected cases plus regression checks; untested rows remain pending.

## P7 — Validation handoff and release readiness

**Purpose:** make the implementation reviewable and state compatibility precisely.

- Prepare the final design, changed file inventory, red/green evidence, package inventory, source lock and runtime logs/screenshots for maintainer review. Assess actual active code and bridge/source parity; legacy reproductions passing is not a repaired-module result. No external AI, CLI or independent reviewer is required by this phase.
- Resolve recorded findings and retain retest evidence. If a separate review is requested, record reviewer/date/tool and distinguish its findings from the author's checks; never claim a review before it occurs.
- Update README/changelog/validation/current handoff with implemented behavior, deliberate first-version tradeoffs, actual tested builds, and remaining dependency limitations.
- Check version consistency, development/release URLs, credits/license, and clean reference boundaries. Add verified compatibility only for completed runtime acceptance; widen C&C/Core ranges only after reviewing/testing those releases.
- List code made unreachable by the refactor and request the maintainer's removal decision. Keep legacy/reference originals; do not silently remove CSS diagnostics or orphan elements.

**Gate:** no required implementation/runtime/release-assessment work remains hidden. An installed package matches the assessed files, documentation states actual support, and unresolved failures block the relevant claim. Optional external review does not block completion. GitHub creation/visibility, commits/pushes, tags/releases, marketplace submission, and live deployment still require their own authorized work item.

## Verification commands and evidence record

Existing commands (extend `check` to include new active tests during implementation):

```powershell
npm run check
npm run verify:references
npm run test:compatibility
npm run test:conformance
npm run build
npm run package:zip
git diff --check
```

Keep reference conformance separate if a new command is introduced. For each phase, record changed files, expected failing test output, final results, exact source baseline, package hash when rebuilt, runtime/reviewer evidence where relevant, remaining issues, and the next phase. A documentation-only pass does not require a fresh ZIP or claim new runtime tests.
