# Token Action HUD C&C Reforged engineering instructions

## Scope and ownership

Active package: `F:\Projects\Foundry Development\Modules\token-action-hud-cnc-reforged`, ID `token-action-hud-cnc-reforged`, intended owner DT357. This root **is** the module Git repository. Parent guidance about a non-Git combined workspace applies only when a combined workspace is explicitly requested. Do not create a nested active module or a parent repository.

Read applicable ancestor instructions when available. Preserve the maintainer's senior engineer practices: surface assumptions before non-trivial implementation; give a small plan for multi-step work; stop and resolve conflicting requirements; challenge concrete problems; prefer simple code; limit changes to requested scope.

Before implementing, use:

```text
ASSUMPTIONS I'M MAKING:
1. ...
→ Correct me now or I'll proceed with these.

PLAN:
1. ... — why
→ Executing unless you redirect.
```

Write meaningful success tests before non-trivial new logic. Match existing style; avoid unrelated cleanup and speculative abstractions. Preserve comments and attribution. Identify code made unreachable by a change, list it, and ask before removing it. Report changes, deliberately untouched files, validation, and concerns. Prepare repeatable validation evidence for maintainer review; never claim that a review or test happened without evidence. An external review tool is optional and is not a completion gate unless the maintainer explicitly requests it.

## Source registry

| Path | Classification / contract |
| --- | --- |
| `module.json`, `module.js`, `styles/`, `RELEASE-NOTES.md` | Active module and packaged user-facing beta notes; own identity, tests, release lifecycle |
| `scripts/*.js`, `languages/` | Active integration factories, workflow adapter, and labels; package allowlist required |
| `scripts/*.mjs`, `scripts/*.ps1`, `test/`, `.github/` | Package tooling and tests; no deployment/publication side effects |
| `Docs/`, `Handoffs/` | Development records; read analysis/current handoff before changes |
| `References/castles-and-crusades` | Current system 2.0.6; pinned, reference-only |
| `References/token-action-hud-core` | Core 2.1.2 release commit; reference-only |
| `References/fvtt-token-action-hud-castles-and-crusades` | Original HUD 1.0.5; pristine comparison source |
| `References/provenance/` | Exact origins, commits, versions, selected hashes, published Core manifest snapshot |
| `Archive/References/castles-and-crusades-1.0.6` | Historical system; never the current target |
| `Archive/References/castles-and-crusades-2.0.5` | Previous target; preserved with original hashes/evidence |
| `Archive/Implementation/0.1.0-dev.0/module.js` | Exact pre-refactor module safety copy; no longer loaded; retain pending cleanup decision |
| `RuntimeTests/` | Disposable runtime data/evidence, separate v13/v14 installations/worlds |
| `dist/` | Generated package; only `release-files.json` entries |

No linked worktrees or other active packages exist here. Never edit/reformat reference checkouts, install dependencies in them, or use them as active packages. Refresh only at the maintainer's request; keep investigation sources pinned throughout a work item. Preserve historical originals until cleanup is explicitly approved.

## Architecture and compatibility

`module.js` registers once inside `tokenActionHudCoreApiReady`, publishes API family 2.1, and constructs Core subclass factories from `scripts/`. `cnc-workflows.js` isolates fixed installed-system imports and missing-request bridges. Foundry loads CSS through the manifest; the inherited diagnostic hook also loads/fetches it. Do not remove that hook as incidental cleanup.

Beta version 0.1.1-beta.1 retains the P0–P5 implementation against C&C 2.0.6 and Core 2.1.2. Exact tested Foundry builds are 13.351 and 14.368. The maintainer authorized preparation and then publication of this beta on October 21; it is published with known Core issues and reload guidance. This does not close stable P6/P7 acceptance. Read `Docs/PUBLICATION.md`, `Docs/BETA-RELEASE.md`, packaged `RELEASE-NOTES.md`, `Docs/COMPATIBILITY.md`, `Docs/DESIGN.md`, and current validation before changes or widening support. Verified compatibility remains absent.

Core may attach an uncontrolled scene token to an assigned Actor's actor-only HUD. Require a controlled selection for token context, initiative, and Core combat/visibility utilities; retain the assigned Actor for other actions. Default top-level containers are custom groups; their system children receive actions.

Prefer system-owned workflows. Weapon requests can use `actor.sheet.requestWeaponRoll(item, options)`; features can use `item.requestRoll(options)`. Spell effects and SIEGE need explicit integration decisions. Do not assume generic `item.roll()` casts a spell or invent an Actor roll API. Respect explicit `attackModes`, current visibility options, ownership, and blind defaults. Do not copy system automation merely to bypass a missing public API.

Version `module.json` and `package.json` together. Keep prerelease labeling until runtime acceptance. Dependency ranges describe reviewed baselines. Node tests alone never justify `compatibility.verified`.

## Git, paths, release safety

Before repository work, inspect absolute path, HEAD, branch, tracking, remotes, worktrees, and complete porcelain status. Preserve staged, unstaged, and untracked work. Never reset, clean, force-push, rewrite history, or silently switch the active branch. Use exact command-scoped `safe.directory` only if Windows ownership requires it.

`origin` is the intended DT357 destination; `upstream` retains FistanRaist's URL and history. Scaffolding does not authorize commits, publication, tags, releases, marketplace submission, secret use, or live deployment. Repository creation/visibility remain separate maintainer decisions.

Publication authorization — 2026-10-21: the maintainer explicitly requested creating public `DT357/token-action-hud-cnc-reforged`, committing/pushing the project, and publishing `v0.1.1-beta.1` as a GitHub prerelease using the prepared assets/notes. This supersedes the earlier preparation-only restriction for this publication. Preserve upstream history, excluded references/runtime data and the exact tested asset bytes. Do not promote stable/latest, submit to the marketplace or deploy to live worlds. Future releases remain separately scoped.

Tools resolve paths from their own locations; no sibling project or live Foundry path is a contract. Output stays in `dist/`, references/disposable data inside this project. Do not create speculative shared directories.

`release-files.json` is the allowlist. Exclude references, archives, runtime data, purchased content, backups, scratch, credentials, tests, and development docs. Preserve `LICENSE.txt` unless supplied an authorized correction. Core's license and system code/content boundaries are separate. Rulebooks, compendiums, art, and trademarks are not publication inputs. No rules PDFs were supplied.

Live deployment requires an authorized installation and exact module destination. Replace only that package, reject unexpected reparse points, verify authorized path boundaries, preserve worlds. Continuing implementation is not deployment authorization.

## Validation and continuity

Run `npm run check` for active source. Use `npm run verify:references`, `npm run test:conformance`, and `npm run test:compatibility` for pinned investigation. Passing legacy reproductions confirm defects; they do not assert Reforged correctness. Conformance uses actual helper implementations but no real Foundry clients. CI runs reference-independent checks only.

`npm run build` and Windows `npm run package:zip` produce a release-shaped **development** artifact. Verify ZIP contents/hashes, then perform real Foundry acceptance separately on v13/v14 using isolated disposable data. Record exact versions/builds, commits/hashes, browser/runtime, ports, GM/player roles. Cover lifecycle, token selection, targets, visibility, ownership, dialogs/cancellation, and `RuntimeTests/README.md`'s matrix.

Never test destructively against live worlds. Doubles do not verify UI/Canvas/socket/multi-client behavior. Keep failed evidence without secrets; distinguish harness and product failures. Record gates not run and why. Update current handoff, implementation plan, changelog, and validation record after material work. Never remove historical safety copies without explicit approval.
