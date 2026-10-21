# Token Action HUD C&C Reforged

Fork of [FistanRaist's Token Action HUD Castles & Crusades](https://github.com/FistanRaist/fvtt-token-action-hud-castles-and-crusades), maintained at [DT357/token-action-hud-cnc-reforged](https://github.com/DT357/token-action-hud-cnc-reforged).

**Status: [beta 0.1.1-beta.1 published](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.1); known Core 2.1.2 issues remain.** The HUD registers with Core API 2.1 and delegates weapon/Item workflows to C&C 2.0.6. SIEGE, spell damage, monster, and unit actions use a small adapter around system helpers. Full stable acceptance remains open and the manifest makes no verified Foundry compatibility claim.

Read the packaged [beta release notes](RELEASE-NOTES.md) for exact tested versions, installation and known limitations. Core 2.1.2 can lose its customization menu after full HUD close/reopen and can throw resize errors during concurrent refresh on v14. Finish/cancel open dialogs, reload the affected client and reselect the token to recover; reload restores the menu in tested clients and is temporary layout-recovery guidance, not a permanent fix. [Beta preparation](Docs/BETA-RELEASE.md) records the exact artifact tests; [publication verification](Docs/PUBLICATION.md) records the public release, CI and download checks.

Install through Foundry's **Add-on Modules → Install Module → Manifest URL** using the [beta manifest](https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.1/module.json). Enable Token Action HUD Core and socketlib with Reforged in a C&C 2.0.6 world. This URL pins beta.1; it is not an automatically advancing beta channel.

Real tests use Foundry **13.351 / Node 22.23.2** and **14.368 / Node 24.15.0**, C&C **2.0.6**, Core **2.1.2**, socketlib **1.1.3**, and Edge **155.0.4283.62**, with concurrent GM/owner/non-owner clients on default/prefixed routes. See [current coverage](Docs/RUNTIME-COVERAGE.md), [the C&C 2.0.6 assessment](Docs/CNC-2.0.6-ACCEPTANCE.md) and [upstream errors](Docs/UPSTREAM-ERRORS.md) for historical failures and remaining stable gates. External review is optional.

Weapon modes appear as separate actions; attack cards and sheet controls handle weapon damage. Spell preparation stays manual and unprepared spells remain visible. Multiple selected tokens offer initiative and Core token utilities. Unmodified right-click opens Item sheets, awaiting the render so duplicate clicks and asynchronous failures stay guarded. Missing system capabilities expose sheet access.

Initiative and Core token utilities require controlled tokens. Initiative uses existing combatants in the active scene encounter. An actor-only HUD supports Item/check actions on the assigned Actor even when Core attaches an uncontrolled scene-token candidate; the HUD creates no encounter or combatant implicitly.

## Package and repository

| Directory | Kind / ID | Version | Git state | Ownership |
| --- | --- | --- | --- | --- |
| This repository root | Module / `token-action-hud-cnc-reforged` | `0.1.1-beta.1` | `main`, inherited upstream history retained | DT357 |

Canonical local path: `F:\Projects\Foundry Development\Modules\token-action-hud-cnc-reforged`.
This is a standalone module repository. C&C is a reference dependency; there is no active system package here.

Local Git configuration preserves upstream history at `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6`:

- `origin`: `https://github.com/DT357/token-action-hud-cnc-reforged.git` (public DT357 repository).
- `upstream`: `https://github.com/FistanRaist/fvtt-token-action-hud-castles-and-crusades.git`.
- `main` is the publication branch; `upstream` remains the original history/reference remote.

The maintainer-authorized public repository, source commit/push and `v0.1.1-beta.1` GitHub prerelease were published on 2026-10-21. The tagged source is `bfde1cca87899bf785068209facb3e3a48e55898`; subsequent documentation updates stay on `main`. Verification is recorded in [the publication record](Docs/PUBLICATION.md). No stable promotion, marketplace submission or live Foundry deployment was performed.

## Development baseline

| Component | Intended baseline | Verification status |
| --- | --- | --- |
| Foundry | 13.351+ and 14.x | Packaged 13.351/14.368 scenarios exercised; upstream acceptance failures remain |
| Castles & Crusades | 2.0.6 | Published package/source pinned; prior 2.0.5 preserved; no local system patch |
| Token Action HUD Core | 2.1.2 / API family 2.1 | Registration/extender tests pass; close/reopen customization failure remains |
| socketlib | v1.1.3 in disposable installations | Owner request → active GM damage workflow exercised on both builds |
| Node.js | 22+ | Active checks pass on 22.23.2 and 24.15.0; hosted Node 22 CI passed for the tagged source |

The system relationship selects 2.0.6 exactly to keep development tied to reviewed source and exclude the known 2.0.5 authorization defect. Widen it only after reviewing and testing another release.

## Structure

```text
module.json, module.js       Manifest and Core registration
styles/tah-cnc.css           Inherited styles
scripts/*.js                Action/roll handler factories and workflow adapter
scripts/*.mjs, *.ps1         Validation, reference verification, packaging
languages/                  Module-owned English labels
test/                       Active tests, Core/system conformance, legacy reproductions
Docs/                       Analysis, implementation plan, validation records
Handoffs/                   Continuity and optional review material
References/                 Current system, original HUD, Core source checkouts
References/provenance/      Reference lock and published Core manifest snapshot
Archive/References/         Historical C&C 1.0.6 source checkout
Archive/Implementation/     Exact pre-refactor runtime safety copy
RuntimeTests/               Disposable applications/data and runtime evidence
dist/                       Generated development package/ZIP; ignored
```

## Commands

No third-party Node dependencies or compilation are required. Run from the repository root:

```powershell
npm run check
npm run verify:references
npm run test:compatibility
npm run test:conformance
npm run build
npm run package:zip
```

`check` validates syntax, transitive runtime imports/assets, manifest/allowlist, and 56 active success tests, including required beta documentation. `verify:references` checks pinned commits, origins, clean checkouts, and selected hashes. `test:conformance` runs 13 tests against actual pinned system helpers and Core's managers, layout, handlers, and Item Macro extender. `test:compatibility` runs eight pristine-old-HUD defect reproductions. The last three commands require local references; none prove real client behavior.

`build` stages 11 allowlisted files, including user-facing release notes, under `dist/token-action-hud-cnc-reforged/` and writes a SHA-256 inventory. Windows `package:zip` creates `dist/token-action-hud-cnc-reforged.zip`, then checks its entry list and every file's bytes. `module.json` is at the ZIP root. Verified beta handoff assets are under `dist/beta/0.1.1-beta.1/`. Commands do not deploy or publish. Unexpected stale build files cause a failure instead of automatic deletion.

CI runs reference-independent checks and staging; Foundry and reference-dependent reproductions remain local. See [reference setup](References/README.md) for a fresh clone.

## Evidence and next work

- [Compatibility analysis](Docs/COMPATIBILITY.md): blockers, changed workflows, existing defects, code evidence.
- [Refactor design](Docs/DESIGN.md): system-owned weapon/Item workflows, mode actions, dialogs/cards, missing-request bridges, and explicit UX decisions.
- [Implementation plan](Docs/IMPLEMENTATION-PLAN.md): ordered P0–P7 phases, test-first changes, packaging, runtime acceptance, and final release assessment.
- [HUD readiness](Docs/HUD-READINESS.md): completed HUD deliverables, dev.5 regression fix, package audit and remaining dependency gates.
- [Beta release preparation](Docs/BETA-RELEASE.md): user-facing notes, known-issue exception, version ordering, exact artifact evidence and publication handoff.
- [C&C 2.0.6 acceptance](Docs/CNC-2.0.6-ACCEPTANCE.md): published-release provenance, changed contracts and current system regression results.
- [Upstream-error handoff](Docs/UPSTREAM-ERRORS.md): two C&C system defects and two separate HUD Core defects, with reproductions and evidence for the maintainer's update work.
- [Validation record](Docs/VALIDATION.md): results and gates not run.
- [Reference provenance](References/provenance/references.json): commits and hashes.
- [Handoff](Handoffs/CURRENT.md): current evidence and continuation instructions.
- [Runtime testing contract](RuntimeTests/README.md): isolated Foundry 13/14 evidence.

Retained originals are the pristine HUD in `References/` and historical system in `Archive/References/`. Reference sources, archives, runtime data, and development documentation are excluded from releases. No legacy workspace was moved or deleted.

## Credits and license

Original integration: FistanRaist. Reforged maintenance: DT357. Core remains a separate dependency maintained by Larkinabout and contributors.

The original [MIT license](LICENSE.txt) is retained byte-for-byte, including its placeholder copyright holder. No ownership correction is inferred. System/Core code, compendiums, rulebooks, and artwork are not bundled. References retain their own licenses; code licenses do not transfer rights to game content or product assets.
