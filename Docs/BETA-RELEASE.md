# Beta release preparation — 0.1.1-beta.1

Publication update — 2026-10-21: the maintainer subsequently authorized public DT357 repository creation, source commit/push and the beta GitHub prerelease. [v0.1.1-beta.1 is published](https://github.com/DT357/token-action-hud-cnc-reforged/releases/tag/v0.1.1-beta.1) with the exact prepared assets and notes. [PUBLICATION.md](PUBLICATION.md) is the current verification record. The preparation-only status below is retained as the pre-publication checkpoint; stable acceptance and Core failures remain open.

Date: **2026-10-21**. Status: beta prepared locally; **nothing published**. The maintainer explicitly requested a beta documenting the known Core 2.1.2 issues, reload workaround and exact tested versions. This authorizes the beta preparation with those disclosed limitations. It does not close the stable P6/P7 gates or authorize commits, repository creation, GitHub publication or live deployment.

## Deliverable and release identity

- Module ID: `token-action-hud-cnc-reforged`; title: Token Action HUD C&C Reforged.
- Version/tag: `0.1.1-beta.1` / `v0.1.1-beta.1`.
- Prepared assets: `dist/beta/0.1.1-beta.1/` containing `token-action-hud-cnc-reforged.zip`, `module.json`, `RELEASE-NOTES.md`, `package-inventory.json` and `SHA256SUMS.txt`.
- Beta ZIP SHA-256: `96a58ef0ef6eb0b711727a4768aa4ac17acd9dd4c1b79a524c755a7e8cfbd8a5`.
- The ZIP has **11 allowlisted files**: the prior ten runtime/license files plus the user-facing [RELEASE-NOTES.md](../RELEASE-NOTES.md). No development documentation, test harness, reference/system/Core code, archive, activation material or purchased content is included.

The standalone release notes can be used as the GitHub prerelease body and are also included in the installable ZIP. The manifest's description calls out the beta/Core limitations. No startup warning dialog or new runtime workflow was introduced.

The beta manifest and ZIP URLs point to the explicit beta tag. GitHub's latest-release selection excludes prereleases ([official API documentation](https://docs.github.com/en/rest/releases/releases#get-the-latest-release)), so `releases/latest` is not the initial beta installation URL. These prepared URLs will be usable only after an authorized repository/release publication; they are not currently claimed to exist:

```text
https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.1/module.json
https://github.com/DT357/token-action-hud-cnc-reforged/releases/download/v0.1.1-beta.1/token-action-hud-cnc-reforged.zip
```

This pinned beta URL is an opt-in/manual installation target, not an automatically advancing beta channel. Future beta/stable channel selection needs an explicit published manifest/channel decision; do not silently replace a tagged beta's tested bytes.

## Exact test basis and known limitations

| Component | Version |
| --- | --- |
| Foundry / server Node | 13.351 / 22.23.2; 14.368 / 24.15.0 |
| C&C | Published 2.0.6; source `2f41879974cb483f2119da6d66439f5350dc5748` |
| HUD Core | Published 2.1.2 / API family 2.1; source `ec6457e91ddd928cca2c658191339a9524ec4bc1` |
| socketlib | v1.1.3 |
| Browser / roles | Edge 155.0.4283.62; concurrent GM, owner-player, non-owner-player |
| Routes / worlds | Default and `cnc-acceptance` prefix; existing disposable v13/v14 synthetic worlds |

TAH-01: Core loses the customization menu after full HUD close/reopen. Reloading the affected client restores it in the tested builds, but it can recur. TAH-02: concurrent refresh/hover can throw an unhandled Core resize error on v14. Reload is recovery guidance if the HUD becomes visually stale, not a proven prevention or permanent repair. Full explanation, safe finish/cancel/reload/reselect steps and feedback details are in the packaged release notes. Preserve failures and distinguish them from new Reforged issues.

The approved product defaults remain unchanged: native weapon requests/cards own weapon damage; preparation is manual/read-only in the HUD; multiple selection offers initiative/Core utilities. Prior C&C authorization and prefixed-decoration failures were fixed and retested on published 2.0.6. No active rule/dispatch code or dependency source was patched for this beta.

## Version ordering, tests and package checks

Foundry 13/14 use segment comparisons rather than semantic-version prerelease ordering. Local tests against their actual helper implementations establish that `0.1.0-beta.1` would precede the dev series, while **0.1.1-beta.1 compares newer than 0.1.0-dev.6**. `0.1.1-beta.2` compares newer than beta.1; a later stable **0.1.2** compares newer than beta.1, whereas `0.1.1` does not. Record: `RuntimeTests/evidence/20261021-beta-version-order.json`. The installed-client suite also asserts the beta-after-dev and stable-after-beta results with the live Foundry utility.

Test-first contracts require the beta version/description/tag URLs and packaged notes with the exact versions, defect IDs and reload guidance. The pre-change run fails these expectations (`20261021-beta-contract-red.txt`). After the metadata/allowlist/validator changes, **56 active tests and 13 actual Core/system conformance tests pass on Node 22.23.2 and 24.15.0**. Eight legacy reproductions pass and all five references verify clean. Build checks 20 JavaScript files and 11 package entries; ZIP checks every decompressed entry/hash. Both isolated installations match all 11 current hashes.

The exact dev.6 ZIP/inventory were retained before rebuilding. The beta's six executable integration modules (entry point plus factory/adapter files) retain dev.6 behavior; the entry point differs only in its version JSDoc. Original license/styles/CSS diagnostics and archived safety copies remain intact. No new active code became unreachable. Hosted CI and optional external review have not run.

## Publication handoff

When publication is explicitly authorized, confirm the intended DT357 repository/visibility and commit/tag contents, then create **a GitHub prerelease**, with the title `Token Action HUD C&C Reforged 0.1.1-beta.1` and tag `v0.1.1-beta.1`. Use the prepared release notes as its body and upload the verified assets without rebuilding. Keep it marked **prerelease**, with no stable/latest promotion or marketplace submission inferred. Check public manifest/ZIP hashes and actual installation from the resulting URLs before describing it as published/installable.

`compatibility.verified` remains absent. Manifest bounds are operational eligibility limits, not proof every allowed Foundry build/Core patch was tested. Stable P6/P7 sign-off still requires resolving or separately assessing the remaining Core defects. Beta readiness is a narrower, explicitly authorized release decision.

## Installed beta results

| Build / route | Scenario assertions | Caught negative-case console entries | Resource 404s | Unhandled Core resize errors |
| --- | --- | --- | --- | --- |
| v13 default | 44 / 44 | 12 | 0 | 0 |
| v13 prefix | 44 / 44 | 12 | 0 | 0 |
| v14 default | 44 / 44 | 12 | 0 | 2 |
| v14 prefix | 44 / 44 | 12 | 0 | 2 |

All four exact-beta reports contain 43 functional cases and one Core lifecycle comparison; the latter records a known failure, not clean lifecycle acceptance. Startup also verifies HTTP 200/content for the packaged release notes and actual Foundry version ordering. Edge version remains **155.0.4283.62**. All page errors have the known installed Core `GroupResizer.resizeGroup` / `customWidth` stack; unknown errors are rejected by final record QA.

Named snapshots: `RuntimeTests/<generation>/evidence/acceptance-beta1-default44.json` and `acceptance-beta1-prefix44.json`. Logs: `RuntimeTests/evidence/20261021-beta-<generation>-<route>44.txt`. Dev.6 and older reports/artifacts remain separate and unchanged. Both isolated servers/listeners are stopped and prefixes restored to `null`; host evidence is `20261021-beta-stopped-state.json` in the evidence folder.

**Beta prepared locally with disclosed Core limitations; stable P6/P7 remains open.** The maintainer's request allows this beta decision, not a claim that TAH-01/TAH-02 are fixed or that Core's page errors pass the clean-browser gate. No publication, repository creation, commit/tag, marketplace submission or live deployment occurred. The five prepared release assets match the tested ZIP/source/inventory; `SHA256SUMS.txt` covers the four content assets. Final document/package/installed/dependency/asset checks are recorded in `RuntimeTests/evidence/20261021-beta-final-qa.json` and `.txt`; runner: `beta-final-qa-20261021.mjs`.

Final record QA passes for **17 documents / 144 local Markdown targets**, **33 source/installed module-file hashes**, **332 installed system-file hashes**, staged asset copies/checksums, current/retained archives, version/metadata/license/style/policy boundaries, harness syntax, Git whitespace and stopped state. It also verifies that all prior gameplay files retain dev.6 bytes after normalizing only the entry-point version comment. Unknown page-error stacks fail the audit; the known Core errors remain explicit beta exceptions.
