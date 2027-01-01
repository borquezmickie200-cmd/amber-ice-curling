# Amber Ice — Curling

An original, complete top-down curling game in a single static file.
Open `game/index.html` in a desktop browser — no build step, no network
requests, no external assets.

You play **Amber** against the **Teal** AI over 4 ends, 6 stones per team
per end. The hammer (last stone) starts with Amber and passes to the team
that did not score; a blanked end keeps the hammer where it is. Only the
team with the stone closest to the button scores, one point per stone
beating the opponent's best.

## How to play

- **Aim** — move the mouse, or use `↑` / `↓`. The dotted line previews the
  stone's path including curl.
- **Throw** — hold mouse or `Space` to charge power, release to throw.
  About one-third power draws to the button; full power is a takeout.
- **Spin** — `A` curls one way, `D` the other. The stone bends more as it
  slows down, like real ice.
- **Sweep** — while your stone slides, hold mouse or `S`. Sweeping makes it
  carry farther, curl less, and leaves a frost brush trail.
- A thrown stone that stops short of the hog line is removed. Stones that
  leave the side of the sheet or pass the back line are out of play.
- `Enter` advances after an end, `R` restarts the match, `M` toggles sound.
  Buttons above the sheet offer a demo scene, sound toggle, and restart.

The Teal AI draws to the house and attempts takeouts on Amber stones
sitting in it, compensating for curl.

## Structure

- `game/index.html` — the whole game: HTML, CSS, canvas rendering,
  physics (friction, curl, sweeping, stone collisions), AI, HUD showing
  end, score, hammer, and stones left, plus WebAudio sound effects.
- `game/index.html?demo` — a staged mid-match scene.
- `game/index.html?shot=1` … `?shot=4` — 1280×480 screenshot scenes
  (house battle, aiming, sweeping, end scoring) for entry screenshots.
- `LICENSE` — MIT.
- `STATUS.md` — preparation status and what remains before any submission.

## Status

Prepared locally for the free make.fun bounty "Make the best curling game"
(deadline 2027-01-05 05:25 Asia/Shanghai). **Not submitted.**
The kit was audited on 2027-01-01 (all 24 kit files match `kit.json`
checksums; `vendor/makefun-game.ts` has no network or process access) and
copied unchanged into `vendor/`. `main.ts` builds `game/`, `screenshots/`
and `dossier.json` deterministically. Four real screenshots are in
`screenshots/`. Still pending, each needing Borquez's approval first:
bundling the AI session transcripts with the kit CLI, the choice of
public GitHub repository vs source bundle, and the submission itself.
