# IRONCURRENT — flip the current, the plates move, wood does not

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-ironcurrent-r50-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-ironcurrent-r50-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

Turn-based tactics where the terrain itself is contested. Flipping
polarity does two coupled things at once: every **iron plate** on the
board slides 3 tiles toward the active pole **carrying every unit
standing on it**, and iron units standing off a plate drag exactly
`7 − mass` tiles. Crash damage is exactly `tiles slid × 6` into spike
reefs and walls; flood lanes drown for `4 × depth` per turn.
**Wood** rafts and **cork** units never move. The enemy flips polarity
and anchors plates on its own turn, so plate ownership is fought over
every round — anchor a plate to contest it, unmoor the enemy's anchor
to take it back. Every forecast, intent and price is printed exact
before you confirm: no dice, no hit%.

The decision on the cover: flip NORTH and the Iron Eel's plate carries
the 58 HP boss 3 tiles into the spike reef for −18, while the Hound
drags into overwatch for −9 — but your own plate slides too, carrying
Bram (26 HP) into the Brute's bite for −11. Flip SOUTH for 2 charge
and flood the Eel instead, or anchor your plate for 1 charge and let
only his plate move, exposing your anchor crew to his −13 bite. Blind
END TURN lets the Eel flip first: your plate slides 3 and Bram goes
26→9 in the reef.

## Scale

9 basins · 108 maps · 30 classes (6 materials × 5 roles) · 150 skills
· 80 relics · 22 bosses · 32 terrains · 324 stars. Counts are array
lengths generated in `game/src/data.js`.

## Play

Open `game/index.html` in a desktop browser (works offline, file://).
Keys: `1`/`2`/`3` preview priced plans, `Enter` confirm flip, `Z`
undo, `E` end turn (enemy flips back), `Tab` cycle cover / resolved /
codex / forge. Mouse clicks the plan cards and END TURN.

## Layout

- `game/` — the static game (classic scripts, no build step)
- `screenshots/` — 1024×640 cover / resolved / codex / forge shots
- `main.ts` — dossier hand-in for the make.fun kit

MIT licensed; see `LICENSE`.
