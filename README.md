# Gull Rock Light

[![make.fun: best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/www59979316-create/gull-rock-light-3/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/www59979316-create/gull-rock-light-3/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click adventure, painted entirely in code on a canvas.

For three nights the great lamp of Gull Rock has stood dark, and keeper Tomas is
down with a fever. At dawn the mail ship *Petrel* rounds the point — and she
steers by that lamp. You are Wren, the keeper's apprentice, seventeen years old
and the only working pair of legs on the rock. Light the lamp before first grey.

## The night, in order

1. **Read the harbour letter** in your satchel (click it, then click it again) —
   Harbourmaster Cobb sets out the stakes.
2. **Use the brass key on the cabinet** in the cottage to reach the lamp oil.
3. **Take the oil flask** from the open cabinet.
4. **Talk to Tomas.** His dialogue follows your progress — and he gives you his
   striker, forty years unfailed.
5. **Try the well crank** out in the yard. Rust has welded it fast; muscle won't
   do it.
6. **Use the oil flask on the crank**, then **take the crank**.
7. **Use the crank on the winch** beside the tower door — the chain draws the
   door wide, and the crank stays in the winch.
8. **Climb to the lamp room** and **open the shutters**: there, on the black
   water, is the Petrel's light.
9. **Use the striker on the great lamp.** Steel kisses flint — and Gull Rock
   lights. An ending card records your time and your clicks.

Three scenes (the keeper's cottage, the cliff yard, the lamp room), five
satchel items, one progress-aware keeper, and a seagull with strong opinions.
Click to walk and to use; click a satchel item, then a thing, to use the one on
the other; hover to see what things are called; Space advances talk. All art is
drawn in code, all sound is synthesized with WebAudio, and there is no build
step and no network request: `game/` is plain static files.

## Run it

```sh
node serve.ts            # serves game/ at http://localhost:8080
# or hand it in the way the grader does:
MAKEFUN_OUTPUT_DIR=out node main.ts   # copies game/ + screenshots/ to out/, writes out/dossier.json
```

Screenshots are posed by the game itself: `game/index.html?shot=cover`,
`?shot=yard` and `?shot=lamp` (see `shots.json`).

---

<sub>Built for [make.fun](https://make.fun/?ref=sxe109jd) — Gull Rock Light, an entry to *best-point-and-click-game-20261206-2000*.</sub>
