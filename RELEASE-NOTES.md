# Token Action HUD C&C Reforged 0.1.1-beta.2

Local beta candidate for **Castles & Crusades 2.1.1**, Token Action HUD Core **2.1.2** (API 2.1) and socketlib **1.1.3**. The acceptance targets are Foundry **13.351** and **14.371**. Stable certification remains open. Beta.1 remains the published build for C&C 2.0.6.

## Using the HUD

- SIEGE uses the C&C preview, level options, active bonuses and encumbrance. The CK can keep the calculation private. A player's **Ask CK** sends a request. If no CK can receive it, the HUD warns and stops. Use the sheet for C&C's optional raw roll in that case.
- The primary spell button posts the C&C description, including for unprepared spells. **Damage** uses the sheet’s caster level and target checks. Neither action spends a preparation. Use the sheet to cast or prepare spells. The HUD displays the prepared count and groups spells by their current level.
- Prompted Feature and inventory rolls recheck access and the pending request before rolling. Blind defaults and Ctrl quick rolls remain available.
- Weapon actions use the legal modes on the sheet. Use the resulting cards for damage. The HUD also offers monster saves, Hit Dice, unit actions and right-click Item sheets. Initiative works on existing combatants for controlled tokens.

## Core 2.1.2

- **TAH-01** affects customization after the HUD fully closes. Reforged uses Core's public group menu hook to restore the unlocked group and subgroup header menus on reopening. This workaround is scoped to 2.1.2. Other Core interactions, such as dragging, still depend on Core.
- **TAH-02** is a historical Core resize error during simultaneous hovering and updates on Foundry 14.368. If the layout becomes stale, finish or cancel pending dialogs, reload the client and reselect the token. A reload is not a permanent fix for this Core issue.

## Local installation

Back up your world and test in a disposable copy. Extract the ZIP to `Data/modules/token-action-hud-cnc-reforged/` with `module.json` directly inside. Enable the dependencies and Reforged, and disable the older C&C integration. Foundry may warn that compatibility is unverified. The versioned beta.2 URLs are reserved for a future release and require publication before use.

Report exact versions, role, token type, selection, route prefix and reproduction steps. Exclude license keys, passwords and private campaign data.

Original integration by FistanRaist. Reforged maintenance by DT357. Original license and styles retained. System software, game content and Core are separate dependencies.
