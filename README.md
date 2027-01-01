# Amber Ice Curling

[![make.fun competition](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/c/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/borquezmickie200-cmd/amber-ice-curling/rank.svg)](https://make.fun/c/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/borquezmickie200-cmd/amber-ice-curling/reward.svg)](https://make.fun/c/best-curling-game-20261228-2125)

An original top-down curling game built for the
[make.fun curling competition](https://make.fun/c/best-curling-game-20261228-2125).
You skip the Amber stones against a Teal AI over four ends, six stones a side.

![Amber sweeping a draw into the house](screenshots/1-cover.png)

## Play

Open `game/index.html` in desktop Chrome — it is a single static file and
plays fully offline, no build step and no network requests.

- **Mouse** aims at the house; **wheel / ↑ ↓** sets throwing weight
  (guard, draw, hit, or takeout), **← →** sets curl.
- **Click / Space** delivers the stone. The dotted line previews its path.
- **Hold mouse / Space / S** while your stone slides to sweep: the brush
  trail polishes the ice, so the stone travels farther and straighter.
- **I/J/K/L** nudges the target for keyboard-only play; **P** pauses,
  **R** restarts, **M** toggles sound, **H** shows help.

Stones collide with real momentum, curl more as they slow, and a stone that
stops short of the hog line is removed. The team with the stone closest to
the button scores one point per stone nearer than the opponent's best.
Hammer (last stone) passes to the team that did not score; a blank end
keeps it. The Teal AI draws, guards, and plays takeouts with human-ish error.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` with the vendored
make.fun library in `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the game (`game/index.html?shot=1` … `?shot=4`).

## License

MIT — see [LICENSE](LICENSE).
