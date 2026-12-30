# Token Action HUD C&C Reforged 0.1.1-beta.5

Reforged now declares compatibility through Foundry **14.371** and still supports **13.351**. This beta changes the version badge in Manage Modules. HUD actions and saved layouts are unchanged.

Use **Castles & Crusades 2.1.1 or 2.1.2**, Token Action HUD Core **2.1.2** (API 2.1) and socketlib **1.1.3**. For C&C 2.0.6, use beta.1.

Foundry disabled beta.2 on C&C 2.1.2 because its manifest capped support at 2.1.1. Beta.3 and later support both 2.1.1 and 2.1.2. After installing, check **Manage Modules** and re-enable Reforged if needed.

## Character saves

Select a character and open **Saves** beside **Attributes**. Choose STR, DEX, CON, INT, WIS or CHA. **P** marks a prime ability. Hover over a save to see what it covers. Each button opens the same saving throw dialog as the character sheet, including when you hold Ctrl. C&C handles save bonuses, roll visibility and **Ask CK**.

If you use a saved layout, unlock the HUD, add a group called **Saves**, then use **Add Subgroup** to choose the **Saves** system group. You can also put that subgroup under an existing heading. Your current layout stays intact.

## Using the HUD

- Attribute checks use the C&C preview, level options, active bonuses and encumbrance. The CK can keep the calculation private. A player's **Ask CK** sends a request. If no CK can receive it, the HUD warns and stops. Use the sheet for C&C's optional raw roll in that case.
- The primary spell button posts the C&C description, including for unprepared spells. **Damage** uses the sheet’s caster level and target checks. Neither action spends a preparation. Use the sheet to cast or prepare spells. The HUD displays the prepared count and groups spells by their current level.
- Prompted Feature and inventory rolls recheck access and the pending request before rolling. Blind defaults and Ctrl quick rolls remain available.
- Weapon actions use the legal modes on the sheet. Use the resulting cards for damage. The HUD also offers monster saves, Hit Dice, unit actions and right-click Item sheets. Initiative works on existing combatants for controlled tokens.

## Core 2.1.2

- **TAH-01** affects customization after the HUD fully closes. Reforged uses Core's public group menu hook to restore the unlocked group and subgroup header menus on reopening. This workaround is scoped to 2.1.2. Other Core interactions, such as dragging, still depend on Core.
- **[TAH-02](https://github.com/Larkinabout/fvtt-token-action-hud-core/issues/389)** can interrupt HUD resizing when you hover over groups during Actor updates on v13 or v14. On the affected client, set **Token Action HUD Core → Style** to **Foundry VTT Dark Docked Left**. If the layout is stuck, finish or cancel pending dialogs, reload the client and reselect the token. This workaround is not a permanent fix.

## Local installation

Back up your world and test in a disposable copy. Extract the ZIP to `Data/modules/token-action-hud-cnc-reforged/` with `module.json` directly inside. Enable the dependencies and Reforged, and disable the older C&C integration. If a message requires Core 2.0.x, check that the original C&C HUD is disabled. Foundry checks each module separately.

Report exact versions, role, token type, selection, route prefix and reproduction steps. Exclude license keys, passwords and private campaign data.

Original integration by FistanRaist. Reforged maintenance by DT357. Original license and styles retained. System software, game content and Core are separate dependencies.
