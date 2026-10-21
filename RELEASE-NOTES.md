# Token Action HUD C&C Reforged 0.1.1-beta.1

**Beta release — known Token Action HUD Core 2.1.2 issues.** This package provides HUD shortcuts into Castles & Crusades system workflows. Full stable-release acceptance remains open; this beta does not claim verified Foundry compatibility.

## Tested versions

| Component | Tested version |
| --- | --- |
| Reforged | 0.1.1-beta.1 |
| Castles & Crusades system | 2.0.6 |
| Token Action HUD Core | 2.1.2, API family 2.1 |
| socketlib | 1.1.3 |
| Foundry VTT | 13.351 and 14.368 |
| Server Node.js | 22.23.2 with Foundry 13; 24.15.0 with Foundry 14 |
| Browser | Microsoft Edge 155.0.4283.62 |
| Test contexts | Separate concurrent GM, owner-player and non-owner-player clients |
| Routes | Default path and `cnc-acceptance` prefix |

These are the exact tested builds. They do not establish support for every other Foundry build, browser, third-party sheet or module combination. Tested dependency source commits: C&C `2f41879974cb483f2119da6d66439f5350dc5748`; Core `ec6457e91ddd928cca2c658191339a9524ec4bc1`. Core's published release is 2.1.2 even though that source commit's manifest says 2.1.0.

## Included workflows

- System-owned weapon mode requests, native attack/damage cards and damage controls.
- Features and inventory through public Item requests, including blind defaults.
- System-helper SIEGE checks, spell damage, monster saves/Hit Dice and unit rolls.
- Read-only spell preparation; unprepared spells remain visible. Preparation and weapon damage are managed through system sheets/cards.
- Single-Actor item/check actions; multiple-token initiative and Core utilities. Initiative uses existing combatants and does not create an encounter implicitly.
- Right-click Item sheets, ownership/context checks, caught asynchronous errors and pending duplicate suppression.

C&C 2.0.6 fixes the prior native weapon-dialog ownership gap and prefixed sheet-decoration paths. Those regressions are retained alongside ordinary authorized workflows. The HUD does not bundle or patch C&C, Core or socketlib.

## Known Core 2.1.2 issues

### TAH-01: customization menu disappears after HUD close/reopen

After the HUD fully closes and reopens, its Edit context menu may be unavailable even when customization is enabled and the HUD is unlocked. This was reproduced on both tested Foundry generations. Core retains its listener-attached flag after replacing the HUD root.

**Workaround:** finish or cancel any open roll dialog, then reload the affected Foundry browser client (for example, F5). Select the token again, unlock the HUD and retry customization. A reload restores the menu in the tested clients. Reopening alone may not restore it. This workaround is not a fix, and the issue can recur after another full close/reopen.

### TAH-02: resize error during concurrent refresh

On Foundry 14.368, Actor updates while a player hovers HUD groups can produce an unhandled Core `GroupResizer.resizeGroup` error reading `customWidth` from null. This can interrupt a resize or layout refresh. Passing gameplay assertions do not make this error harmless. It was not reproduced in the recorded Foundry 13.351 suites.

**Recovery:** if the HUD becomes visually stale or resizing stops responding, finish or cancel an open roll dialog and reload the affected client, then reselect the token. Reload is temporary recovery guidance; it is not a proven prevention or permanent fix for this race. No private Core flag reset or resizer patch is included.

The tested weapon, SIEGE, spell, card, visibility and socket workflows passed their scenario assertions despite these known UI failures. No incorrect rolls or data loss caused by these two defects were observed in those tests; this is not a guarantee beyond the tested cases.

## Installation and feedback

Install C&C 2.0.6, Core 2.1.2 and socketlib 1.1.3, then install/enable `token-action-hud-cnc-reforged` in a disposable world or a backed-up campaign. Disable the old C&C Token Action HUD integration in that world. Keep Core and the Reforged integration enabled together. A warning about unverified Foundry compatibility is expected for this beta.

For a manual local installation, extract the module ZIP into `Data/modules/token-action-hud-cnc-reforged/` so `module.json` is directly inside that directory. Restart/reload Foundry as appropriate and enable the module in the world. Release URLs become usable only after the maintainer publishes the prepared assets; this document does not assert that a GitHub release exists.

When reporting a problem, include the exact Foundry/C&C/Core/Reforged/socketlib versions, GM/player role, token type/selection, reproduction steps, route prefix and relevant console stack. Distinguish the known Core failures above from a new Reforged workflow failure. Do not include license keys, passwords or private campaign data.

## Validation scope and version updates

The beta retains the dev.6 gameplay implementation. Its own installed-artifact checks and exact browser results are recorded separately in the repository's beta validation record. Earlier dev.6 results remain historical evidence and are not relabeled as tests of this ZIP. Scenario assertions and known dependency-failure comparisons are reported separately; stable P6/P7 sign-off remains open for Core fixes.

Foundry 13/14 compare version segments differently from semantic-version prerelease ordering. `0.1.1-beta.1` was chosen to compare newer than `0.1.0-dev.6`. A later stable version must also compare newer in both tested Foundry versions, for example `0.1.2`; do not rely on `0.1.1` being considered newer than this beta. Future beta update-channel/release publication is a maintainer action.

Original integration by FistanRaist; Reforged maintenance by DT357. The original `LICENSE.txt` and inherited styles are retained. System/Core software and game content remain separate dependencies.
