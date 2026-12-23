# Pocket Kart Grand Prix

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/ywei-builds/pocket-kart-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/ywei-builds/pocket-kart-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Entered in the make.fun bounty [Make the best kart racer game](https://make.fun/bounty/best-kart-racer-game-20261222-1600).

A pseudo-3D kart racer in one self-contained page. Eight racers,
three laps, seven AI rivals who rubber-band, dodge bananas and
throw items back at you. Drift through bends to charge a boost in
three spark tiers (blue, orange, magenta), and run through the
rainbow item boxes for a boost mushroom, a homing shell or a
banana to drop behind you.

**Play it:** https://ywei-builds.github.io/pocket-kart-grand-prix/

## Tracks

- **Sunny GP** — grandstands, striped grass and rolling hills.
- **Sunset Coast** — palms and sand under an orange sky.
- **Candy Canyon** — pink rock, cacti and hairpins with big air.

Pick a track on the grid screen, then hit **Start Race**. Hold the
gas through the countdown for a rocket start.

## Controls

| Action | Keys |
| --- | --- |
| Accelerate / brake | `↑` `↓` or `W` `S` |
| Steer | `←` `→` or `A` `D` |
| Drift (hold in bends, release to boost) | `Shift` |
| Use item | `Space` or `E` |
| Pause | `P` or `Esc` |
| Mute | `M` |
| Start / race again | `Enter` |

On a phone in landscape, on-screen buttons cover steering, gas,
drift and items.

## How it works

The circuit is a ring of short segments, each with a curve value
and end heights. Every frame the segments ahead of the camera are
projected into screen trapezoids with kerbs, lane markers, fog and
trackside sprites (trees, palms, grandstands, tire stacks, the
start gantry). Karts, item boxes, shells and bananas are drawn as
vector canvas art, far to near, clipped by the hills they sit
behind. The HUD shows live position, lap, race timer, held item,
a minimap with all eight racers, speed and the drift charge bar.
Sound is synthesized with WebAudio — countdown beeps, item jingles,
drift noise, an engine hum — so the page loads nothing from the
network and plays offline straight from these files.

## Repository layout

- `game/index.html` — the whole game, one file, no build step.
- `main.ts` — the make.fun entry point; copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`.
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged.
- `screenshots/` — real renders of the game: grid, race, results.
- `serve.ts` — tiny static server for local play (`node serve.ts`).
- `index.html` — redirect so the repository root opens the game.

## Run locally

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser.

## License

MIT — see [LICENSE](LICENSE).
