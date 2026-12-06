// The staged scenes behind ?shot=cover|puzzle|light. Each one sets a fresh
// state to one real moment of the game — the opening, the chest just opened,
// the lamp just lit — and hands back the fixed time to paint it at, so the
// frame is what a short game really looks like and the same shot always gives
// the same frame. Nothing here invents a scene the game cannot reach.
import { ITEMS, LINES } from './config.js';
import { createState } from './state.js';

/** The moment the cover shows: the dark lamp, the key and matches in hand. */
function stageCover(state) {
  state.hover = 'lantern';
  state.focusIndex = 0;
  state.dialogue = LINES.intro;
  return 4.2;
}

/** The moment the puzzle turns: the chest open, the oil can in hand. */
function stagePuzzle(state) {
  state.flags.chestOpen = true;
  state.inventory = [ITEMS.key, ITEMS.matches, ITEMS.oil];
  state.selected = 'oil';
  state.hover = 'lantern';
  state.focusIndex = 0;
  state.clicks = 3;
  state.dialogue = LINES.chestUnlocked;
  return 9.6;
}

/** The moment the night is won: the lamp lit, the beam out over the sea. */
function stageLight(state) {
  state.flags.chestOpen = true;
  state.flags.lampLit = true;
  state.flags.won = true;
  state.flags.catPetted = true;
  state.inventory = [ITEMS.key, ITEMS.matches, ITEMS.oil];
  state.selected = null;
  state.hover = 'window';
  state.focusIndex = 1;
  state.clicks = 6;
  state.startedAt = 0;
  state.wonAt = 1000;
  state.dialogue = LINES.lanternLit;
  return 12.4;
}

/**
 * Set a fresh state to the named scene (cover, puzzle or light; any other name
 * is cover) and return the fixed time, in seconds, to paint it at.
 */
export function stageShot(name) {
  const state = createState();
  state.startedAt = 0;
  if (name === 'puzzle') return { state, time: stagePuzzle(state) };
  if (name === 'light') return { state, time: stageLight(state) };
  return { state, time: stageCover(state) };
}
