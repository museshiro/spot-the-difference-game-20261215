# Double Take — Spot the Difference

[![Competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/museshiro/spot-the-difference-game-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/museshiro/spot-the-difference-game-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty: [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

## The game

**Double Take** is a spot-the-difference game with three hand-drawn procedural
scenes, each rendered live on canvas — no image files, no network requests,
fully offline:

1. **Harbor Night Market** — a dusk harbor with a sailboat, string lights,
   market stalls, a pier cat and reflections on the water. 9 differences.
2. **Sunny City Park** — fountain, kite, apple tree, pond ducks and a very
   patient dog. 9 differences.
3. **The Cozy Bakery** — a warm interior with shelves of jars, a wall clock,
   a birthday cake and a cat asleep on the rug. 9 differences.

## How to play

- Two near-identical pictures sit side by side. Click a difference in
  **either** picture; found differences get a bright ring marker on both.
- The HUD counts how many differences **remain**, plus your score, time,
  mistakes and hints.
- Correct find: +100 points. Wrong click: −50 points and +5 seconds, with a
  shake and a red cross. You get 3 hints per level (each −30 points) that
  pulse a ring around a still-hidden difference.
- Keyboard: arrow keys move the aiming reticle, `Tab` switches picture,
  `Enter`/`Space` picks, `H` hint, `R` restart level, `N` next level after a
  win, `M` mute. Sound effects are synthesized with WebAudio.
- Clear all 9 differences to win the level, earn a time bonus, and unlock
  the next scene. Total score carries across levels.

A deterministic demo state is built in for screenshots, e.g.
`game/index.html?demo=1&level=1&found=4`.

## Run it

Open `game/index.html` in any desktop browser (or serve the folder with any
static file server). Everything is one self-contained HTML file.

To build the submission dossier, run Node 22+ in the repository root:

```sh
node main.ts
```

This copies `game/` and `screenshots/` to `/output` and writes
`/output/dossier.json` using the vendored `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT
