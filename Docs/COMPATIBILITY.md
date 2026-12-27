# Compatibility investigation — 2026-10-04

## 2026-12-26 — C&C 2.1.2 development build

Foundry compares the installed system version to the HUD’s system relationship. The development ZIP identifies itself as 2.1.2 even though the C&C source manifest still reads 2.1.1. Beta.2’s 2.1.1 maximum disabled the module. Local beta.3 supports 2.1.1 through 2.1.2. The development changes to SIEGE card titles and spell effects preserve the HUD’s existing calls. The Core and Foundry ranges are unchanged. See [validation](VALIDATION.md).

## 2026-12-22 — active compatibility target

0.1.1-beta.2 targets C&C **2.1.1** exactly, with Core API **2.1**. The [validation record](VALIDATION.md) covers the unmodified published system ZIP, Foundry 13.351 and 14.371. The [design update](DESIGN.md) lists changed workflow contracts. The pinned 2.0.6 checkout and earlier results below remain historical. No verified compatibility field has been added.

Current beta — **0.1.1-beta.1** retains dev.6 workflows and the exact C&C 2.0.6 / Core 2.1.2 basis below. The maintainer authorizes [beta preparation](BETA-RELEASE.md) with packaged known-issue/reload/version documentation; this is not stable P6/P7 acceptance or verified compatibility. Earlier investigation/results remain dated history.

Current baseline — 2026-10-21: the maintainer requested published **C&C 2.0.6**, commit `2f41879974cb483f2119da6d66439f5350dc5748`, for continued testing. Reforged **0.1.0-dev.6** delegates the same public API; the new system revalidates native weapon authorization and fixes relative stylesheet assets. [C&C 2.0.6 acceptance](CNC-2.0.6-ACCEPTANCE.md) records source changes, exact packaged runtime tests and remaining Core gates. The original 2.0.5 investigation below is retained as history; its checkout is now `Archive/References/castles-and-crusades-2.0.5`. Mandatory Claude/CLI review has been removed; older review requirements are superseded. No verified compatibility is claimed.

## Conclusion

Update — 2026-10-05: the investigation below characterizes the pristine original HUD. Reforged `0.1.0-dev.3` declares Core 2.1 and implements the planned workflows, with actor-only selection and default layout corrections verified through actual Core managers. Active tests and source conformance pass; Foundry world acceptance and independent review remain pending. See [current validation](VALIDATION.md) for the implementation evidence.

The original integration cannot register with Token Action HUD Core 2.1.x because it explicitly requires the **2.0 API family** and Core enforces an exact major/minor match. This is a deterministic startup blocker, independent of C&C actor data.

C&C 2.0.5 also exposes richer weapon modes and system-owned roll workflows that the HUD bypasses. Even with Core 2.0.x, several HUD actions can produce different results from current sheets. Most legacy data paths are retained; the evidence does **not** support a blanket claim that C&C renamed all fields or removed `Item.roll()`.

No maintainer error log or running Foundry world was supplied. These findings establish source contracts and reproducible legacy defects, rather than identifying an observed stack trace from a particular world. Foundry 13 with Core 2.0.x may still initialize this HUD; Foundry 14/current Core introduces the registration blocker plus message API concerns. Runtime verification remains necessary.

## Exact sources

| Source | Version/ref | Commit |
| --- | --- | --- |
| Original HUD | 1.0.5 / main | `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6` |
| Initial investigation C&C, now archived | 2.0.5 / v2.0.5 | `5a45943c1bef4be467073b0f083f52f2c8aac1e2` |
| Current C&C testing basis | 2.0.6 / v2.0.6 | `2f41879974cb483f2119da6d66439f5350dc5748` |
| Core release | 2.1.2 / 2.1.2 | `ec6457e91ddd928cca2c658191339a9524ec4bc1` |
| Historical C&C | 1.0.6 / v1.0.6 | `2c4b746e629442ea78d21ee49efbdf2a7e8a812f` |

All source checkouts are retained locally, clean and detached. [Provenance](../References/provenance/references.json) records origins, selected hashes, manifests, and roles. The Core source manifest says 2.1.0 although its published 2.1.2 manifest and release tag identify 2.1.2; this discrepancy is preserved as evidence. Historical C&C 1.0.6 is a comparison source, not proof of the exact system version used by the HUD author in 2025.

The [official C&C package listing](https://foundryvtt.com/packages/castles-and-crusades) lists 2.0.5 for Foundry 13–14. The [Core listing](https://foundryvtt.com/packages/token-action-hud-core) lists 2.1.2 for Foundry 13.351–14.x. Their compatibility claims are upstream claims, not verification of this fork.

## 1. Core registration is rejected

Original `module.js:965–967` registers `{ requiredCoreModuleVersion: "2.0", SystemManager: CnCSystemManager }`. Core's `module/core/utils.mjs:653` compares each specified major/minor/patch component for equality. `"2.0"` means 2.0.x, not 2.0 or later. Core's `module/main.mjs:32` returns before creating the system manager when this check fails.

The reproduction executes the actual pinned `Utils.isSystemModuleCompatible` implementation against the declaration read from the pristine HUD: 2.0.16 is accepted; 2.1.2 is rejected with the required-2.0.X notification. See [the original declaration](https://github.com/FistanRaist/fvtt-token-action-hud-castles-and-crusades/blob/ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6/module.js#L965) and [Core's guard](https://github.com/Larkinabout/fvtt-token-action-hud-core/blob/ec6457e91ddd928cca2c658191339a9524ec4bc1/module/core/utils.mjs#L653).

Core still exports `ActionHandler`, `RollHandler`, and `SystemManager`, and still fires `tokenActionHudCoreApiReady`. A removed hook or exported handler class is not the demonstrated cause. Changing the declaration to 2.1 is necessary for that API family, but requires subsequent contract/runtime testing.

## 2. Weapon range inference no longer reflects explicit modes

Original `module.js:245–267` infers melee/ranged/both from `range.value` text. Current `data-models.js:368` defines `attackModes`, and `scripts/roll-helpers.js:96–128` uses explicit `melee` plus `ranged: none | thrown | propelled`, falling back to legacy text only when explicit modes are absent.

Example reproduced: a weapon with range `30 ft` and `{ melee: true, ranged: "none" }` is melee-only according to the system helper, but the HUD emits a ranged action. The system's current [mode helper](https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades/-/blob/5a45943c1bef4be467073b0f083f52f2c8aac1e2/scripts/roll-helpers.js#L96) is authoritative for this behavior.

Original `module.js:737–753` also treats every inferred dual-mode weapon as thrown for STR damage. The reproduction shows `1d6 + 2` ranged damage for a dual-mode weapon explicitly marked propelled. Current `scripts/actor-sheet.js:1333–1366` adds STR for thrown ranged attacks, not propelled ones. The HUD additionally ignores finesse selection; this was already present in historical 1.0.6 sheet logic, so it is an older divergence rather than a newly removed API.

## 3. HUD rolls bypass current system workflows

The old HUD constructs `new Roll(...)` in its own handlers rather than delegating weapon and SIEGE actions. Current [actor sheet](https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades/-/blob/5a45943c1bef4be467073b0f083f52f2c8aac1e2/scripts/actor-sheet.js#L311) exposes `requestWeaponRoll(item, options)` for dialogs/cancellation and routes attacks through targeted hit/critical/damage card workflows (`1429–1466`). Current macro handling also delegates weapon rolls to this method.

The HUD always posts damage immediately after its attack roll when a damage formula exists. It does not inspect targets, hit results, critical configuration, or automatic-damage settings. It also posts an initiative die to chat without updating combat tracker initiative. These are behavioral gaps, not missing data fields.

Old SIEGE checks hardcode prime/secondary bases 12/18 (`module.js:662–677`). Current sheets read configurable bases, prompt for situational/challenge modifiers, and generate SIEGE result cards (`actor-sheet.js:85–90`, `1226–1240`, `1538–1567`). There is no general public Actor SIEGE method demonstrated by this source; choosing an integration entry point remains work to do.

## 4. Foundry 14 message visibility contract differs

The legacy HUD puts `rollMode` into the first `Roll.toMessage` argument everywhere. The [Foundry 14 API](https://foundryvtt.com/api/v14/classes/foundry.dice.Roll.html#toMessage) documents `messageMode` in the **second options argument**. Current C&C uses `getRollToMessageOptions`: `gmroll` becomes `{ messageMode: "gm" }` on v14, while v13 receives `{ rollMode: "gmroll" }` as options.

The reproduction captures the HUD's call and confirms no second options argument exists. This proves the wrong call shape; it does not measure resulting visibility in a real world. Private/blind/self behavior must be tested with GM/player contexts before support can be claimed. Historical 1.x system code also used old message-data placement, so part of this is inherited technical debt exposed by the newer baseline.

## 5. Features and spells have additional divergence

Current feature schema includes `defaultBlindRoll.value`; `scripts/item-roll-helpers.js` resolves this to blindroll. `TlgccItem.requestRoll(options)` supports the pre-roll workflow and `roll(options)` uses actor/item data and correct message options. The old feature handler bypasses both and uses the global mode. The reproduction confirms a blind-default feature uses the legacy global gmroll value instead.

Old spell effect handling constructs `new Roll(spelldmg.value)` without actor data (`module.js:772`) and decrements prepared count unconditionally after success (`777`). A formula such as `1d6 + @lvl` therefore receives no actor roll data from this call. The current sheet's spell damage path uses actor data, and the current README explicitly does not promise a complete spell-consumption cycle. The reproduction confirms missing roll data and the update call; real formula resolution/cancellation remain untested.

Generic `TlgccItem.roll()` still exists, but it processes `formula.value` or posts a description. It is not a universal spell-damage/casting API. Spell handling and whether preparation should be consumed are design decisions, not safe guesses to hide inside a compatibility patch.

## 6. Existing defects and incomplete coverage

These should be distinguished from the Core/system changes:

| Issue | Evidence and impact |
| --- | --- |
| Monster Move Speed click | Builder emits `moveSpeed` at old `module.js:568–571`, reading `system.move.value`; click handler later reads `system.moveSpeed.value` at `886`. Reproduces a TypeError even with valid movement data. |
| Unit coverage | Old build branches handle only character/monster (`110–130`). Unit selection emits no system groups. Units already existed in historical system source; this is a coverage gap. |
| Container inventory | Inventory filter accepts only item/armor (`306–308`); current schema includes containers. Scope must be decided. |
| Multiple selected tokens | It gathers actors/tokens, then returns when `this.actor` is absent (`91–104`), so the multi-token roll loop does not by itself ensure a built HUD. Needs real selection testing. |
| Orphan Number Appearing | Roll handler has a branch at `862`, but stat builder emits no matching action. `ICONS.number` is also unused. Both retained for a separate cleanup decision. |
| Duplicate CSS/diagnostics | Manifest loads CSS; init hook loads/fetches it again. Verbose logs remain. These do not explain the demonstrated Core version rejection. |
| Old manifest shape | Authors was an object; dependency minimum was outside `compatibility`. Reforged scaffold corrects metadata structure; it does not repair rolls. |

The inherited Move Speed and unit behaviors are executed by the legacy reproduction suite. Other rows are source observations; UI impact is not live-tested.

## Data paths and APIs that remain

Current `data-models.js` retains character `abilities.*.bonus`, `ccprimary`, `level.value`, `attackBonus.value`, `spellsPerLevel.value`; monster hit dice/saves/movement/stat wrappers; weapon `range.value`, `damage.value`, `bonusAb.value`; spell `prepared.value`, `spellLevel.value`, `spelldmg.value`; and feature `formula.value`. Item roll support and the Core readiness hook/classes remain.

ApplicationV2 sheet changes are substantial, but the original HUD does not wire itself into old jQuery sheet listeners. A sheet rewrite alone is not evidence of a direct initialization failure in this integration.

## Reproduction and next actions

```powershell
npm run verify:references
npm run test:compatibility
```

Eight passing tests mean eight characterized legacy behaviors were reproduced with doubles and actual pinned helper modules. They are deliberately separate from active scaffold tests. No Foundry runtime, UI/Canvas, socket, player-permission, or multi-client compatibility has been verified.

The initial investigation preserved runtime behavior apart from fork identity. Subsequent implementation follows [the implementation plan](IMPLEMENTATION-PLAN.md); P0–P5 code and Node/helper checks are present. Runtime acceptance and release assessment, including the recorded upstream failures, remain required before claiming a repaired release. External review is optional under the maintainer's October 21 direction.

Subsequent design work defines the proposed integration boundaries and action-coverage choices in [the refactor design](DESIGN.md). The expanded implementation plan turns those choices into phased tests and acceptance gates; no runtime fix is implied by either document.
