// Drawing the frame around the scene: the HUD, the hotspot outlines and labels
// that make them look usable, the dialogue box, the inventory strip and the win
// panel. It reads state.js's state and never changes it. The canvas is scaled
// to fit the window, the margin filled with the backdrop colour.
import { FIELD, HOTSPOTS, INVENTORY_HEIGHT, INVENTORY_TOP, PALETTE, SCENE_BOTTOM } from './config.js';
import { drawScene } from './art.js';

const FONT = 'Georgia, "Times New Roman", serif';
const SANS = 'Verdana, Geneva, sans-serif';

/** The inventory slots, laid out left to right; input.js uses the same boxes. */
export function inventorySlots(state) {
  const slots = [];
  const slotW = 150;
  const slotH = 54;
  const gap = 12;
  const total = state.inventory.length * (slotW + gap) - gap;
  let x = (FIELD.width - total) / 2;
  for (let i = 0; i < state.inventory.length; i += 1) {
    slots.push({ x, y: INVENTORY_TOP + 9, w: slotW, h: slotH, item: state.inventory[i] });
    x += slotW + gap;
  }
  return slots;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const fonts = new Map();
  function text(value, x, y, size, color, align, font = SANS) {
    const key = `${size}:${font}`;
    if (!fonts.has(key)) fonts.set(key, `${size}px ${font}`);
    ctx.font = fonts.get(key);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(value, x, y);
  }

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  /** A small vector icon for an inventory item, drawn in a 40x40 box. */
  function drawItemIcon(itemId, x, y) {
    ctx.save();
    ctx.translate(x, y);
    if (itemId === 'key') {
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-6, 0, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.lineTo(16, 0);
      ctx.moveTo(10, 0);
      ctx.lineTo(10, 7);
      ctx.moveTo(16, 0);
      ctx.lineTo(16, 7);
      ctx.stroke();
    } else if (itemId === 'matches') {
      ctx.fillStyle = '#a33327';
      ctx.fillRect(-14, -10, 28, 20);
      ctx.fillStyle = '#f5ead2';
      ctx.fillRect(-14, -10, 28, 6);
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, 2);
      ctx.lineTo(8, 2);
      ctx.moveTo(-6, 7);
      ctx.lineTo(4, 7);
      ctx.stroke();
    } else if (itemId === 'oil') {
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(-8, -8, 18, 22);
      ctx.beginPath();
      ctx.moveTo(10, -4);
      ctx.lineTo(18, -12);
      ctx.lineTo(18, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-4, -14, 8, 6);
      ctx.fillStyle = '#2c211a';
      ctx.fillRect(2, 2, 6, 6);
    }
    ctx.restore();
  }

  /** The hotspot outlines and their name tags: always visible, bright on hover. */
  function drawHotspots(state, t) {
    const pulse = 0.55 + Math.sin(t * 3) * 0.2;
    for (const h of HOTSPOTS) {
      const active = state.hover === h.id || state.focusIndex === HOTSPOTS.indexOf(h);
      ctx.save();
      ctx.strokeStyle = active ? PALETTE.hotspot : `rgba(255, 215, 102, ${pulse})`;
      ctx.lineWidth = active ? 3 : 2;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -t * 12;
      if (h.kind === 'circle') {
        ctx.beginPath();
        ctx.arc(h.cx, h.cy, h.r + 6, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.strokeRect(h.x - 6, h.y - 6, h.w + 12, h.h + 12);
      }
      ctx.setLineDash([]);
      // The name tag by the hotspot, so each one reads as usable at a glance.
      // Low hotspots wear it above them, high ones below, so no tag ever hides
      // the dialogue box or the inventory strip.
      const label = h.label;
      ctx.font = `600 15px ${SANS}`;
      const tw = ctx.measureText(label).width;
      const lx = h.kind === 'circle' ? h.cx : h.x + h.w / 2;
      const ly = h.labelAt === 'above'
        ? (h.kind === 'circle' ? h.cy - h.r - 14 : h.y - 14)
        : (h.kind === 'circle' ? h.cy + h.r + 30 : h.y + h.h + 26);
      ctx.fillStyle = active ? 'rgba(20, 14, 8, 0.92)' : 'rgba(20, 14, 8, 0.75)';
      ctx.beginPath();
      ctx.roundRect(lx - tw / 2 - 10, ly - 19, tw + 20, 26, 8);
      ctx.fill();
      ctx.strokeStyle = active ? PALETTE.hotspot : 'rgba(242, 193, 78, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      text(label, lx, ly, 15, active ? '#ffe9a8' : PALETTE.text, 'center');
      ctx.restore();
    }
  }

  /** The objective line and the click count, top of the frame. */
  function drawHud(state) {
    ctx.fillStyle = 'rgba(13, 21, 32, 0.72)';
    ctx.fillRect(0, 0, FIELD.width, 40);
    const goal = state.flags.lampLit
      ? 'The light is back on — the ships are safe.'
      : 'Light the lamp before the storm hits.';
    text('THE LIGHTHOUSE KEEPER’S LAST NIGHT', 18, 26, 15, PALETTE.gold, 'left');
    text(goal, FIELD.width / 2, 26, 15, PALETTE.text, 'center');
    text(`Clicks: ${state.clicks}`, FIELD.width - 18, 26, 15, PALETTE.muted, 'right');
  }

  /** The dialogue box: who is speaking, and what they say. It sits in its own
   * band at the bottom of the scene, clear of every hotspot and of Mira. */
  function drawDialogue(state) {
    const line = state.dialogue;
    if (!line) return;
    const x = 60;
    const y = 566;
    const w = FIELD.width - 120;
    const h = 82;
    ctx.fillStyle = PALETTE.panel;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
    text(line.who, x + 24, y + 30, 15, PALETTE.dialogueName, 'left');
    text(line.text, x + 24, y + 62, 20, PALETTE.text, 'left', FONT);
    text('click a hotspot to continue', x + w - 24, y + 30, 13, PALETTE.muted, 'right');
  }

  /** The inventory strip: two or three objects, the selected one raised and gold. */
  function drawInventory(state) {
    ctx.fillStyle = PALETTE.inventoryBg;
    ctx.fillRect(0, INVENTORY_TOP, FIELD.width, INVENTORY_HEIGHT);
    ctx.fillStyle = PALETTE.inventoryEdge;
    ctx.fillRect(0, INVENTORY_TOP, FIELD.width, 2);
    text('INVENTORY', 18, INVENTORY_TOP + 44, 13, PALETTE.muted, 'left');
    const slots = inventorySlots(state);
    for (let i = 0; i < slots.length; i += 1) {
      const s = slots[i];
      const selected = state.selected === s.item.id;
      ctx.fillStyle = selected ? '#3a2f16' : PALETTE.slotBg;
      ctx.beginPath();
      ctx.roundRect(s.x, s.y, s.w, s.h, 8);
      ctx.fill();
      ctx.strokeStyle = selected ? PALETTE.selected : PALETTE.inventoryEdge;
      ctx.lineWidth = selected ? 3 : 1.5;
      ctx.stroke();
      drawItemIcon(s.item.id, s.x + 30, s.y + s.h / 2);
      text(s.item.name, s.x + 52, s.y + 23, 15, selected ? '#ffe9a8' : PALETTE.text, 'left');
      text(selected ? 'in hand' : 'click to pick up', s.x + 52, s.y + 42, 11, PALETTE.muted, 'left');
    }
    const hint = state.selected
      ? 'Esc puts it down'
      : 'Tab cycles hotspots · Enter uses one · 1–3 pick up items';
    text(hint, FIELD.width - 18, INVENTORY_TOP + 44, 13, PALETTE.muted, 'right');
  }

  /** The win panel, over the lit scene: the night saved, in how many clicks. */
  function drawWin(state, now) {
    const seconds = Math.max(0, Math.floor((state.wonAt - state.startedAt) / 1000));
    ctx.fillStyle = 'rgba(10, 8, 6, 0.55)';
    ctx.fillRect(0, 0, FIELD.width, SCENE_BOTTOM);
    const w = 620;
    const h = 260;
    const x = (FIELD.width - w) / 2;
    const y = (SCENE_BOTTOM - h) / 2;
    ctx.fillStyle = PALETTE.panel;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 3;
    ctx.stroke();
    text('THE LIGHT IS BACK ON', FIELD.width / 2, y + 62, 34, PALETTE.gold, 'center', FONT);
    text('The beam sweeps the storm. Every ship out there', FIELD.width / 2, y + 112, 19, PALETTE.text, 'center', FONT);
    text('can find its way home tonight.', FIELD.width / 2, y + 140, 19, PALETTE.text, 'center', FONT);
    text(`Solved in ${state.clicks} clicks · ${seconds} seconds`, FIELD.width / 2, y + 182, 16, PALETTE.muted, 'center');
    text('Press Space or click to play again', FIELD.width / 2, y + 222, 16, PALETTE.gold, 'center');
  }

  /** Paint one frame: the scene, the hotspots, the HUD, the dialogue and the strip. */
  function draw(state, t, now) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.backdrop;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    drawScene(ctx, t, state.flags);
    drawHotspots(state, t);
    drawHud(state);
    drawDialogue(state);
    drawInventory(state);
    if (state.flags.won && now - state.wonAt > 1200) drawWin(state, now);
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, view };
}
