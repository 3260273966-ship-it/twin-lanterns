# Dossier notes — Twin Lanterns (pre-submission prototype)

Bounty: Make the best spot the difference game
(`best-spot-the-difference-game-20261216-0400`), $100 pool, 50 places,
deadline 2026-12-17 04:00 UTC. Free entry; no fee, no stake.

**Status: built and locally verified. NOT submitted.** Waiting for the
owner's confirmation before any account, repository, wallet or submission
step.

## What was built

- Original game "Twin Lanterns": 4 scenes (Lantern Harbor, Firefly Camp,
  Night Market, Star Observatory), 8 differences per scene, 3 difficulties.
- Two pictures side by side (canvas), click either panel to mark; gold ring
  + check badge appear on both panels; big "Remaining" counter plus
  Found/Time/Score/Mistakes HUD.
- Timer with time bonus, combo scoring, wrong-click penalty, limited hints
  (glowing dashed ring), star rating, win/lose overlays, next-scene flow.
- Keyboard play: arrows + Tab + Enter, H/R/M, 1–4 scene select; visible
  crosshair ring.
- Synthesized WebAudio sound effects (find chime rises with combo, wrong
  buzz, hint, win/lose jingles), mutable. No audio files.
- All art is original procedural canvas drawing; no external assets, fonts
  or libraries. `game/` makes zero network requests and plays offline.
- `main.ts` (Node 22+, stdlib only) copies `game/` + `screenshots/` to the
  output dir and writes `dossier.json` via `buildDossier` from
  `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` was copied byte-for-byte from the official kit
  (`GET https://make.fun/c/best-spot-the-difference-game-20261216-0400/kit`),
  sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`,
  matching the kit's own `kit.json` entry. It was not edited.
- MIT `LICENSE` with SPDX line at the root.

## Screenshots

Four real renders (1280×800 JPEG, 91–121 KiB each, under the 256 KiB cap),
taken in headless Chromium driving the actual game page; queries recorded in
`shots.json`. Cover shows Harbor mid-game (3 found, 5 remaining); then Night
Market with hint ring + keyboard crosshair, Observatory mid-game, and the
Firefly Camp completion overlay.

## Local test results (2026-12-17, Node v24.22.1)

- `node tests/run-tests.mjs`: all checks pass — 4×8 differences in bounds,
  click zones non-overlapping, perfect-play and miss simulations per scene,
  no network references under `game/`, every script parses, `main.ts` run
  twice writes byte-identical `dossier.json`.
- Browser drive test (headless Chromium, local static server): clicking the
  sun difference moved Remaining 8→7 / Found 1/8 with the right message;
  a wrong click counted a mistake (−25, −3s); keyboard Tab/arrows/Enter and
  the `H` hint key and `2` scene key all took effect; **zero external
  network requests** observed.
- Kit's own check (`node cli/makefun.mjs check --worktree --codes-only`):
  the only failure is `transcripts_present` (no transcript bundle yet —
  expected at this stage). Repo/wallet/commit items report as
  submission-phase, not failures. Vendor library and dossier checks pass.

## Still missing before submission (needs owner confirmation)

1. **Owner go-ahead to submit at all** (per standing rule: build first,
   confirm, then submit).
2. **make.fun account**: sign in with GitHub or a Solana wallet. Not created;
   no keypair generated, nothing signed.
3. **Public GitHub repository** owned by the owner (created after
   2026-12-16 04:00 UTC), pushed commit SHA, GitHub About set (homepage =
   bounty page, topic `makefun`), README badge lines filled with the real
   owner/repo — or the source-bundle route instead (needs kit `init` with a
   wallet keypair). Neither done; nothing published.
4. **Solana payout wallet** linked to the account (escrow payout; entry
   message must be wallet-signed). No wallet details requested or used.
5. **Transcript bundle**: `node cli/makefun.mjs bundle` over the sessions
   that built this (parent + subagent), with personal details redacted via
   `--redact`. Must be run from the top-level session after subagents
   finish. Note the session-window rule: build sessions must start at/after
   the competition opened (2026-12-16 04:00 UTC).
6. Final `makefun check` with `--transcripts`, then submit before
   2026-12-17 04:00 UTC (12:00 Beijing). At most 10 submissions/day, 20 total;
   latest counts unless an earlier final is picked.

## Risks / honest caveats

- Screenshots use the game's `?shot=` pre-play parameters (pre-found
  differences, set clock/score) so each frame shows markers + several
  unfound + the remaining counter, as the brief asks. They are unedited
  browser renders of the real page.
- The keyboard test's Enter landed on empty sky (counted as a mistake,
  which itself proves the path); crosshair marking uses the same `markAt`
  code path as mouse clicks, which was verified to find differences.
- Judging is by AI pairwise comparison of screenshots + source outline;
  placement/payout is not guaranteed. 15th–50th pay $1, so even a paid
  place may be small.
- Transcript authorship checks compare counted lines against the sessions;
  the starter-derived parts of `main.ts`/`serve.ts` are kit lines and are
  excluded by the checker, but the bundle must include every build session.
