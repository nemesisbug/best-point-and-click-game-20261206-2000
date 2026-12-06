# The Lighthouse Keeper's Last Night

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000/nemesisbug/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nemesisbug/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nemesisbug/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click adventure for the make.fun bounty
[best-point-and-click-game-20261206-2000](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
One stormy night, one dark lamp, one keeper who refuses to let the ships down.

## The game

Mira keeps the lighthouse on the cliff — but tonight the lamp in her cottage
has gone dark, the storm is rolling in off the bay, and the oil is locked in
her sea chest. Click the hotspots to look around: the brass lantern, the round
window, the sea chest, Brine the cat, and the fireplace. Pick up the brass key,
unlock the chest, take the oil can, and light the lamp before the storm hits.

- **Five hotspots**, each with its own lines — and the cat remembers being petted.
- **A three-step puzzle** solved from the story: key → chest → oil → lamp.
- **Inventory strip** with the items in hand; click an item, then a hotspot, to use it.
- **Keyboard play**: Tab cycles hotspots, Enter uses the focused one, 1–3 pick up items, Esc puts an item down, Space restarts after winning.
- **A painted scene**: rain on the round window, the lighthouse in the dark, a low fire, and the lamp's beam sweeping the sea once it burns again.
- **Synthesized sound**: clicks, unlocks and a win arpeggio from WebAudio — no sound files.

## Play it

Open `game/index.html` in desktop Chrome (serve `game/` from any static server,
or run `node serve.ts` in the kit's starter layout). No build step, no network
requests — every file the game loads lives under `game/`.

## Layout

- `game/index.html` — the page; a full-window canvas.
- `game/src/main.js` — boot and the one loop; `?shot=cover|puzzle|light` stages a scene for a screenshot.
- `game/src/config.js` — the playfield, the palette, the hotspots and every line of dialogue.
- `game/src/state.js` — the state and the puzzle rules: what opens, what lights, what wins.
- `game/src/art.js` — the painted scene: the room, the storm window, the fire, the chest, the lantern, Mira and Brine.
- `game/src/render.js` — the frame: HUD, hotspot outlines and labels, dialogue box, inventory strip, win panel.
- `game/src/input.js` — mouse and keyboard, in playfield coordinates.
- `game/src/audio.js` — the tiny WebAudio synth.
- `game/src/shots.js` — the three staged screenshot scenes.
- `screenshots/` — staged renders of the game's own code, taken in a browser
  with `?shot=cover|puzzle|light` (the cover first by name).
- `main.ts` — the make.fun entry program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
