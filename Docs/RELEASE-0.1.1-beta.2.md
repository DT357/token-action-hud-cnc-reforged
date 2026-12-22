**For Castles & Crusades 2.1.1** on Foundry VTT 13.351 and 14.371. Tested with Token Action HUD Core 2.1.2 and socketlib 1.1.3. If your world still uses C&C 2.0.6, stay on [beta.1](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.1).

## Known Core issue and workaround

**TAH-02 — HUD resize during actor updates.** Token Action HUD Core 2.1.2 can throw `Cannot read properties of null (reading 'customWidth')` when you hover over HUD groups while an actor is updating. The layout may stop resizing or appear stale.

**Workaround** — In Token Action HUD Core settings, change **Style** to **Foundry VTT Dark Docked Left** on the affected client. If the layout is already stuck, finish or cancel any open rolls, reload the client, and reselect the token.

We reproduced the error on both Foundry generations. With 80 actor updates and 40 hover cycles per run, the default style produced eight errors on 13.351 and three on 14.371. Docked Left produced zero in both runs. The underlying Core issue remains open. Reforged leaves your style preference unchanged.

## What changed

- **SIEGE** now uses the system's preview, level options, active bonuses and encumbrance rules. Private CK calculations share only the verdict. **Ask CK** sends a request and waits for the CK. If no CK can receive it, the HUD warns and stops.
- **Spells** appear at the correct level. Click the spell name to share its description or **Damage** to use the sheet's caster level and target checks. Neither action spends a preparation. Use the sheet to cast or prepare a spell.
- **Feature and inventory rolls** recheck ownership and the pending request before confirmation takes effect. Blind defaults and Ctrl quick rolls are preserved. The ownership safeguard applies to HUD clicks. A Feature roll opened directly through C&C can still post after permission changes.
- **Customization** restores the unlocked group Edit menu after closing and reopening the HUD with Core 2.1.2 (TAH-01).

## Install or update

Back up your world. In Foundry Setup, open **Add-on Modules → Install Module** and paste this [versioned manifest URL](https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.2/module.json) into **Manifest URL**.

```text
https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.2/module.json
```

Enable socketlib, Token Action HUD Core and Reforged in your C&C 2.1.1 world. Disable the older C&C HUD integration. Foundry may show an unverified compatibility warning for this prerelease.

## Validation

The same ZIP passed 44 gameplay and integration scenarios plus 19 focused functional checks on each build with separate CK, owner and observer clients. The resize stress tests are reported separately above.

These GitHub notes supersede the prepublication status and resize guidance in the bundled `RELEASE-NOTES.md`. The five downloadable files are the original tested assets.

ZIP SHA-256 — `06d987182be023ebaced9f8781fa7274613121f15254805795e8240b32be2ddd`
