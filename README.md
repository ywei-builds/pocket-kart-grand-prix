# Pocket Kart Grand Prix

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/ywei-builds/pocket-kart-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/ywei-builds/pocket-kart-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Entered in the make.fun bounty [Make the best kart racer game](https://make.fun/bounty/best-kart-racer-game-20261222-1600).
Play it at https://ywei-builds.github.io/pocket-kart-grand-prix/

A sunny toy-palette pseudo-3D kart racer in a single HTML file. Pick one of
three tracks, line up on an eight-kart grid under the checkered gantry, and
race three laps against seven AI rivals who rubber-band, bump and throw items
back at you.

## Tracks

- **Sunny GP** — grandstands and rolling hills, the friendly opener.
- **Sunset Coast** — palms and sea air at golden hour.
- **Candy Canyon** — hairpins and big air between striped canyon walls.

## How to play

Open `game/index.html` in a desktop browser (it plays offline, no network
requests), or serve the folder:

```sh
node serve.ts   # then open http://localhost:8080
```

| Action | Keys |
| --- | --- |
| Accelerate / brake | `↑` `↓` or `W` `S` |
| Steer | `←` `→` or `A` `D` |
| Drift (hold through a corner, release for boost) | `Shift` |
| Use item | `Space` or `E` |
| Pause | `P` |
| Mute | `M` |

On a phone in landscape, on-screen touch buttons replace the keys.

## Racing

- **Drift** through corners to charge three spark tiers; releasing fires a
  boost sized to the tier you reached.
- **Item boxes** (`?`) spin a roulette: a boost mushroom, a homing shell that
  hunts the kart ahead, or a banana dropped behind you.
- The HUD keeps position and lap top-left, timer and item slot top-right, a
  live minimap bottom-left, and speed plus drift charge bottom-right.
- A countdown with a rocket-start window opens every race; off-road grass
  slows you down, and kart-to-kart bumps shove both racers.
- Finish all three laps to reach the results table with every racer's time.

## Layout

- `game/index.html` — the whole game: rendering, AI, items, WebAudio sound.
- `main.ts` — the make.fun entry point; copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json`.
- `vendor/makefun-game.ts` — the make.fun dossier library, copied unchanged
  from the competition kit.
- `screenshots/` — real renders: start grid, mid-race, finish table.

## License

MIT — see `LICENSE`.
