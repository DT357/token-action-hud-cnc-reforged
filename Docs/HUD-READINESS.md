# HUD implementation and readiness assessment

Current beta checkpoint — **0.1.1-beta.1**: the maintainer requested beta preparation with documented Core 2.1.2 limitations, reload workaround and exact tested versions. See [BETA-RELEASE.md](BETA-RELEASE.md) and packaged [release notes](../RELEASE-NOTES.md) for the current artifact, 11-file inventory and beta-only readiness scope. Dev.6 and earlier assessments below remain historical. Full stable acceptance and verified compatibility remain open; publication is not authorized by preparation.

Historical dev.6 checkpoint — **2026-10-21**. Package: **token-action-hud-cnc-reforged 0.1.0-dev.6**, on the maintainer-requested published **C&C 2.0.6** basis. [Its acceptance assessment](CNC-2.0.6-ACCEPTANCE.md) records the package hashes, source review, 55 active/13 conformance results on both Node versions, five clean reference checkouts and exact installed-client results. Active HUD behavior remains the dev.5 implementation; dev.6 changes reviewed dependency/version metadata and acceptance requirements.

This is the author's assessment of HUD-owned work, with no independent-review or verified-compatibility claim. Core 2.1.2's two failures remain open. The **original dev.5/C&C 2.0.5 assessment below is retained as history**: its four-open-issue status, ZIP hash, four-reference count and 42+2 case split are superseded by the current 2.0.6 assessment. External/Claude review remains optional.

Current dev.6 result: **44/44 scenario assertions on all four build/route runs**, comprising 43 functional cases and one Core lifecycle comparison. CNC-01/CNC-02 pass explicit native-denial and rendered-resource regressions; all runs have zero resource 404s and 12 expected caught negative-case console entries. Core resize errors remain on v14 (three default, two prefix); v13 has none. Final P6/P7 sign-off awaits the Core corrections. Both servers are stopped. The current ZIP is `dist/token-action-hud-cnc-reforged.zip`; its exact hash and the final package/source audit are in the linked assessment.

## Historical dev.5 assessment — superseded where the new baseline differs

## Implementation audit

| Plan area | HUD deliverable and evidence | Remaining dependency |
| --- | --- | --- |
| P0: tests/fixtures | Separate active success tests, synthetic Actor/Item/token fixtures, realistic Core context accessors and recorded red/green regressions. [Fixtures](../test/fixtures/documents.mjs), [registration tests](../test/core-registration.test.mjs), [validation history](VALIDATION.md). | None for the HUD test infrastructure. Legacy defect reproductions remain separate. |
| P1: registration/imports | One Core 2.1 registration, cached capability loading, fixed seven system imports routed through Foundry, failure isolation, custom parent/system child layouts. [Entry point](../module.js), [manager](../scripts/system-manager.js), [actual Core conformance](../test/core-conformance.test.mjs). Runtime startup checks installed imports on both route forms. | Core's close/reopen context-menu defect is not repaired by registration. |
| P2: actions/context/errors | Versioned bounded action payloads, primary Item IDs for Item Macro, distinct supplemental actions, live document/type/ownership checks, synthetic/actor-only context, passive sheet access and independent pending guards. [Actions](../scripts/action-handler.js), [dispatcher](../scripts/roll-handler.js), [dispatch tests](../test/dispatch.test.mjs). | Core's generic UI lifecycle/resize defects remain external. |
| P3: public delegation | Legal explicit/legacy modes, one public weapon request, public Item requests preserving blind defaults, no HUD weapon damage/retry, alternate-sheet fallback. [Adapter](../scripts/cnc-workflows.js), [workflow tests](../test/workflows.test.mjs), [actual helper conformance](../test/reference-conformance.test.mjs). | C&C's public weapon dialog does not recheck revoked ownership before completion. |
| P4: system helper bridges | Configured SIEGE bases/modifiers and native result cards; actor-data spell damage, confirmation-time targets and system damage cards; cancellation/revalidation and no HUD preparation/resource writes. Source tests and real client cases cover the approved workflows. | Imported helpers remain version-sensitive; the HUD does not replace their internal automation. |
| P5: monsters/units/initiative | Current INT/movement/zero stats, chat-only HD without HP/XP initialization, monster saves, unit generic attacks/damage/morale, captured existing combatants only. Source and client evidence cover linked/synthetic/actor-only, mixed eligibility, rerolls and no encounter. | None additional beyond the documented system/Core failures. Illegal model HD inputs are defensive source tests, not runtime injections. |
| P6: installed acceptance | Exact allowlisted ZIP installed and hash-checked in both isolated roots; GM/owner/non-owner suites cover dialogs/cards, selection/deletion, targets, privacy, socket authority, customization and errors. See [current coverage](RUNTIME-COVERAGE.md) for the exact current-artifact runs and known browser/resource failures. | Final clean acceptance awaits CNC-01, CNC-02, TAH-01 and TAH-02. Passing attribution comparisons do not close them. |
| P7: validation/release handoff | Source assessment, runtime evidence, package inventory, credits/license/version/URL checks and current docs are prepared. This document identifies completed HUD work and the remaining gates. | Final release sign-off/verified compatibility awaits P6. Publication and deployment are separate maintainer actions. |

## Dev.5 HUD fix

The audit found that unmodified right-click used Core's `renderItem` helper, which invokes `item.sheet.render(true)` without returning its promise. A rejected asynchronous render therefore escaped Reforged's catch, and `finally` released the pending guard while the sheet was still rendering.

The HUD now awaits the live embedded Item's public `sheet.render(true)` method directly. Core's `isRenderItem()` still determines the modifier/right-click behavior. There is no private Core call, global interception, dependency patch, rules calculation or UI feature change.

Two active regressions initially failed: no caught diagnostic (`0 !== 1`) and duplicate render calls (`2 !== 1`). An actual-Core entry-point regression also failed with no caught diagnostic. All now pass. The real installed-client fault case holds a public sheet-render promise, verifies one request for repeated clicks, rejects it, observes the HUD's caught error, restores the original method and successfully opens the native Item sheet with no chat messages.

Evidence under `RuntimeTests/evidence/`:

- `20261021-hud-sheet-active-red.txt` and `20261021-hud-sheet-core-red.txt`.
- `20261021-hud-sheet-active-green.txt` and `20261021-hud-sheet-core-green.txt`.
- `20261021-hud-sheet-node22-active.txt` and `20261021-hud-sheet-node22-core.txt`.
- Named dev.5 client reports and the `right-click sheet promises suppress duplicates, catch rejection and recover` case listed in current coverage.

## Validation and package inventory

Current source checks pass on Node **22.23.2** and **24.15.0**: **55 active tests** and **13 actual Core/system conformance tests**. Eight pristine-original-HUD reproductions and four clean pinned reference checks also pass. Legacy passes describe old defects, not Reforged correctness. CI is configured for reference-independent Node 22 checks/staging; no hosted CI run is claimed.

The exact dev.5 artifact has four real three-role client runs: default and `cnc-acceptance` prefix on Foundry 13.351 and 14.368, each with **44/44 scenario assertions** (42 functional cases plus two limitation comparisons). Each default run records 12 expected caught negative-case console entries. Each prefix run records those 12 plus 14 decoration-404 console entries. V14 also records one default/two prefix unhandled errors with installed Core `GroupResizer.resizeGroup` stacks; both v13 runs have none. These are open upstream failures, not clean acceptance. [Coverage](RUNTIME-COVERAGE.md) lists named reports and attribution limits. Both servers/listeners are stopped and temporary prefixes restored to `null`.

Build validation checks 20 JavaScript files and the exact ten-file release allowlist. `npm run build` stages verified copies; Windows `npm run package:zip` checks ZIP entries and decompressed file hashes. The dev.5 ZIP SHA-256 is:

```text
0b3beb0645e55ff7100bb37ef96c6d27273c3bd0e8489c6da446c0ff8e892b46
```

The exact dev.4 ZIP and inventory were retained before rebuilding. The current inventory is `dist/package-inventory.json`; the artifact is `dist/token-action-hud-cnc-reforged.zip`. Both isolated installed modules match all ten current file hashes.

Final record QA covers 13 documents/117 local Markdown targets and 30 source/installed hashes, current/retained ZIPs, the original monolith/license/styles, metadata/policy boundaries, harness syntax, Git whitespace and stopped state. `RuntimeTests/evidence/20261021-hud-final-qa.json` preserves the exact current console/page-error counts and keeps upstream acceptance open; its repeatable runner is `hud-dev5-final-qa-20261021.mjs` in that folder.

| Runtime file | Purpose |
| --- | --- |
| `module.json` | Fork identity, prerequisites, prerelease URLs and unverified compatibility bounds |
| `module.js` | Core registration and preserved CSS diagnostics |
| `scripts/constants.js` | IDs, payload validation and shared small helpers |
| `scripts/system-manager.js` | Core factories and default layout |
| `scripts/action-handler.js` | Read-only action discovery |
| `scripts/roll-handler.js` | Captured-context dispatch, caught errors and pending guards |
| `scripts/cnc-workflows.js` | Public system requests and exported-helper bridges |
| `languages/en.json` | Module-owned English labels |
| `styles/tah-cnc.css` | Inherited styles |
| `LICENSE.txt` | Original MIT license, including the preserved placeholder notice |

The release contains no tests, development docs, references, archives, runtime data, activation material, system/Core code, compendiums or purchased assets. Development-only tooling/tests/CI remain outside this inventory.

## Release and retention decisions

- Versions match in manifest, package metadata, lockfile and entry-point JSDoc. The download tag matches dev.5. The intended DT357 repository/release URLs are not proof that a repository or release exists; nothing was published.
- `compatibility.verified` is absent. C&C remains capped at the reviewed 2.0.5 baseline; Core remains API family 2.1 with the existing dependency range. Do not widen bounds merely because this artifact builds.
- Original license/styles and fixed references remain intact. Upstream attribution is retained. No copied C&C rules engine or private sheet workflow was introduced.
- No new active code became unreachable. The exact archived pre-refactor monolith, including orphan Number Appearing elements, remains a safety copy pending the previously requested cleanup decision. It is not loaded or packaged. The CSS diagnostic hook remains intact.
- All development changes remain uncommitted on the existing `main` branch. No branch switch, commit, repository creation, push, tag, release, marketplace submission or live deployment is part of this checkpoint.

## What remains

No additional HUD implementation feature is identified by this audit. The approved defaults remain deliberate: system cards/sheets own weapon damage, spell preparation is manual and read-only in the HUD, and multiple selection offers initiative/Core utilities rather than batch Actor dialogs.

The remaining full-acceptance work depends on identified corrected C&C/Core builds. Preserve the failing reports, record exact new versions/commits/software hashes, and rerun each upstream reproduction plus affected HUD regressions in the authorized isolated roots. Update source provenance only when the maintainer requests that baseline change. Then reassess P6/P7 and compatibility; a handed-off defect is not a fixed defect.
