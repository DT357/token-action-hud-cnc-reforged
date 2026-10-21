# Pinned reference sources

Source checkouts are detached, clean, reference-only, and Git-ignored. This README, the reference lock, and the published Core manifest snapshot are tracked metadata; no upstream source is bundled into the fork or ZIP.

| Path | Ref / manifest version | Exact commit |
| --- | --- | --- |
| `fvtt-token-action-hud-castles-and-crusades` | `main` / 1.0.5 | `ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6` |
| `castles-and-crusades` | `v2.0.6` / 2.0.6 | `2f41879974cb483f2119da6d66439f5350dc5748` |
| `token-action-hud-core` | `2.1.2` / source 2.1.0, published 2.1.2 | `ec6457e91ddd928cca2c658191339a9524ec4bc1` |
| `../Archive/References/castles-and-crusades-1.0.6` | `v1.0.6` / 1.0.6 | `2c4b746e629442ea78d21ee49efbdf2a7e8a812f` |
| `../Archive/References/castles-and-crusades-2.0.5` | `v2.0.5` / 2.0.5 | `5a45943c1bef4be467073b0f083f52f2c8aac1e2` |

Initially acquired 2026-10-04. On 2026-10-21 the maintainer requested C&C 2.0.6 as the new test basis; the clean 2.0.5 checkout was archived intact. [The lock](provenance/references.json) records origins, purposes, license notes, selected SHA-256 hashes and the exact published 2.0.6 package/manifest. Core's published manifest was parsed/serialized to retain its released version as separate evidence; its source manifest has a stale version value. Do not edit the checkout to reconcile those values.

For a fresh clone, run from the module root when the destination checkouts are absent:

```powershell
git clone https://github.com/FistanRaist/fvtt-token-action-hud-castles-and-crusades.git References/fvtt-token-action-hud-castles-and-crusades
git -C References/fvtt-token-action-hud-castles-and-crusades checkout --detach ddf1193c3716fb4ed97e9a1e6009ee6fbdb77eb6
git clone --depth 1 --branch v2.0.6 https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades.git References/castles-and-crusades
git clone --depth 1 --branch 2.1.2 https://github.com/Larkinabout/fvtt-token-action-hud-core.git References/token-action-hud-core
git -C References/token-action-hud-core checkout --detach ec6457e91ddd928cca2c658191339a9524ec4bc1
git clone --depth 1 --branch v1.0.6 https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades.git Archive/References/castles-and-crusades-1.0.6
git clone --depth 1 --branch v2.0.5 https://gitlab.com/troll-lord/foundry-vtt/ruleset/castles-and-crusades.git Archive/References/castles-and-crusades-2.0.5
npm run verify:references
npm run test:compatibility
```

The historical 1.0.6 system uses TypeScript under `src/`; current C&C 2.0.6 uses root-level JavaScript. The full current system source, tests, and documentation have been downloaded. Missing or modified references fail explicitly, including the separate published manifest snapshots. Do not build/install dependencies here or refresh again without maintainer direction.

Game content and assets stay outside the public fork and ZIP. Reference status does not change any upstream license. No purchased books, premium modules, or live-world data were downloaded.
