// Input only: the mouse and the keyboard, turned into game actions. The
// pointer is tracked in playfield coordinates (1280x720) whatever the window
// size, the cursor answers at once over a hotspot or an inventory slot, and
// Tab cycles the hotspots for players who prefer the keyboard.
import { FIELD, HOTSPOTS } from './config.js';
import { clickHotspot, clickInventory, hotspotAt, inventorySlotAt } from './state.js';
import { inventorySlots } from './render.js';

/** The actions the loop reads each frame: confirm, cycle, deselect, pick-up. */
export const ACTION_CONFIRM = 1;
export const ACTION_CYCLE = 2;
export const ACTION_DESELECT = 4;
export const ACTION_DIGIT = 8;

export function createInput(canvas, renderer) {
  let actions = 0;
  let digit = 0;
  let mouse = { x: -1, y: -1 };
  let clicked = null;
  let keyHandler = null;

  function toField(event) {
    const rect = canvas.getBoundingClientRect();
    const view = renderer.view;
    const px = (event.clientX - rect.left) * (canvas.width / rect.width);
    const py = (event.clientY - rect.top) * (canvas.height / rect.height);
    return { x: (px - view.x) / view.scale, y: (py - view.y) / view.scale };
  }

  function onMove(event) {
    mouse = toField(event);
  }

  function onClick(event) {
    const p = toField(event);
    mouse = p;
    clicked = p;
  }

  function onKey(event) {
    if (event.repeat) return;
    if (event.key === ' ' || event.key === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (event.key === 'Tab') {
      actions |= ACTION_CYCLE;
      event.preventDefault();
    } else if (event.key === 'Escape') {
      actions |= ACTION_DESELECT;
    } else if (event.key >= '1' && event.key <= '9') {
      digit = Number(event.key);
      actions |= ACTION_DIGIT;
    }
  }

  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('click', onClick);
  keyHandler = onKey;
  window.addEventListener('keydown', keyHandler);

  /** The actions since the last call, then cleared; the digit with them. */
  function takeActions() {
    const taken = actions;
    const takenDigit = digit;
    actions = 0;
    digit = 0;
    return { taken, digit: takenDigit };
  }

  /**
   * Handle the mouse for this frame: hover (for the cursor and the outlines),
   * and a click on a hotspot or an inventory slot. Once the win panel is up,
   * a click anywhere starts a fresh night. Returns the sound to play, or
   * 'restart' for a fresh night, or null when the frame had no click.
   */
  function handleMouse(state, now) {
    const slots = inventorySlots(state);
    const overSlot = mouse.x >= 0 ? inventorySlotAt(mouse.x, mouse.y, slots) : -1;
    const overHotspot = mouse.x >= 0 ? hotspotAt(mouse.x, mouse.y) : null;
    state.hover = overHotspot ? overHotspot.id : null;
    const over = overHotspot || overSlot >= 0;
    canvas.style.cursor = over ? 'pointer' : 'default';
    if (clicked === null) return null;
    const p = clicked;
    clicked = null;
    if (state.flags.won && now - state.wonAt > 1200) return 'restart';
    const slot = inventorySlotAt(p.x, p.y, slots);
    if (slot >= 0) return clickInventory(state, slot);
    const hotspot = hotspotAt(p.x, p.y);
    if (hotspot) return clickHotspot(state, hotspot.id);
    return null;
  }

  /** Handle the keyboard for this frame. Returns the sound to play, or null. */
  function handleKeys(state, input, now) {
    const taken = input.taken;
    if (taken & ACTION_CYCLE) {
      state.focusIndex = (state.focusIndex + 1) % HOTSPOTS.length;
      state.hover = HOTSPOTS[state.focusIndex].id;
      return 'click';
    }
    if (taken & ACTION_CONFIRM) {
      if (state.flags.won && now - state.wonAt > 1200) return 'restart';
      const hotspot = HOTSPOTS[state.focusIndex];
      if (hotspot) return clickHotspot(state, hotspot.id);
    }
    if (taken & ACTION_DESELECT) {
      state.selected = null;
      return 'click';
    }
    if (taken & ACTION_DIGIT && input.digit >= 1 && input.digit <= state.inventory.length) {
      return clickInventory(state, input.digit - 1);
    }
    return null;
  }

  return { takeActions, handleMouse, handleKeys, mouse };
}
