# Change Log

## 0.1.1-beta.5 — 2026-12-30, GitHub prerelease

- Mark Reforged as verified through Foundry 14.371. The minimum stays at 13.351. HUD actions, dependency versions and saved layouts are unchanged.

## 0.1.1-beta.4 — 2026-12-27, GitHub prerelease

- Add a **Saves** dropdown after **Attributes** for characters. Each ability uses the sheet’s saving throw dialog, including save bonuses and private CK requests. Mark prime abilities and show the system’s save descriptions in full tooltips.
- Keep saved layouts intact. Add **Saves** as a system subgroup to include the buttons in a customized layout.

## 0.1.1-beta.3 — 2026-12-26, local candidate

- Allow Foundry to enable the HUD on the C&C 2.1.2 development build. Keep 2.1.1 as the minimum and retain the existing HUD actions.
- Include the [Docked Left workaround](RELEASE-NOTES.md#core-212) for the separate Core resize issue.

## 0.1.1-beta.2 — 2026-12-22, GitHub prerelease

- Target C&C 2.1.1. Use the system SIEGE preview, level options, bonuses, burden and CK privacy workflows, including player requests and Ctrl quick rolls.
- Use the current spell level, post descriptions without casting, and send damage through the sheet for caster level and stale request checks.
- Recheck prompted Feature and Item ownership, formula and default visibility before rolling.
- Restore unlocked group header menus after closing and reopening Core 2.1.2 through its public group menu hook. See the [release notes](Docs/RELEASE-0.1.1-beta.2.md) for the Docked Left workaround for TAH-02.

## Beta publication - 2026-10-21
- Create the public DT357 repository, preserve upstream history, and commit/push the project under the maintainer's explicit publication request.
- Publish annotated tag `v0.1.1-beta.1` at `bfde1cca87899bf785068209facb3e3a48e55898` as a GitHub prerelease with the five exact prepared assets and release notes. Hosted Node 22 CI passes for this source.
- Verify unauthenticated public downloads against prepared hashes and all 11 ZIP entries; install the downloaded ZIP in isolated Foundry 14.368 and pass four focused GM/player startup, mode, native-sheet and permission-revocation scenarios.
- Update publication/installation records while retaining the tagged package bytes, known Core 2.1.2 issues and open stable acceptance. No dependency patch, stable promotion, marketplace submission or live deployment is included.

## [0.1.1-beta.1] - 2026-10-21
- Prepare the maintainer-authorized beta with packaged release notes documenting exact tested versions, Core 2.1.2 TAH-01/TAH-02 and temporary client reload recovery. Full stable acceptance and verified compatibility remain open.
- Use a Foundry-tested beta version newer than dev.6 and explicit beta-tag manifest/download URLs; stage reviewable assets and checksums without publication.
- Require beta metadata and user-facing notes in test-first package contracts; validate 56 active and 13 actual Core/system conformance tests on Node 22/24, five clean references and the 11-file ZIP.
- Retain dev.6 gameplay behavior and exact prior artifacts. Test the installed beta ZIP separately on both isolated Foundry builds/routes, including actual version ordering and served release notes; preserve known Core failures as disclosed beta limitations.
- No dependency source fix, stable promotion, commit/tag, repository creation, publication or live deployment is included.

## Core release check - 2026-10-21
- Check official Core releases, latest manifest and Foundry package listing: 2.1.2 remains the latest published release; no newer stable/prerelease candidate is available at the recorded check time.
- Verify that its manifest matches the pinned/installed baseline and the retained Core ZIP matches the published digest. Preserve dev.6/C&C 2.0.6, prior acceptance evidence and the two open Core defects; no package update or acceptance rerun is needed.

## [0.1.0-dev.6] - 2026-10-21
- Adopt the maintainer-requested published C&C 2.0.6 baseline and exact dependency bounds; preserve clean 2.0.5 source, provenance, artifacts and prior isolated system/world data.
- Review the new native weapon authorization and relative stylesheet paths without copying system implementation or changing HUD workflows. Retest the public delegation and rendered background URLs against the installed release.
- Require no attack/damage chat after dialog or skip-dialog authorization denial, covering HUD/direct and targeted/untargeted requests with automatic damage enabled. The former weapon limitation is now a success assertion; the 44-case suite contains 43 functional cases and one Core lifecycle comparison.
- Rebuild/hash-check the ten-file development ZIP and retain prerelease labeling, original license/styles and unchanged Core 2.1.2. Exact results and remaining Core acceptance gates are in `Docs/CNC-2.0.6-ACCEPTANCE.md`; no verified compatibility or publication is claimed.

## [0.1.0-dev.5] - 2026-10-21
- Await the live Item's public sheet-render promise on right-click so asynchronous failures are caught, repeated pending clicks stay guarded and later retries work.
- Add two active and one actual-Core test-first regressions; 55 active and 13 conformance tests pass on Node 22.23.2 and 24.15.0.
- Rebuild/hash-check the ten-file development artifact and test it with three concurrent roles on both isolated Foundry builds/routes: 44 scenario assertions per run, including controlled sheet rejection and native retry.
- Complete the HUD-owned readiness/package audit and update the plan/handoff. Preserve the four upstream failures, including prefix 404s and current v14 Core resize stacks; keep full acceptance and verified compatibility open.
- Retain exact dev.4/dev.3 artifacts, pinned references, original license/styles and historical safety copies. No dependency fix, publication or live deployment is included.

## Documentation update - 2026-10-21
- Add `Docs/UPSTREAM-ERRORS.md` for the maintainer's separate C&C system thread, separating two C&C defects from two Token Action HUD Core defects with reproductions, evidence and regression criteria.
- Remove mandatory Claude/tool-based review from project instructions and active completion gates. Retain the former packet and dated validation entries as history; required runtime acceptance and release assessment remain.
- Leave module source, version, package bytes, pinned dependencies and live worlds unchanged.

## [0.1.0-dev.4] - 2026-10-20
- Record author release-impact/closure criteria for the four dependency failures; official release checks still identify Core 2.1.2/C&C v2.0.5. Request a dependency-work scope decision and independent Claude execution method; keep acceptance open.
- Give the unavailable monster-save sheet shortcut a distinct identity so Core keeps it alongside Open Actor Sheet. Add failing/green active and actual-Core regressions.
- Expand real acceptance with legacy modes, deleted targets, secondary SIEGE inputs, stale actions, initiative edge cases, rejected Item requests, capability fallback and saved customization.
- Record a Core 2.1.2 context-menu failure after full HUD close/reopen; a client reload restores customization. Keep this attribution comparison separate from a passing saved-layout round trip.
- Preserve three unhandled v14 default layout errors and reproduce the matching installed Core `GroupResizer` stack with concurrent Actor updates/hover; leave browser-error acceptance open.
- Rebuild/hash-check the ten-file development ZIP; retain dev.3 artifacts, pinned references and unverified compatibility. Independent Claude review and dependency release assessment remain pending.

## [0.1.0-dev.3] - 2026-10-05
- Validation update 2026-10-20: add real isolated v13 acceptance and expand both generations to 30 default-route/32 configured-prefix cases, including direct weapon parity, deletion/recovery, alternate-sheet and Core extender coverage. Record remaining P6 rows and two system limitations; runtime product code and verified compatibility remain unchanged.
- Correct passive monster Intelligence to read the current system `monsterINT.value` field; retain the existing action/label identity.
- Add a test-first regression found during real Foundry 14.368 acceptance. Runtime and independent review gates remain open.
- Record concurrent GM/player v14 coverage and a confirmed public-system weapon-dialog ownership limitation; keep compatibility unverified.

## [0.1.0-dev.2] - 2026-10-05
- Keep actor-only actions on the assigned Actor when Core supplies an uncontrolled scene-token candidate; require controlled tokens for initiative and token-bound clicks.
- Hide Core combat/visibility utilities without a controlled selection; preserve inherited exclusions.
- Use custom layout containers with system child groups so actions and Item Macros have one default destination.
- Add five active regressions and five conformance tests through pinned Core managers, layout, handlers, and extenders. Totals: 51 active tests and 11 optional conformance tests.
- Keep P6 activated-world acceptance and P7 independent Claude review pending; retain prerelease status and existing reference/dependency bounds.

## [0.1.0-dev.1] - 2026-10-05
- Register with Core API family 2.1 and split action discovery, dispatch, defaults, and system workflows into browser ES modules.
- Delegate legal weapon modes and Item requests to C&C; preserve system blind defaults and avoid extra HUD weapon damage.
- Add system-helper SIEGE, spell damage, monster save/Hit Dice, and unit bridges; preserve manual spell preparation.
- Add containers, passive stats, sheet fallback, guarded clicks, synthetic-actor validation, and selected-token Combat initiative.
- Preserve primary Item IDs for Core's Item Macro extender; namespace supplemental mode/damage actions.
- Add 46 active success tests, six pinned-helper conformance tests, transitive package validation, and complete ten-file development ZIP.
- Prepare isolated Foundry 13.351/14.368 installations. World acceptance, license authorization, and independent Claude review remain pending; no verified compatibility claim.
- Preserve the pre-refactor monolith in a local archive and retain inherited license/styles/CSS diagnostics.

## [0.1.0-dev.0] - 2026-10-04
- Established the DT357 `token-action-hud-cnc-reforged` fork from upstream 1.0.5.
- Updated module identity and installation paths; preserved inherited runtime behavior and license.
- Added project guidance, pinned references, compatibility reproductions, validation, and packaging scaffolding.
- Added a system-workflow refactor design and P0–P7 implementation/acceptance plan; runtime implementation remains pending.
- Recorded maintainer acceptance on 2026-10-05 of the initial weapon-damage, manual spell-preparation, and multiple-token defaults.
- No verified compatibility claim: Core 2.1 registration and C&C 2.x workflow changes remain pending.

## Upstream history

## [1.0.5] - 2025-05-18
- Verified for Foundry v13.

## [1.0.4] - 2025-05-10
- Fixed incorrect logic for melee weapon attack modifiers

## [1.0.3] - 2025-04-04
- Repaired attack rolls to add BtH for actors. 
- Added additional flavor to damage rolls to display the formula used.

## [1.0.2] - 2025-04-03
- Fixed an inadvertent break to damage formulas for melee weapons - now properly adds Strength bonus to melee damage and the damage of "thrown" weapons.
- Fixed comment typos.

## [1.0.1] - 2025-03-15
- Fixed the parsing method for weapons so that all options display correctly (melee/ranged/both).
- Changed author to authors in module.json to fix minor load error.

## [1.0.0] - 2025-03-11
- Initial release with custom Token Action HUD integration for Castles & Crusades.
- Features include attribute, combat, spell, inventory, feature, and monster stat actions.
- Added abbreviated displays with tooltips (e.g., "CE" for alignments, "B" for saves).
- Includes use of Font-Awesome iconography.
