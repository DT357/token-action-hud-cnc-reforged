**Token Action HUD C&C Reforged 0.1.1-beta.5** updates the compatibility badge in Foundry. It supports Castles & Crusades 2.1.1 and 2.1.2. HUD actions, character saves, and saved layouts work as they did in beta.4.

## Install or upgrade

The beta.4 manifest is pinned to that release. To get beta.5, open **Foundry Setup → Add-on Modules → Install Module** and paste this [manifest URL](https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.5/module.json).

```text
https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.5/module.json
```

In **Manage Modules**, enable **socketlib**, **Token Action HUD Core**, and **Token Action HUD C&C Reforged**. Disable the original **Token Action HUD Castles & Crusades** module. A message requiring Core 2.0.x comes from the older integration.

## Compatibility

Foundry 13.351 and 14.371 now display a green verified badge for Reforged. The minimum remains 13.351. A later build may display a separate compatibility notice. Tested with C&C 2.1.2, Token Action HUD Core 2.1.2, and socketlib 1.1.3. Each Foundry build passed 44 gameplay checks and eight registration and save checks. See the [validation record](https://github.com/DT357/token-action-hud-cnc-reforged/blob/v0.1.1-beta.5/Docs/VALIDATION.md).

## Known Core issue

[TAH-02 · Core #389](https://github.com/Larkinabout/fvtt-token-action-hud-core/issues/389) can cause a `customWidth` error when you hover over HUD groups during an Actor update. On the affected client, select **Token Action HUD Core → Style → Foundry VTT Dark Docked Left**. If the layout is stuck, finish or cancel any open rolls, reload the client, and reselect the token.

ZIP SHA-256 — `5cb3ea53ce6e7948d4ba16b402ff1631ba10519995260a5308e81300898be7d3`
