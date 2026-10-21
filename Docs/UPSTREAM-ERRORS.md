# Upstream errors found during C&C Reforged integration

Prepared **2026-10-21** for the maintainer's separate C&C system update thread. This document preserves the original failures; no local dependency fixes were developed here.

Current-baseline update — the maintainer subsequently requested published **C&C 2.0.6**. Its native authorization and stylesheet fixes are confirmed on isolated Foundry 13.351/14.368, default/prefixed routes, in [CNC-2.0.6-ACCEPTANCE.md](CNC-2.0.6-ACCEPTANCE.md). **CNC-01 and CNC-02 are closed for that exact tested baseline.** Core remains 2.1.2: **TAH-01 and TAH-02 remain open**, including current menu reproductions and five v14 resize errors. The reproductions, source lines and dev.4/dev.5 counts below describe **historical C&C 2.0.5 evidence**, not the current installed baseline. Historical failures are preserved; no local dependency patch or verified-compatibility waiver was made.

**Original routing:** CNC-01/CNC-02 belonged to C&C and are now fixed in the tested 2.0.6 release. TAH-01/TAH-02 belong to the separate **Token Action HUD Core** module and still need correction. They are included to prevent misattribution.

## Tested baseline and evidence location

Project root: `F:\Projects\Foundry Development\Modules\token-action-hud-cnc-reforged`.

| Component | Tested identity |
| --- | --- |
| Castles & Crusades | 2.0.5, commit `5a45943c1bef4be467073b0f083f52f2c8aac1e2` |
| Token Action HUD Core | Published 2.1.2, release commit `ec6457e91ddd928cca2c658191339a9524ec4bc1`; the source manifest still says 2.1.0 |
| Reforged adapter | Initial evidence: 0.1.0-dev.4; October 21 retest: 0.1.0-dev.5 |
| Foundry / Node | 13.351 / 22.23.2 and 14.368 / 24.15.0 |
| Browser / socketlib | Edge 155.0.4283.62 / socketlib v1.1.3 |
| Clients | Separate concurrent GM, owner-player and non-owner-player contexts |

Tests ran on October 20 in disposable synthetic worlds, with one Foundry server at a time. Source checkouts remain pinned and reference-only. See [source provenance](../References/provenance/references.json) and [runtime coverage](RUNTIME-COVERAGE.md). No live-world export or purchased content is needed to reproduce these failures.

Each build has named reports under `RuntimeTests/<generation>/evidence/`:

- `acceptance-dev4-default43.json`
- `acceptance-dev4-prefix43.json`

Each suite has 41 functional cases and two comparisons that deliberately record dependency limitations. **43 passing scenario assertions are not a clean acceptance result:** prefix runs contain decoration 404s; the v14 default run also contains three unhandled resize errors. Diagnostic reports below are separate from those suites and preserve failures without overwriting them.

Evidence links in this document resolve inside this project. Runtime reports/harnesses are ignored local development files, so a fresh repository clone will not contain them automatically.

Retest update — **2026-10-21**: the current dev.5 artifact has `acceptance-dev5-default44.json` and `acceptance-dev5-prefix44.json` in each generation's evidence folder. All 44 scenario assertions pass (42 functional cases plus two limitation comparisons), but the four dependency failures remain open. Ownership and Core-menu comparisons still reproduce on both builds/routes; each prefix report has 14 resource-404 console entries. V14 additionally records one default/two prefix unhandled `customWidth` errors with installed Core `GroupResizer.resizeGroup` stacks; both v13 runs have none. This confirms the failures survive the independent HUD sheet-promise fix. The original dev.4 evidence remains unchanged; see [current coverage](RUNTIME-COVERAGE.md) for precise attribution/counting limits.

## CNC-01 — Weapon request still posts after ownership is revoked in its dialog

**Owner:** C&C system. **Observed:** Foundry 13.351 and 14.368. **Impact:** violates confirmation-time authorization; a previously authorized owner can complete a pending weapon roll after losing ownership.

### Reproduction

1. In an isolated world, give a player Owner permission on a character with an embedded melee weapon. Use separate GM and player clients.
2. As that player, start the system's weapon request with its normal dialog. The tested public entry point is `actor.sheet.requestWeaponRoll(item, { attackType: "melee", skipDialog: false })`; the Reforged HUD calls that method too.
3. Leave the roll dialog open. From the GM client, revoke that player's Actor ownership and wait for the ownership update to reach the player.
4. Confirm the pending roll as the former owner.
5. Compare the newly created chat messages. Repeat once through the public system request directly, without a HUD action.

**Expected:** the cancelled or newly unauthorized request creates no roll/chat message and performs no document mutation.

**Actual:** both HUD delegation and the direct public system request create one attack message after revocation. The fixture comparison records formula `1d20 + 2 + 2` on both paths. Reforged-owned SIEGE/spell bridges reject the equivalent permission change; the public weapon request does not expose a callback where the adapter can insert that check.

### Source and evidence

- [Archived C&C 2.0.5 actor sheet](../Archive/References/castles-and-crusades-2.0.5/scripts/actor-sheet.js): `requestWeaponRoll` starts at line 311; lines 335–337 await the prompt and then execute the captured request. `#executeRollRequest` starts at line 1278; `#rollWeapon` starts at line 1429.
- [Direct comparison report](../RuntimeTests/v14/evidence/public-revocation-comparison.json).
- The case named `public weapon-dialog revocation is compared with the direct system request` appears in all four named dev.4 suites. Its passing status confirms attribution, not authorization acceptance.

### Repair and regression expectations

Keep the system-owned workflow. Revalidate current permission and the live Actor/embedded Item after the prompt and at any later asynchronous boundary before committing a message or mutation. Handle deleted/moved Items and obsolete weapon modes without silently choosing a different operation. Use the system's existing permission semantics for linked and synthetic Actors.

Test ownership retained/revoked, dialog cancellation, Item/Actor deletion, and Ctrl/skip-dialog paths. Retained-owner requests must preserve mode legality, finesse, situational modifiers, visibility, confirmation-time targets, system cards and socket authority without duplicate attack/damage messages.

The public `skipDialog` path accepts preselected `situationalModifier` and `rollMode`. An adapter could prompt first, but the native formula-preview builder is private. Omitting that preview would change the approved complete system workflow; copying the rules engine or calling private methods is not the requested fix.

Only weapon-request revocation was directly established here; do not present this report as proof that every other system request has the same defect. Auditing related request methods is reasonable follow-up in the system thread.

## CNC-02 — Root-absolute sheet decoration URLs fail under a Foundry route prefix

**Owner:** C&C system stylesheet. **Observed:** both builds' prefixed suites; independently reproduced by directly opening a system Item sheet on 14.368. **Impact:** missing sheet decoration and resource/console errors behind a configured URL prefix.

### Reproduction

1. Configure an isolated Foundry server's `routePrefix` as `cnc-acceptance`, then start it. In the prepared v13 setup the CLI prefix argument was ignored, so configure the isolated `Config/options.json` before startup and confirm the served URL.
2. Join through `http://127.0.0.1:<port>/cnc-acceptance/join`.
3. Open a C&C Item sheet directly, for example with the public `item.sheet.render(true)` method. No HUD action is needed.
4. Inspect network requests and browser console output.

**Expected:** decoration resources resolve beneath the configured prefix and load successfully.

**Actual:** the stylesheet requests these unprefixed paths, both returning 404:

```text
/systems/castles-and-crusades/assets/tlg_watermark.webp
/ui/parchment.jpg
```

Each complete dev.4 prefix suite records 14 failed decoration requests; these are repeated requests for the two paths, not 14 different missing assets. Adapter imports and system dialogs/cards still work through the prefix.

### Source and evidence

- [Archived C&C 2.0.5 stylesheet](../Archive/References/castles-and-crusades-2.0.5/styles/castles_crusades.css): lines 283–284, 2035 and 2219–2220 contain the root-absolute URLs.
- [Direct system-sheet resource report](../RuntimeTests/v14/evidence/prefix-resource-direct-system-20261020.json).
- [HUD resource report](../RuntimeTests/v14/evidence/prefix-resource-hud-20261020.json).
- `RuntimeTests/evidence/prefix-system-sheet-20261020.mjs` and `v14-20261020-direct-sheet-resources.txt` provide the direct-sheet diagnostic and its output.

### Repair and regression expectations

Resolve the existing assets relative to their stylesheet or through a prefix-aware route mechanism. Account separately for the system-owned watermark and Foundry-owned parchment. Preserve the current appearance; do not remove decoration or copy external content into the module to silence the errors.

Test a direct system sheet and HUD-driven sheets/dialogs under both empty and nonempty prefixes on v13/v14. Confirm resource URLs/statuses, visible backgrounds and no extra decoration 404s. Keep the system's normal styles and unrelated diagnostics intact.

## TAH-01 — Customization menu disappears after full HUD close/reopen

**Owner:** Token Action HUD Core 2.1.2, not C&C. **Observed:** all four named dev.4 suites on both builds/routes. **Impact:** ordinary selection changes can remove the Edit context menu until the client reloads.

### Reproduction and result

1. As GM, select a token and unlock the HUD. Right-click the Features group header and confirm that Edit is available.
2. Lock the HUD, deselect all tokens and wait until the HUD has fully closed and its root element is disconnected.
3. Select the token again, unlock the reopened HUD and right-click Features.

The new root has no customization menu although customization and unlocked state are enabled. Captured state:

```json
{
  "rootChanged": true,
  "rootListenersMarkedAttached": true,
  "unlocked": true,
  "customizationEnabled": true,
  "menuPresent": false
}
```

Reload restores the menu. A separate saved-layout/edit/reload/reset case passes after that reload; this does not fix close/reopen behavior.

### Source, evidence and closure

- [Core HUD application](../References/token-action-hud-core/module/applications/token-action-hud.mjs): `_onRender` lines 203–205 guard listener attachment with `_rootListenersAttached`; `#attachRootListeners` starts at line 324; `#close` starts at line 2009.
- [Isolated lifecycle report](../RuntimeTests/v14/evidence/acceptance-dev4-core-lifecycle-prefix.json).
- The full-suite case is `Core context menu is compared before and after its HUD closes and reopens`.

The attachment flag survives while the DOM root changes. A Core fix should attach listeners once per actual root, including after full close, without duplicating listeners on ordinary renders. Recheck menu selection, saved customization/reset and repeated close/reopen on both builds. Do not add private Core flag resets to the C&C system or Reforged adapter.

## TAH-02 — Resize throws when group settings disappear during refresh

**Owner:** Token Action HUD Core 2.1.2, not C&C. **Observed:** Foundry 14.368; no v13 resize reproduction is claimed. **Impact:** unhandled owner-client browser errors during concurrent Actor refresh and group hover.

### Reproduction and result

1. Use separate GM and owner-player clients with the owner controlling the fixture character token.
2. While the GM repeatedly updates that Actor's level, have the owner hover Combat, Features and Spells repeatedly.
3. Capture unhandled browser errors and their stacks; restore the original level afterward.

The recorded focused probe uses 80 GM Actor updates concurrent with 40 owner hover cycles. It reproduces:

```text
TypeError: Cannot read properties of null (reading 'customWidth')
    at #D (.../modules/token-action-hud-core/dist/token-action-hud-core.min.mjs:1:56979)
    at async GroupResizer.resizeGroup (.../modules/token-action-hud-core/dist/token-action-hud-core.min.mjs:1:53339)
```

The v14 default suite also contains three matching unhandled errors, temporally labeled finesse/direct-request (one) and malformed-spell (two). Those original events retained messages without stacks. Repeating just those two cases did not reproduce the error; the concurrent probe supplies the actual installed-Core stack. A prior less-concurrent probe was clean. Do not infer determinism or erase the original failures after a clean rerun.

### Source, evidence and closure

- [Core resizer](../References/token-action-hud-core/module/handlers/group-resizer.mjs): lines 295–296 obtain group settings and unconditionally read `groupSettings.customWidth`.
- [Core group handler](../References/token-action-hud-core/module/handlers/group-handler.mjs): `getGroupSettings` at line 365 returns null when a group is absent.
- [Concurrent probe report and stack](../RuntimeTests/v14/evidence/acceptance-dev4-resize-parallel-probe.json).
- `RuntimeTests/evidence/p6-dev4-v14-parallel-resize-probe.txt` is the probe output.

A Core repair should handle stale/disconnected DOM and missing groups across asynchronous resize steps without losing valid groups or producing unhandled rejections. Merely swallowing the error is insufficient evidence of correct layout. Recheck concurrent refresh/hover, ordinary resizing, customization and affected roll scenarios; extend testing to v13 before claiming a fix there.

## Reusing the local evidence

The approved harness is `RuntimeTests/evidence/v14-acceptance.mjs`; extra cases are in `RuntimeTests/evidence/p6-remaining-cases.mjs`. Despite the filename, it supports both generations through `CNC_FOUNDRY_GENERATION=v13|v14`. `CNC_ROUTE_PREFIX` must match the already-configured isolated server. `CNC_CASE_FILTER` selects a case by regex.

For TAH-02 only, set `CNC_RESIZE_PROBE=1` and `CNC_CASE_FILTER='^diagnostic Core resize'`. That diagnostic is outside the current 44-case suite (historically 43 in dev.4). Unset the probe/filter variables afterward. Run only against a ready authorized disposable world and one licensed server at a time; this document does not authorize production testing or copying activation material.

When the separate system work supplies a corrected build, record its commit, version and installed hashes, retain these failing reports, then rerun CNC-01/CNC-02 on both builds/routes and the relevant weapon/card/visibility regressions. Core fixes require their own identified build and TAH-01/TAH-02 retests. Until then, the defects are handed off, not resolved, and verified compatibility is not claimed.
