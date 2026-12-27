**Token Action HUD C&C Reforged 0.1.1-beta.4** adds character saving throws and supports **Castles & Crusades 2.1.1 and the 2.1.2 development build**. Tested with Token Action HUD Core 2.1.2 and socketlib 1.1.3 on Foundry 13.351 and 14.371.

## What's new

- Open **Saves** beside **Attributes** and choose STR, DEX, CON, INT, WIS or CHA. A **P** marks prime abilities. Full tooltips explain which threats each save covers.
- Each save opens C&C’s own saving throw dialog, even with Ctrl. The sheet handles save bonuses, challenge settings, privacy and **Ask CK**. Ordinary attribute checks and monster saves keep their existing behavior.
- Foundry can now enable Reforged on C&C 2.1.2. The previous public beta capped support at 2.1.1.

**Using a saved layout?** Unlock the HUD and choose **Add Subgroup → Saves** under an existing heading. For a separate dropdown, create a group named **Saves** first, then add the **Saves** system subgroup inside it. Your existing layout stays intact.

## Installation

Back up your world. In Foundry Setup, open **Add-on Modules → Install Module** and paste the [beta.4 manifest](https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.4/module.json) into **Manifest URL**.

```text
https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.4/module.json
```

Enable socketlib, Token Action HUD Core and Reforged in **Manage Modules**. Disable the older C&C HUD integration. Foundry may show an unverified compatibility warning. For C&C 2.0.6, use [beta.1](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.1).

## Known Core issue and workaround

[TAH-02 · Core #389](https://github.com/Larkinabout/fvtt-token-action-hud-core/issues/389) can cause a `customWidth` error when hovering over groups while an Actor updates. On the affected client, set **Token Action HUD Core → Style → Foundry VTT Dark Docked Left**. If the layout is stuck, finish or cancel pending rolls, reload the client and reselect the token.

## Validation

On each Foundry build, 44 gameplay checks passed with C&C 2.1.2. The eight registration and Saves checks passed with both C&C 2.1.1 and 2.1.2. See the [validation record](https://github.com/DT357/token-action-hud-cnc-reforged/blob/v0.1.1-beta.4/Docs/VALIDATION.md).

The attached files are the original tested build. These instructions supersede the prepublication wording in the bundled notes.

ZIP SHA-256 — `985ec3cf062b8d0685b753953fa8fd92ff93940557c036d979fa7d9269f75db8`
