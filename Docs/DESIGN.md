# Token Action HUD C&C Reforged: refactor design

## 2026-12-22 — workflow changes for 0.1.1-beta.2

These C&C 2.1.1 contracts supersede the corresponding 2.0.6 implementation notes below.

- Use the exported SIEGE builder with prepared encumbrance before and after prompting. Supply the whole preview and bonus rows. Recheck the captured actor and token, forward the entire confirmed check to the system card, and route private player requests through `askKeeper`. A failed CK request stops with a warning. The sheet offers an optional raw fallback.
- Resolve weapon fallback through `equipment-rules.js`. Group spells by `system.spell.spelllevel` first. Use `requestSpellCast(item, { descriptionOnly: true })` for the primary button. Use `actor.sheet.requestDamageRoll` for damage, including Ctrl, caster level overrides and stale formula checks. Missing capabilities expose sheet shortcuts.
- Prompt formula Items from their system request, validate ownership, token, type, formula and default visibility again, then pass the chosen options to the current Item. Direct quick and description-only non-spell requests stay native.
- For Core 2.1.2 only, a full HUD close arms a public group menu hook. On replacement containers, use Foundry’s ContextMenu with Core’s entries and the generation-specific callback convention. Check the current root, unlocked state and customization setting at open time. No private Core state is modified.

Date: 2026-10-04; implementation update: 2026-10-21. Status: P0–P5 implementation retained in **0.1.1-beta.1**. The maintainer authorized [beta preparation](BETA-RELEASE.md) with disclosed Core 2.1.2 issues and reload guidance; stable P6/P7 acceptance remains open. [HUD readiness](HUD-READINESS.md), [C&C 2.0.6 acceptance](CNC-2.0.6-ACCEPTANCE.md) and [runtime coverage](RUNTIME-COVERAGE.md) retain source and real-client evidence. External review is optional. This document defines the intended behavior and integration contracts.

Decision update: on 2026-10-05, the maintainer accepted the three product defaults below. The development implementation follows them.

The HUD should offer shortcuts into Castles & Crusades, with the same dialogs, weapon rules, visibility, and chat actions as its sheets. The system owns combat resolution and game rules; Core owns HUD rendering and customization; Reforged owns action discovery, context validation, and dispatch. Where C&C lacks a public request method, one small adapter connects its exported helpers and matches the sheet's behavior.

Read [the compatibility investigation](COMPATIBILITY.md), [implementation plan](IMPLEMENTATION-PLAN.md), and [runtime testing contract](../RuntimeTests/README.md) with this design.

## 1. Baseline and success criteria

| Component | Reviewed baseline | Constraint |
| --- | --- | --- |
| Reforged | `0.1.1-beta.1`, based on inherited HUD 1.0.5 | Dev.6 workflow behavior plus packaged beta notes/metadata; known Core failures disclosed; stable acceptance remains open |
| C&C | 2.0.6 / `2f41879974cb483f2119da6d66439f5350dc5748` | Exact development target; native authorization revalidation; exported file paths remain version-sensitive |
| HUD Core | Release 2.1.2 / `ec6457e91ddd928cca2c658191339a9524ec4bc1` | Declare API family `2.1`; its source manifest still says 2.1.0 |
| Foundry | 13.351+ and 14.x | Separate acceptance on exact builds; no verified support yet |

Reference paths, hashes, origins, and the published Core manifest are locked in [provenance](../References/provenance/references.json). Keep these checkouts unchanged. A later release is a new review target, not an automatic extension of this design.

Success means:

- The adapter registers with Core 2.1 and builds usable character, monster, and unit actions.
- A weapon click calls the system weapon request once, with the chosen legal mode. It creates no additional HUD attack or damage roll.
- Features use the system Item request, including blind defaults. Spell description and damage remain separate operations.
- SIEGE uses configured challenge bases, the system pre-roll dialog, and its SIEGE result card. Spell damage uses its targeted damage cards when targets exist.
- Cancellation adds no HUD chat message or actor/item update. Permission failures and stale actions never fall back to an ad hoc roll.
- Initiative updates only the intended existing combatants. Normal system changes refresh through Core.
- Both Foundry generations pass real GM/player acceptance using the packaged module. Doubles establish contracts, not runtime support.

## 2. Product decisions for the first implementation

The maintainer confirmed these requirements on 2026-10-05:

- No separate weapon-damage button initially; use system attack cards and sheet damage controls.
- Keep spell preparation manual, display prepared counts without decrementing them, and show unprepared spells.
- For multiple selected tokens, offer initiative and token utilities only; attacks, spells, and SIEGE checks require a single-actor context.

The table records these confirmed defaults alongside the remaining proposed design choices.

| Decision | Selected behavior | Reason |
| --- | --- | --- |
| Weapon modes | Separate Melee, Thrown, or Ranged actions according to the system mode helper | Mode selection is visible and unambiguous |
| Weapon damage | Attack delegates its complete workflow; no separate HUD weapon damage button initially | Standalone damage has no public request method and would require duplicating mode/finesse formulas; sheet access remains available |
| Spells | Show all embedded spells by level; primary action posts the system Item description/formula; separate Damage action when `spelldmg.value` is nonempty | Matches the sheet's separate item and damage controls |
| Preparation | Read-only prepared count; zero prepared does not hide or block a spell | The sheet handles preparation manually; the HUD must not invent consumption or casting eligibility |
| Inventory | Item, armor, and container description actions; show carry/equipped state where useful | Access does not mutate equipment, quantities, or containment |
| Weapons carried unequipped | Remain available, with state information | Avoid an unsupported new eligibility rule; legal modes still control attacks |
| Units | Main/formation attack and damage, numeric morale, available embedded items, and read-only stats | Covers the actual actor type through its current generic sheet roll behavior |
| Multiple tokens | Core utilities plus explicit initiative for eligible selected combatants; system item/check actions require one actor | Avoid a cascade of dialogs, ambiguous item matching, and implicit batch spell use |
| Monster stats | Display current values; informational clicks open the actor sheet | Movement/stat inspection should not post fabricated rolls or noisy chat |
| Monster Hit Dice | Retain a clearly labeled chat-only dice action using the system formula helper | Does not generate/reset HP, XP, or token initialization flags |
| Migration | Fresh Reforged identity; retain familiar group IDs; no automatic import of old HUD settings | Does not rewrite legacy module/Core user data |

The old monolith, including orphan Number Appearing dispatch and its unused icon, is preserved unchanged in `Archive/Implementation/0.1.0-dev.0/module.js`. It is no longer loaded. Its retention/removal decision was requested; preserve it until answered. Duplicate CSS diagnostics remain active and unchanged. No original reference source was removed.

## 3. Architecture and lifecycle

Use plain browser ES modules, JSDoc, and the existing Node test runner. No bundler, framework, generic adapter registry, event bus, or new socket service is needed.

```mermaid
flowchart LR
    Core[HUD Core selection and rendering] --> Builder[Reforged action builder]
    Builder --> Click[Reforged click dispatcher]
    Click --> Adapter[C&C workflow adapter]
    Adapter --> Requests[System sheet and Item requests]
    Adapter --> Helpers[System exported workflow helpers]
    Requests --> Chat[System dialogs and chat cards]
    Helpers --> Chat
    Chat --> System[System card handlers and socket authority]
```

| Implemented file | Responsibility |
| --- | --- |
| `module.js` | Existing entry point; Core readiness, API publication, one-time registration; retain unrelated diagnostic hook |
| `scripts/constants.js` | Module ID, API family, group IDs, permitted action kinds, and payload version |
| `scripts/system-manager.js` | Core subclass factory; handler construction, defaults, and module-owned presentation settings if needed |
| `scripts/action-handler.js` | Core subclass factory; read actor/item state and build actions; no rolls or writes |
| `scripts/roll-handler.js` | Core subclass factory; validate click context, right-click handling, dispatch, pending-action guard, and caught errors |
| `scripts/cnc-workflows.js` | System imports, capability detection, direct delegation, and the few missing-request bridges |
| `languages/en.json` | New module-owned labels and actionable notifications; reuse existing system labels where appropriate |

The split earns its cost by separating testable action discovery from asynchronous workflows and isolating all system file imports. Keep each file concrete; introduce another module only when its responsibility becomes substantial. Existing `.mjs` packaging tools stay development-only.

1. Listen to `tokenActionHudCoreApiReady`; its argument supplies the Core classes. Create subclasses through factories after the API exists, rather than reading a global Core API during module evaluation.
2. At this readiness stage, load the fixed system import URLs and check named exports. Cache each import promise once. Settle imports independently so failure of a SIEGE helper does not disable public Item or weapon requests.
3. Publish `module.api` with `requiredCoreModuleVersion: "2.1"` and the SystemManager; emit `tokenActionHudSystemReady` once after the adapter capability state is established. Catch initialization failures inside the hook callback: Foundry hooks do not await callback promises.
4. Let Core construct handlers and attach `hudManager`, group/data handlers, and extenders. Test against these contracts instead of overriding Core context getters or replacing its selection.
5. Use Core's update/control/item/combat hooks. Do not add duplicate global refresh hooks or poll the world. A capability failure exposes a sheet shortcut and one useful diagnostic, rather than repeatedly logging on every build.

Include Core's `token` group in defaults so its Add/Remove Combat and GM visibility utilities appear. Keep `attributes`, `combat`, `inventory`, `features`, `monsterStats`, `cantrips`, and `level1`–`level9`; add `unitStats`. Preserve customization and extension paths through Core APIs. Avoid a world migration merely to initialize new defaults; test existing Reforged layouts and explain Core's layout reset/add-group controls if needed.

## 4. Integration contracts and permitted imports

Public request methods are the preferred boundary. Exported helper modules are a controlled bridge for 2.0.6, not a promise that their paths/signatures will remain stable.

All system paths below are relative to `systems/castles-and-crusades/`. Resolve runtime import URLs with `foundry.utils.getRoute` so installations using a route prefix work; do not hardcode an origin-root URL. They are imported from the installed system at runtime, never copied into the release. The route helper includes configured prefixes in [Foundry 13](https://foundryvtt.com/api/v13/functions/foundry.utils.getRoute.html) and [Foundry 14](https://foundryvtt.com/api/v14/functions/foundry.utils.getRoute.html).

| Entry point | Use | Source evidence in pinned system |
| --- | --- | --- |
| `actor.sheet.requestWeaponRoll(item, { attackType, skipDialog })` | Complete weapon request; `attackType` is `melee` or `ranged` | [`scripts/actor-sheet.js`](../References/castles-and-crusades/scripts/actor-sheet.js), public method at 311; execution at 1429 |
| `item.requestRoll({ skipDialog })` | Feature, inventory, and spell primary Item requests; omit `rollMode` to preserve system defaults | [`castles_crusades.js`](../References/castles-and-crusades/castles_crusades.js), 228–260 |
| `scripts/roll-helpers.js`: `getWeaponAttackModes`, `buildBonusRollFormula`, `appendRollFormulaModifier` | Legal weapon modes, unit formulas, simple bridge modifier composition | [Helper source](../References/castles-and-crusades/scripts/roll-helpers.js), 74–123 |
| `castles_crusades.js`: `determineLegacyWeaponAttackType`, `createDamageChatCard` | Pass the actual legacy resolver to mode helper; pass the system card creator to spell damage workflow | [Root source](../References/castles-and-crusades/castles_crusades.js), 595 and 640 |
| `scripts/roll-workflow.js`: `promptRollWorkflowOptions` | System pre-roll dialog for bridge actions | [Dialog source](../References/castles-and-crusades/scripts/roll-workflow.js), 37 |
| `scripts/actor-siege-workflow.js`: `createSiegeCheckChatCard` | System owns challenge class, outcome, formatting, and visibility | [SIEGE source](../References/castles-and-crusades/scripts/actor-siege-workflow.js), 47 |
| `scripts/actor-combat-workflow.js`: `postTargetedDamageCards` | Spell damage against current targets | [Combat source](../References/castles-and-crusades/scripts/actor-combat-workflow.js), 233 |
| `scripts/roll-mode-helpers.js`: `getRollToMessageOptions` | Generation-aware options for bridge `Roll.toMessage` calls | [Visibility source](../References/castles-and-crusades/scripts/roll-mode-helpers.js), 77 |
| `scripts/monster-token-initialization.js`: `buildMonsterHitPointFormula` | Validate/build the retained Hit Dice chat formula only | [Formula source](../References/castles-and-crusades/scripts/monster-token-initialization.js), 10 |

Import the root system module through its ordinary URL so Foundry's existing ES module instance is reused. Do not add cache-busting URLs, rerun system initialization, call token initialization, or bind system chat listeners. Dialog helpers capture Foundry application APIs during evaluation; do not import them prematurely from a Node test or pre-initialization lifecycle.

The adapter exposes concrete operations: weapon modes, weapon request, Item request, SIEGE request, spell damage request, monster save/Hit Dice request, and unit roll request. Inject its import loader and small runtime dependencies in tests. There is no fallback rules engine.

If an alternate sheet lacks `requestWeaponRoll`, expose Open Sheet and explain that weapon requests need a compatible sheet. Do not instantiate a hidden official sheet, simulate DOM clicks, access private methods, or silently switch to `item.roll()`. `game.tlgcc` exposes limited classes/macros, not a general Actor SIEGE API. If future system APIs cover the bridges, replace their internals behind this adapter after contract review.

## 5. Actions and workflow behavior

### Weapons

Call `getWeaponAttackModes(item, { determineLegacyWeaponAttackType })`. A nonempty explicit configuration wins over name/range inference. In 2.0.6, all-false/`none` modes still mean **legacy fallback**, not a disabled weapon; preserve that exact behavior. Dual-mode weapons get distinct IDs. Thrown and propelled both dispatch `attackType: "ranged"`; their displayed labels differ and the system reads the actual ranged mode.

Recheck available modes at click time. Reject a stale action whose mode is no longer legal, because the public sheet request otherwise substitutes an available mode. Pass the live embedded Item and chosen attack type. Normal click uses the system dialog; Ctrl skips it with system defaults. Do not pass a HUD-calculated attack bonus, damage formula, critical result, target AC, or automatic-damage override.

The system handles STR/DEX/finesse, BtH, weapon bonus, targeting, critical settings, natural 1/20 rules, and manual/automatic damage. With targets it creates its attack result/damage cards. Without targets its current workflow posts an attack roll; the HUD must not append unconditional damage. Card buttons, target HP changes, repeated-damage prevention, GM delegation, and socket authority remain system-owned. Tests must prove one delegation, not reproduce those combat formulas in Reforged.

### Features, inventory, and spell primary actions

Resolve embedded Items by ID, then call `item.requestRoll()`, optionally passing `skipDialog` for Ctrl. Do not force the global roll mode: a feature's `defaultBlindRoll.value` must remain effective. Formula-bearing Items use the system request dialog and actor/item roll data; Items without a formula post the system description directly. A spell's primary action is labeled for its description/request, not presented as complete automated casting, saving throws, effects, or resource consumption.

Normal unmodified right-click uses Core's `isRenderItem()` and awaits the live Item's public `sheet.render(true)` without rolling or posting. Core's `renderItem()` helper drops that promise, so direct public rendering keeps asynchronous failures caught and duplicate clicks guarded until completion. Add `isItem` metadata where Core requires it. Container actions do not move their contents. Leave equip/carry/preparation changes on the system sheets. Show prepared counts as counts, not remaining/capacity fractions: `spellsPerLevel.value` is labeled spells known in the current sheet, not a proven spell-slot pool.

### Spell damage bridge

The private sheet damage request has no equivalent public method in this baseline. Read the live spell's `spelldmg.value`; require nonempty input. Use the system pre-roll dialog with the Damage modifier label, or default options for Ctrl. On confirmation, revalidate the captured actor/item and obtain current actor roll data and current targets, matching the sheet's execution-time target choice.

Append the situational modifier with the exported helper. With targets, call `postTargetedDamageCards` using the system's `createDamageChatCard` callback and missing-target notification. Without targets, evaluate a `Roll(formula, actor.getRollData())` and post a standard damage roll with `getRollToMessageOptions` as the second argument. Match the sheet's detailed-formula setting and speaker/flavor conventions, escaping any HUD-composed text. Never apply HP, simulate a spell save, or decrement `prepared.value`. Source parity: actor sheet 1333–1366 and 1469–1516; [spell controls](../References/castles-and-crusades/templates/actor/parts/actor-spells.html).

### SIEGE bridge

Allow only the six known character ability keys. Read the derived ability bonus, `ccprimary`, and `level.value`. Assemble the sheet's `1d20 + ability bonus + level` request; read `primeSiegeChallengeBase`/`secondarySiegeChallengeBase`, including the sheet's finite-number handling and 12/18 fallback. Pass prime/base state to `promptRollWorkflowOptions` with `isSiegeCheck: true`.

After confirmation, use fresh captured actor data and the returned situational modifier, challenge level, challenge modifier, and roll mode. Evaluate the roll and call `createSiegeCheckChatCard`. Do not calculate success, hardcode the configured base, or render a replacement template. Ctrl uses zero dialog modifiers, as the sheet does. Contract tests compare request assembly and helper arguments with the private sheet's source behavior; no private method is invoked. Source parity: actor sheet 85–90, 1226–1240, 1368–1377, and 1537–1567.

### Monsters and units

Monster saves use the system dialog and the sheet's `1d20 + max(0, floor(hitDice.number))` plus situational modifier. Preserve the system save label/text and visibility; the current sheet posts a standard roll, not a SIEGE result card. The Hit Dice convenience roll uses only `buildMonsterHitPointFormula`; invalid results expose sheet access rather than guessing. It never calls `initializeMonsterToken` or updates HP/XP. Preserve legitimate zero-valued displayed stats, read movement from `system.move.value`, and read passive Intelligence from `system.monsterINT.value` while retaining its presentation identity.

For units, derive main/formation action availability as the sheet does. Use `buildBonusRollFormula` for attacks and parse numeric morale according to the sheet; use each attack's damage string for its distinct damage action. Bridge these through the system pre-roll dialog, actor roll data, and message options, matching the sheet's generic roll path. Do not interpret unit attacks as weapon Items or add target/critical/damage automation absent from that path. Blank damage and nonnumeric morale do not generate roll actions. Source parity: actor sheet 441–460, 1243–1253, and 1524–1535; [unit schema](../References/castles-and-crusades/data-models.js).

### Initiative and multiple selection

Resolve existing combatants in the active scene encounter for the captured TokenDocuments, using `Combat.getCombatantsByToken` and checking scene, ownership, and duplicate IDs. Call `combat.rollInitiative(ids)` without a custom formula; Foundry uses the configured system formula and updates the tracker. An explicit click may reroll those combatants. Let Combat handle message defaults; do not apply a `Roll.toMessage` option mapping blindly to a different API.

Do not create a combat, add combatants, or roll every token sharing a linked Actor as a side effect. Missing combat/combatants yield a clear notification directing users to Core's Add to Combat control. Actor-only HUD context retains sheet/Item/check actions on the assigned Actor; initiative requires a controlled token. Multiple selection offers initiative for eligible existing combatants, reporting ineligible selections; it does not emit actor-specific item/check actions. Core utilities and extension actions retain their own Core behavior when available.

Core's assigned-character fallback can attach an uncontrolled scene token whose Actor ID matches the assigned Actor, including an unlinked token with a different synthetic UUID. In this context, omit token UUIDs, initiative, and Core's combat/visibility utilities. Those utilities can otherwise fall back to and modify the uncontrolled token. A token that loses control before a click must not dispatch its stale token-bound payload. After capturing a valid click, later selection changes do not redirect the pending Actor request.

These choices use documented Combat methods in [Foundry 13](https://foundryvtt.com/api/v13/classes/foundry.documents.Combat.html#rollInitiative) and [Foundry 14](https://foundryvtt.com/api/v14/classes/foundry.documents.Combat.html#rollInitiative). Actor-wide `rollInitiative` can affect multiple associated combatants, so token-specific dispatch uses Combat IDs instead. See [Actor 13](https://foundryvtt.com/api/v13/classes/foundry.documents.Actor.html#rollInitiative) and [Actor 14](https://foundryvtt.com/api/v14/classes/foundry.documents.Actor.html#rollInitiative).

## 6. Context, permissions, concurrency, and failure handling

- Preserve the raw embedded Item ID for exactly one primary action per Item. Core 2.1.2's Item Macro extender matches that ID; namespacing every action would break it. Additional mode/damage actions and actor utilities use operation/actor/item-or-field/mode identities. Never use display names as identities. IDs remain distinct within the single-actor HUD; actual Core extender conformance covers the primary action.
- Default top-level layout containers have type `custom`; their action-bearing children have type `system`. Keep familiar IDs/nest IDs and the 17 system-group choices. Core routes by ID/type, so giving both parent and child type `system` creates duplicate hidden parent actions and Item Macro entries. Actual Core manager conformance checks one destination per default group and zero-valued spell badges.
- Carry a small versioned payload in `system` metadata and `encodedValue`: permitted action kind, actor UUID, optional token UUID, Item ID, mode, or allowed field key. Use Core's delimiter and encode the payload segment; test round trips. No formulas, HTML, function names, or arbitrary property paths come from the button. Formula inputs come from the validated live document.
- At dispatch, snapshot action metadata, event modifiers, and Core actor/token context before the first `await`; reject mismatched stale button context. Resolve captured UUIDs and embedded IDs, preserving synthetic Actors rather than substituting a world Actor. A later selection change must not redirect a pending roll to another Actor.
- Require GM/owner permission before any request; visibility is not permission. Bridges recheck document existence/type/ownership after their dialog and before posting. Use Foundry document checks, not a captured boolean. Item must still belong to the captured Actor. Missing/deleted documents or illegal modes produce no fallback roll.
- Public weapon/Item requests own their internal dialogs. C&C 2.0.6 now revalidates weapon ownership, Item identity and mode internally, after prompting and before posting attack/automatic-damage messages. The HUD retains its pre-delegation checks and delegates that complete native workflow. Retest denied and retained-owner paths, cards and visibility; the HUD does not copy the system's authorization implementation or assume every public Item request has identical internals.
- Core 2.1's click entry point invokes the default handler and `onClick` without awaiting their promises. Implement an internally caught asynchronous `handleActionClick`; do not rely on Core's outer catch or use asynchronous `onClick` for Reforged workflows. Keep Core's extenders and entry point intact.
- Guard duplicate clicks on the same captured operation while pending; release the guard in `finally`. Snapshot context independently for different pending actions. Do not add a global lock, queue rolls, or duplicate the system's damage nonce/socket mechanisms.
- Treat cancelled dialog results as no action. Public methods may also return `undefined` after handling an error; never infer that a falsey return requires retry, alternate roll, resource change, or success notification. Helper return values are not uniformly Rolls; tests assert calls/messages and persistent effects.
- Escape module-composed names and formula text in chat/tooltip HTML; reuse system card generation rather than interpolating untrusted names into custom cards. New labels are localizable and show unavailable capabilities in user-facing terms.

## 7. Tests, packaging, and upgrade boundaries

Three separate kinds of evidence are required:

| Layer | Evidence |
| --- | --- |
| Active-module tests, independent of references | Core registration and actual handler context contracts, action identity/modes, dispatch, cancellation, permissions, errors, bridge argument shape, and absence of unwanted writes |
| Optional pinned-reference conformance | Actual mode/formula/visibility/card helpers and Core managers/layout/handlers/extenders with small Foundry boundary doubles; reviewed sheet request semantics. Keep legacy defect reproductions separate and passing |
| Isolated Foundry 13 and 14 acceptance | Installed ZIP, dialogs/cards, canvas targets, real visibility recipients, linked/unlinked tokens, alternate sheets, combat tracker, GM/player sockets and refresh |

Write failing success tests for each behavioral change before implementation. Use minimal fixtures and spies; do not copy the combat engine into expected values. For system-owned attacks, assert exact delegation in Node and compare sheet/HUD outcomes in Foundry. For bridge-owned assembly, assert formulas/options, no message/update on cancel, and parity with the pinned source. Actual blind/private/self recipients require two-client evidence.

Update the syntax validator to cover every new active `.js` file and the manifest entry point's local imports. Add all runtime modules and language files explicitly to `release-files.json`. Tests must catch an omitted transitive import, missing local asset, or accidental inclusion of tooling/references. The installed system provides all routed `systems/...` imports; the ZIP contains no system/Core source or content. No build tool is justified by the split.

Keep module/package versions aligned and prerelease until acceptance. Record the exact tested Foundry build before adding `compatibility.verified`; do not infer all future 14.x builds from one test. Retain the exact system cap until another version's exports and sheet behavior are reviewed. Preserve attribution/license and original reference sources. Repository publication and deployment are separate from this documentation/refactor scope.

## 8. Tradeoffs and remaining risks

1. Exported helper imports provide the system's current dialogs/cards without editing the system, but create a maintenance obligation at every supported system upgrade. Capability checks prevent unrelated actions from failing; they do not prove semantic compatibility.
2. The minimal SIEGE, monster-save, spell-damage, and unit bridges still assemble requests because public document-level requests are absent. Conformance tests and runtime comparisons are mandatory. A future system API should replace those seams; an upstream API proposal would be separate work.
3. Separate weapon damage is deferred to sheet access rather than maintaining a second damage calculation. This is a deliberate first-version UX tradeoff; add it only through a reviewed system request API or a separately designed bridge.
4. Spells retain current manual preparation. Automated casting/consumption, effect placement, spell saves, and item/equipment mutation require additional product/workflow design.
5. Core generic utilities and system public requests have their own asynchronous/permission behavior. Reforged's guarded dispatcher does not retroactively change those dependencies. Runtime tests must distinguish dependency limitations from adapter defects.
6. Real synthetic-world tests cover both authorized builds. External/Claude review is optional, not a completion gate. C&C's published 2.0.6 fixes are assessed separately from Core's unchanged close/reopen menu and concurrent-refresh resize failures. Preserve the old [upstream-error handoff](UPSTREAM-ERRORS.md) and use [current C&C acceptance](CNC-2.0.6-ACCEPTANCE.md), [runtime coverage](RUNTIME-COVERAGE.md), [the plan](IMPLEMENTATION-PLAN.md) and [validation](VALIDATION.md) for exact evidence and release gates.
