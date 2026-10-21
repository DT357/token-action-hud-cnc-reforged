# Independent review packet — 0.1.0-dev.4

**Historical/optional material — superseded 2026-10-21.** The maintainer removed mandatory Claude/CLI review. This file is preserved for provenance; the requirements and pending reviewer questions below are historical, not current completion gates. Use [the current plan](../Docs/IMPLEMENTATION-PLAN.md) for active requirements and [the upstream-error handoff](../Docs/UPSTREAM-ERRORS.md) for dependency work. No review is claimed by removing its requirement.

Prepared 2026-10-05. Review has **not** occurred. No Claude executable or callable Claude integration was available in the current environment. Do not substitute these instructions or the author's checks for independent review.

Evidence update — 2026-10-20: read [runtime coverage](../Docs/RUNTIME-COVERAGE.md) and the latest validation entry for exact dev.4 runs. The 43-case suite separates 41 functional cases from two dependency-limitation comparisons. Assess the public weapon-dialog ownership gap, C&C's unprefixed decoration requests, Core's close/reopen menu failure and its concurrent-refresh resize error. The v14 default suite has three unhandled page errors despite 43 passing scenario assertions; a separate probe captures the matching Core stack. Green attribution comparisons do not resolve these concerns. No Claude review has taken place. The maintainer was asked how to provide it; a generic code-review tool is not evidence that Claude reviewed it.

## Scope and inputs

Read [project instructions](../AGENTS.md), [design](../Docs/DESIGN.md), [implementation plan](../Docs/IMPLEMENTATION-PLAN.md), [compatibility investigation](../Docs/COMPATIBILITY.md), [validation](../Docs/VALIDATION.md), and [runtime matrix](../RuntimeTests/README.md).

Review active `module.js`, `scripts/constants.js`, `system-manager.js`, `action-handler.js`, `roll-handler.js`, `cnc-workflows.js`, `languages/en.json`, manifest/version metadata, validator, allowlist, tests, and CI. Package inventory is `dist/package-inventory.json`. The root is the only active Git repository. All development changes are uncommitted; do not reset, clean, switch, or publish them.

Pinned dependencies and selected hashes: [source lock](../References/provenance/references.json). The original HUD and old monolith archive are comparison evidence only. Do not edit references to make tests pass or use historical C&C as the current target.

## Repeatable checks

```powershell
npm run check
npm run verify:references
npm run test:conformance
npm run test:compatibility
npm run package:zip
git diff --check
```

Expected current counts: 53 reference-independent active tests, 12 actual Core/system conformance tests, eight deliberate old-HUD reproductions, four clean pinned references, 20 syntax-checked JavaScript files, ten packaged runtime files. Node 22.23.2 and 24.15.0 active/conformance runs pass. Red/green logs are local under ignored `RuntimeTests/evidence/`; individual red failures and harness corrections are explained in the validation record. Current ZIP SHA-256: `53d3fd9eee6d3f7b9583bba561850ba9c9e61c6588824aad4b203997ff838cd7`; both disposable installations match all ten inventory hashes. The exact dev.3 ZIP/inventory is retained under `RuntimeTests/artifacts/`.

## Findings to actively seek

- Actual Core hook order, factory/context wiring, default groups, refresh, generic utilities, custom groups, and extenders. One primary Item action deliberately retains `item.id`; extra mode/damage actions have distinct IDs. Conformance exercises Core's real managers/layout/handlers and Item Macro extender; its small Foundry boundary supplies settings/documents without UI/Canvas/socket behavior.
- Actor-only assigned-character context with Core's uncontrolled linked/unlinked scene-token candidate: no initiative/token utilities, no token UUID in actor-only actions, no switch from world Actor to synthetic Actor. Loss of control before clicking rejects stale token-bound actions. Default containers are custom groups with system children, so Core routes actions/Item Macros into one child and leaves parent actions empty.
- Captured synthetic actor/token context, stale/deleted/moved Items, permission changes, modifier snapshots, independent pending actions, duplicate suppression, and rejection recovery. Core does not await the default dispatcher; every rejection must terminate inside it.
- Exact legal mode resolution and one public weapon request; no copied finesse/critical/damage logic and no HUD weapon damage. Item requests omit forced visibility to preserve blind defaults.
- Bridge parity with C&C sheet semantics: configured SIEGE bases and modifiers; actor-data spell damage and current targets; system card arguments; v13/v14 message options; monster save bonus and chat-only HD; unit generic formulas. No HUD preparation, HP, XP, resource, inventory, or effect writes.
- Actual installed system URLs including a configured route prefix, missing capabilities, alternate sheets, sheet fallback, and card/socket authority. Capability checks establish export availability, not semantic compatibility.
- Token-specific initiative in the active scene Combat, eligible existing IDs only, linked-token isolation, rerolls, missing/denied tokens, and active encounter changes during resolution. No implicit Combat/Combatant creation.
- Package/import/language completeness, unchanged attribution/license/styles, excluded reference/content/runtime data, and truthful support claims.
- Dev.4 fallback identity: with monster saves unavailable, Core must retain both Open Actor Sheet and the save-to-sheet shortcut. Active/Core red logs demonstrate the old collision; the runtime capability-omission case exercises installed factories and Core UI, not a physically removed system file.
- Core lifecycle: `module/applications/token-action-hud.mjs:203` guards root listeners with `_rootListenersAttached`; a new root after full close retains that flag. Reproduce through ordinary deselect/wait/reselect, compare initial and reopened menus, and distinguish a successful post-reload customization round trip from this unresolved failure. Do not patch pinned Core or bypass private listeners to make the test green.
- Core resize: inspect source `module/handlers/group-resizer.mjs:296` and `RuntimeTests/v14/evidence/acceptance-dev4-resize-parallel-probe.json`. It records the installed bundle's `GroupResizer.resizeGroup` stack after normal concurrent GM Actor updates/player hovers. The original v14 default's three errors lack stacks; the matching probe confirms runtime attribution. Diagnose refresh/nullability rather than suppressing page errors or calling clean functional assertions acceptance.

## Runtime prerequisite and evidence standard

Prepared copies: `RuntimeTests/v13/application`, `RuntimeTests/v14/application`, with separate `data` roots and exact released packages. The maintainer authorized the portable v14 application, its existing activation in both isolated roots, and a Playwright harness for concurrent roles. Real worlds are `cnc-reforged-<generation>-acceptance`; reports are under each generation's `evidence/`. Earlier failed attempts remain preserved. Verify named snapshots in runtime coverage before claiming acceptance; dependency failures and this independent review remain open. Record browser/runtime, world, settings, hashes, UI/cards, recipients, tracker changes, and socket behavior. Run one licensed server at a time.

The passive monster INT defect found in the GM runtime smoke is corrected in dev.3, with failing/green regression evidence. Assess `monsterINT.value` mapping and unchanged label/action identity. Blind rolls legitimately render `?` placeholders; test privacy by numeric/content visibility rather than absence of dice markup. C&C's damage application controls belong to the active GM; the owner's attack-card damage roll request is the actual system socket workflow. Do not demand unauthorized player HP controls or classify corrected harness expectations as module defects.

Public C&C weapon/Item dialogs have no adapter ownership callback. Observe revocation behavior and compare direct sheet requests before attributing a failure. Imported system helpers can also have internal asynchronous gaps; the adapter's own checks do not establish uninterrupted authorization inside dependency code.

Record reviewer identity/tool/date, reproduction, severity, affected file/line, and test evidence. Preserve failed evidence without secrets, distinguish harness failures from product defects, fix findings, and rerun affected checks. Only completed runtime evidence supports adding a verified Foundry build. Publication/live deployment remain separate actions.
