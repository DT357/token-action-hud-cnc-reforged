# Isolated runtime acceptance

Update — 2026-10-21: both v13 and v14 activation/testing are authorized. The maintainer requested a documented-issue **0.1.1-beta.1** on **C&C 2.0.6 / Core 2.1.2**. The approved concurrent GM/owner/non-owner harness has 44 cases: 43 functional cases and one Core lifecycle comparison. Beta runs additionally verify actual Foundry version ordering and that packaged release notes are served under the active route. Native denial and computed background HTTP assertions remain strict. Consult [beta preparation](../Docs/BETA-RELEASE.md), [historical dev.6 acceptance](../Docs/CNC-2.0.6-ACCEPTANCE.md) and [coverage](../Docs/RUNTIME-COVERAGE.md). Earlier reports retain their original versions/counts; no live deployment occurred.

Use separate disposable Foundry 13/14 installations and data roots. These paths are ignored. Acceptance uses the exact packaged ZIP, never the working checkout or a live world.

| Generation | Application | Data root | Port / Node |
| --- | --- | --- | --- |
| 13.351 | `v13/application` | `v13/data` | 31351 / 22.23.2 |
| 14.368 | `v14/application` | `v14/data` | 31468 / 24.15.0 |

All paths are relative to this folder. Package directories are under each data root's `Data/systems` or `Data/modules`. Installed: C&C 2.0.6, published Core 2.1.2, socketlib v1.1.3, Reforged 0.1.1-beta.1. All 11 Reforged hashes match the beta ZIP inventory; both 166-file system installations remain inventoried against the published release. Prior 2.0.5 packages and synthetic worlds are preserved under each runtime's `backups/`; exact dev.6 ZIP/inventory were retained before beta preparation. ZIP origins/hashes, runtime results, and limitations are recorded in [validation](../Docs/VALIDATION.md). The former external portable v14 application path is absent; current testing uses its prepared 14.368 copy below. The maintainer authorized copying the existing isolated v14 activation into isolated v13. Original data remains untouched. Run one licensed server at a time; never log license contents or credentials.

From the project root, the prepared servers use:

```powershell
& 'F:\FoundryVTT\node-v22.23.2-win-x64\node.exe' RuntimeTests/v13/application/main.mjs "--dataPath=$((Get-Location).Path)\RuntimeTests\v13\data" --world=cnc-reforged-v13-acceptance --port=31351 --noupdate --noupnp --noipdiscovery
# Stop v13 before starting v14.
node RuntimeTests/v14/application/main.mjs "--dataPath=$((Get-Location).Path)\RuntimeTests\v14\data" --world=cnc-reforged-v14-acceptance --port=31468 --noupdate --noupnp --noipdiscovery
```

Both generations use disposable application copies and explicit isolated data paths; no original application/data/world was modified. Preserve evidence until authorized. The guarded setup macro source is `v14/fixtures/setup-macro.js`; the October 20 v13 bootstrap adapts its world guard and creates equivalent synthetic documents/users through public APIs. The approved `evidence/v14-acceptance.mjs` harness now supports both generations, with reports/screenshots under `<generation>/evidence/`; run through Node with installed Edge. These are local development inputs excluded from releases.

From the project root, default v14 uses `node RuntimeTests/evidence/v14-acceptance.mjs`. For v13, set `$env:CNC_FOUNDRY_GENERATION = 'v13'` before that command; unset it afterward when switching back. Optional `CNC_CASE_FILTER` is a regex. For prefix tests, set the isolated `Config/options.json` `routePrefix` and matching `CNC_ROUTE_PREFIX` before startup/client launch; the v13 CLI prefix attempt was ignored. Restore the original setting afterward. Confirm the process/listener and startup options before launching clients. A shutdown lock can persist briefly after process exit; inspect process/port/lock age and wait for expiry rather than removing it or repeatedly restarting. Both servers are stopped and both prefixes restored to `null` at this checkpoint.

Record exact Foundry build, C&C version/commit, Core release/hash, socketlib version/hash, Reforged version/hash, browser/Node versions, port, world ID, and GM/player roles. Use distinct GM/player browser contexts.

Explicit Core audit cases cover assigned character with an uncontrolled synthetic candidate, default group destinations, multiple linked-token initiative, a published Core extender, stale payloads/mode refresh, and saved customization/reset. A registered alternate sheet without `requestWeaponRoll` exposes sheet access. These deliberately registered probes do not claim testing every third-party sheet/plugin. Source conformance remains distinct from browser evidence.

The generic harness remains `evidence/v14-acceptance.mjs`; extra cases are in `evidence/p6-remaining-cases.mjs`. `evidence/install-isolated-package.ps1` checks stopped servers, bounded paths/reparse points, exact ZIP/inventory and installed hashes. It replaces only known module files and has no live deployment target. The customization case restores Actor/user layout JSON, HUD position and lock state. A preceding independent comparison reproduces Core's close/reopen menu failure, then reloads before testing persistence/reset. This reload is explicit isolation, not a fix for the Core defect. Capability omission is a controlled adapter model with real installed factories/Core; no system file is removed.

The dev.5 right-click fault model is retained: temporarily hold/reject the public Item-sheet render promise, verify duplicate suppression and the caught error, restore its original property descriptor, then open the native sheet successfully without chat. This is separate from the normal native-sheet case. Its expected rejection is included in the 12 caught negative-case console entries per full run. Historical 2.0.5 prefix runs also had 14 resource-404 entries; current 2.0.6 requires none.

The optional resize diagnostic is separate from the 44-case suite: set `CNC_RESIZE_PROBE=1` and `CNC_CASE_FILTER='^diagnostic Core resize'` on an authorized ready server. It concurrently updates the fixture Actor's level through the GM and hovers groups through the owner, then restores the level. Unset both variables afterward. Historical/current reports retain installed Core `GroupResizer.resizeGroup` stacks; consult the current acceptance table for actual counts. Passing scenario assertions do not close this failure; no v13 resize reproduction is claimed unless explicitly recorded there.

Acceptance matrix:

Use [the refactor design](../Docs/DESIGN.md) for expected behavior, [plan phase P6](../Docs/IMPLEMENTATION-PLAN.md#p6--validate-the-packaged-module-in-real-foundry) for requirements, and [current coverage](../Docs/RUNTIME-COVERAGE.md) for evidence and remaining gates. Core close/reopen customization and concurrent-refresh resizing remain unresolved. C&C's former authorization/decoration defects require the explicit 2.0.6 regressions. Do not equate passing functional/comparison assertions with complete acceptance.

- Startup/reload/API registration, layout, token selection/deselection, multiple tokens, missing actors/items.
- Character/monster/unit support; containers and ordinary inventory.
- Explicit melee/thrown/propelled/dual modes, legacy fallback, finesse bonuses, targets, automatic/manual damage, critical settings.
- SIEGE configurable prime/secondary bases, challenge level, modifiers, success cards, cancelled dialogs.
- Prepared/unprepared spells, actor formula data, unchanged preparation counts, cancellation/errors.
- Features with/without formulas, blind defaults, private/self/public visibility, right-click item sheets, ownership.
- Combat-tracker initiative, monster stat clicks, lifecycle, sockets, player permissions, multi-client refresh.
- Console diagnostics, UI/Canvas screenshots or Playwright evidence, no unwanted writes after cancel or denial.

Node/double tests do not satisfy this matrix. Preserve failures without secrets and separate harness failures from module defects. Never use live-world data in CI. Add verified compatibility only after real runtime acceptance for that generation.
