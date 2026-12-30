# Token Action HUD C&C Reforged

Fork of [FistanRaist's Token Action HUD Castles & Crusades](https://github.com/FistanRaist/fvtt-token-action-hud-castles-and-crusades), maintained at [DT357/token-action-hud-cnc-reforged](https://github.com/DT357/token-action-hud-cnc-reforged).

**[0.1.1-beta.5](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.5)** supports Castles & Crusades 2.1.1 and 2.1.2. Foundry now shows the verified badge through 14.371. The minimum remains 13.351.

To install or upgrade from beta.4, go to **Foundry Setup → Add-on Modules → Install Module** and paste the [beta.5 manifest URL](https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.5/module.json). In **Manage Modules**, enable socketlib, Token Action HUD Core and Reforged. Disable the original Token Action HUD Castles & Crusades. See the [release notes](Docs/RELEASE-0.1.1-beta.5.md) and [validation record](Docs/VALIDATION.md).

**Saves** sits beside **Attributes** on the default character HUD. Choose an ability to open C&C’s saving throw dialog. **P** marks prime abilities. With a saved layout, use **Add Subgroup → Saves** under any heading. See [character saves](RELEASE-NOTES.md#character-saves) for details.

Tested with Token Action HUD Core 2.1.2 and socketlib 1.1.3. If you use C&C 2.0.6, stay on [beta.1](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.1).

Use the spell name to post a description. **Damage** uses the sheet’s caster level and target checks. Neither action consumes preparation. Unprepared spells stay visible. Use the character sheet to cast. SIEGE uses C&C’s level controls, bonuses, encumbrance, private outcomes and CK requests. A failed CK request stops without posting. Right-click an Item to open its sheet. The HUD rechecks access when a prompted Feature is confirmed.

The unlocked Edit menu returns when the HUD reopens. If Core 2.1.2 reports a `customWidth` error while the actor updates, select **Foundry VTT Dark Docked Left** under **Style** in Token Action HUD Core settings. This avoided the error in stress tests on both Foundry builds.

Initiative and Core token utilities require controlled tokens. Initiative uses existing combatants in the active scene encounter. An actor-only HUD supports Item/check actions on the assigned Actor even when Core attaches an uncontrolled scene-token candidate; the HUD creates no encounter or combatant implicitly.

## Package and repository

| Directory | Kind / ID | Version | Git state | Ownership |
| --- | --- | --- | --- | --- |
| This repository root | Module / `token-action-hud-cnc-reforged` | `0.1.1-beta.5` | `main`, inherited upstream history retained | DT357 |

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
| Foundry | 13.351 and 14.371 | See [validation](Docs/VALIDATION.md) for the exact local runs |
| Castles & Crusades | 2.1.1 through 2.1.2 | See [validation](Docs/VALIDATION.md) for the versions tested with each beta |
| Token Action HUD Core | 2.1.2 / API family 2.1 | Public group menu hook for TAH-01 |
| socketlib | 1.1.3 | Separate dependency |
| Node.js | 22.24.0 and 24.24.0 | Local test runtimes for v13 and v14 respectively |

The reference checkout remains at 2.0.6 for historical comparisons.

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
References/                 Pinned 2.0.6 system, original HUD, Core source checkouts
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

`check` validates syntax, transitive runtime imports/assets, manifest/allowlist, and 71 active tests, including required beta documentation. `verify:references` checks pinned commits, origins, clean checkouts, and selected hashes. `test:conformance` runs 13 tests against actual pinned system helpers and Core's managers, layout, handlers, and Item Macro extender. `test:compatibility` runs eight pristine-old-HUD defect reproductions. The last three commands require local references; none prove real client behavior.

`build` stages 11 allowlisted files, including user-facing release notes, under `dist/token-action-hud-cnc-reforged/` and writes a SHA-256 inventory. Windows `package:zip` creates `dist/token-action-hud-cnc-reforged.zip`, then checks its entry list and every file's bytes. `module.json` is at the ZIP root. Versioned beta assets are under `dist/beta/`. Commands do not deploy or publish. Unexpected stale build files cause a failure instead of automatic deletion.

CI runs reference-independent checks and staging; Foundry and reference-dependent reproductions remain local. See [reference setup](References/README.md) for a fresh clone.

## Evidence and next work

- [Compatibility analysis](Docs/COMPATIBILITY.md): blockers, changed workflows, existing defects, code evidence.
- [Refactor design](Docs/DESIGN.md): system-owned weapon/Item workflows, mode actions, dialogs/cards, missing-request bridges, and explicit UX decisions.
- [Implementation plan](Docs/IMPLEMENTATION-PLAN.md): ordered P0–P7 phases, test-first changes, packaging, runtime acceptance, and final release assessment.
- [HUD readiness](Docs/HUD-READINESS.md): completed HUD deliverables, dev.5 regression fix, package audit and remaining dependency gates.
- [Beta release preparation](Docs/BETA-RELEASE.md): user-facing notes, known-issue exception, version ordering, exact artifact evidence and publication handoff.
- [C&C 2.0.6 acceptance](Docs/CNC-2.0.6-ACCEPTANCE.md): published-release provenance, historical contracts and regression results.
- [Upstream-error handoff](Docs/UPSTREAM-ERRORS.md): two C&C system defects and two separate HUD Core defects, with reproductions and evidence for the maintainer's update work.
- [Validation record](Docs/VALIDATION.md): results and gates not run.
- [Reference provenance](References/provenance/references.json): commits and hashes.
- [Handoff](Handoffs/CURRENT.md): current evidence and continuation instructions.
- [Runtime testing contract](RuntimeTests/README.md): isolated Foundry 13/14 evidence.

Retained originals are the pristine HUD in `References/` and historical system in `Archive/References/`. Reference sources, archives, runtime data, and development documentation are excluded from releases. No legacy workspace was moved or deleted.

## Credits and license

Original integration: FistanRaist. Reforged maintenance: DT357. Core remains a separate dependency maintained by Larkinabout and contributors.

The original [MIT license](LICENSE.txt) is retained byte-for-byte, including its placeholder copyright holder. No ownership correction is inferred. System/Core code, compendiums, rulebooks, and artwork are not bundled. References retain their own licenses; code licenses do not transfer rights to game content or product assets.
