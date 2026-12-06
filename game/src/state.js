// The game state and its rules: what Mira carries, what is open or lit, what
// happens when the player clicks a hotspot (with or without an item in hand),
// and when the night is won. The renderer only reads this; it never changes it.
import { HOTSPOTS, ITEMS, LINES } from './config.js';

/** A fresh night: key and matches in hand, chest locked, lamp dark, cat unpetted. */
export function createState() {
  return {
    flags: {
      chestOpen: false,
      lampLit: false,
      catPetted: false,
      windowSeen: false,
      fireSeen: false,
      fireLit: false,
      won: false,
    },
    inventory: [ITEMS.key, ITEMS.matches],
    selected: null,
    dialogue: LINES.intro,
    clicks: 0,
    startedAt: 0,
    wonAt: 0,
    hover: null,
    focusIndex: 0,
    justWon: false,
  };
}

/** The hotspot whose shape holds point (x, y), or null. Circles and rectangles. */
export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    if (h.kind === 'circle') {
      const dx = x - h.cx;
      const dy = y - h.cy;
      if (dx * dx + dy * dy <= h.r * h.r) return h;
    } else if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      return h;
    }
  }
  return null;
}

/** The inventory slot whose box holds point (x, y); slots are laid out by render.js. */
export function inventorySlotAt(x, y, slots) {
  for (let i = 0; i < slots.length; i += 1) {
    const s = slots[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return i;
  }
  return -1;
}

function giveItem(state, item) {
  if (!state.inventory.some((held) => held.id === item.id)) state.inventory.push(item);
}

function say(state, line) {
  state.dialogue = line;
}

/** Use the selected inventory item on a hotspot. Returns the sound to play. */
function useItemOn(state, itemId, hotspotId) {
  const f = state.flags;
  if (itemId === 'key') {
    if (hotspotId === 'chest' && !f.chestOpen) {
      f.chestOpen = true;
      giveItem(state, ITEMS.oil);
      state.selected = 'oil';
      say(state, LINES.chestUnlocked);
      return 'unlock';
    }
    if (hotspotId === 'chest') { say(state, LINES.chestOpen); return 'click'; }
    if (hotspotId === 'lantern') { say(state, LINES.keyOnLantern); return 'click'; }
    if (hotspotId === 'cat') { say(state, LINES.keyOnCat); return 'click'; }
    if (hotspotId === 'window') { say(state, LINES.keyOnWindow); return 'click'; }
    if (hotspotId === 'fireplace') { say(state, LINES.keyOnFire); return 'click'; }
  }
  if (itemId === 'matches') {
    if (hotspotId === 'lantern' && !f.lampLit) { say(state, LINES.lanternMatches); return 'click'; }
    if (hotspotId === 'lantern') { say(state, LINES.lanternLitAgain); return 'click'; }
    if (hotspotId === 'chest' && !f.chestOpen) { say(state, LINES.matchesOnChest); return 'click'; }
    if (hotspotId === 'chest') { say(state, LINES.chestOpen); return 'click'; }
    if (hotspotId === 'fireplace' && !f.fireLit) {
      f.fireLit = true;
      say(state, LINES.fireMatches);
      return 'ignite';
    }
    if (hotspotId === 'fireplace') { say(state, LINES.fireAgain); return 'click'; }
    if (hotspotId === 'cat') { say(state, LINES.matchesOnCat); return 'click'; }
    if (hotspotId === 'window') { say(state, LINES.matchesOnWindow); return 'click'; }
  }
  if (itemId === 'oil') {
    if (hotspotId === 'lantern' && !f.lampLit) {
      f.lampLit = true;
      f.won = true;
      state.wonAt = performance.now();
      state.justWon = true;
      say(state, LINES.lanternLit);
      return 'win';
    }
    if (hotspotId === 'lantern') { say(state, LINES.lanternLitAgain); return 'click'; }
    if (hotspotId === 'chest') { say(state, LINES.oilOnChest); return 'click'; }
    if (hotspotId === 'cat') { say(state, LINES.oilOnCat); return 'click'; }
    if (hotspotId === 'window') { say(state, LINES.oilOnWindow); return 'click'; }
    if (hotspotId === 'fireplace') { say(state, LINES.oilOnFire); return 'click'; }
  }
  return 'click';
}

/** Look at or touch a hotspot with empty hands. Returns the sound to play. */
function touchHotspot(state, hotspotId) {
  const f = state.flags;
  if (hotspotId === 'lantern') {
    say(state, f.lampLit ? LINES.lanternLitAgain : LINES.lanternDark);
    return 'click';
  }
  if (hotspotId === 'chest') {
    say(state, f.chestOpen ? LINES.chestOpen : LINES.chestLocked);
    return 'click';
  }
  if (hotspotId === 'window') {
    if (f.lampLit) say(state, LINES.windowLit);
    else if (!f.windowSeen) { f.windowSeen = true; say(state, LINES.windowFirst); }
    else say(state, LINES.windowAgain);
    return 'click';
  }
  if (hotspotId === 'cat') {
    if (f.lampLit) say(state, LINES.catLit);
    else if (!f.catPetted) { f.catPetted = true; say(state, LINES.catFirst); }
    else say(state, LINES.catAgain);
    return 'purr';
  }
  if (hotspotId === 'fireplace') {
    if (!f.fireSeen) { f.fireSeen = true; say(state, LINES.fireFirst); }
    else say(state, LINES.fireAgain);
    return 'click';
  }
  return 'click';
}

/**
 * The player clicked a hotspot. With an item selected, the item is used on it
 * (and the selection clears, unless the use handed them the oil can); with
 * empty hands, Mira looks at or touches it. Returns the sound to play.
 */
export function clickHotspot(state, hotspotId) {
  state.clicks += 1;
  if (state.selected !== null) {
    const sound = useItemOn(state, state.selected, hotspotId);
    // Using the key on the chest hands Mira the oil can, already selected;
    // every other use puts the item back down.
    if (sound !== 'unlock') state.selected = null;
    return sound;
  }
  return touchHotspot(state, hotspotId);
}

/** The player clicked an inventory slot: pick the item up, or put it back down. */
export function clickInventory(state, index) {
  const item = state.inventory[index];
  if (!item) return 'click';
  state.clicks += 1;
  state.selected = state.selected === item.id ? null : item.id;
  return 'pickup';
}

/** Start a fresh night after winning (or from the win panel's button). */
export function restart(state) {
  const fresh = createState();
  fresh.startedAt = performance.now();
  return fresh;
}

/** Seconds since the night began, for the win panel. */
export function elapsedSeconds(state, now) {
  return Math.max(0, Math.floor((now - state.startedAt) / 1000));
}
