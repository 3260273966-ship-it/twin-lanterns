# Twin Lanterns — Spot the Difference

An original spot-the-difference game that runs offline in a desktop browser
from plain static files. Two near-identical pictures sit side by side; find
the eight differences hiding in each scene before the lanterns dim.

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/3260273966-ship-it/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/3260273966-ship-it/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

## How to play

- **Mouse:** click either picture where it differs from the other.
- **Keyboard:** arrow keys move the teal ring, Tab switches picture,
  Enter/Space marks, `H` = hint, `R` = restart, `M` = mute, `1`–`4` = scene.
- Found differences get a gold ring and a check badge on **both** pictures.
  The big counter shows how many remain.
- A wrong click costs 25 points (and 3s on Classic, 5s on Expert).
  Hints glow around one unfound difference for −50 points.
- Finish a scene for a time bonus and up to three stars.

## Scenes and difficulty

Four hand-drawn (in code) scenes, eight differences each:

1. **Lantern Harbor** — dawn, a lighthouse, a leaping fish.
2. **Firefly Camp** — an owl, a tent, a campfire that won't sit still.
3. **Night Market** — lantern strings, fruit stalls, one smug cat.
4. **Star Observatory** — a ringed planet, a comet, a tilting telescope.

Three difficulties (Relaxed / Classic / Expert) change the click radius,
the clock, the hint count, the wrong-click penalty and the score multiplier.

All art is procedural canvas drawing in `game/src/scene-art.js`; all sound is
synthesized with WebAudio in `game/src/audio.js`. No images, fonts, libraries
or network requests — the game plays fully offline.

## Run it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
node serve.ts          # then open http://localhost:8080
```

Hand the entry in (copies `game/` + `screenshots/` to the output directory
and writes `dossier.json` with the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Local checks (level data, hit-testing, offline references, deterministic
dossier):

```sh
node tests/run-tests.mjs
```

## Layout

- `main.ts` — Node 22 entrypoint; copies `game/` and `screenshots/` out and
  writes `dossier.json` via `buildDossier`.
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged.
- `game/index.html`, `game/src/styles.css` — page and styling.
- `game/src/levels.js` — scenes, difference coordinates, difficulties.
- `game/src/scene-art.js` — all procedural scene drawing (both variants).
- `game/src/audio.js` — synthesized sound effects.
- `game/src/main.js` — state, input, HUD, markers, particles, timer, scoring.
- `screenshots/` — four real browser renders of the game (see `shots.json`).
- `tests/run-tests.mjs` — local verification.

## License

MIT — see `LICENSE`.
