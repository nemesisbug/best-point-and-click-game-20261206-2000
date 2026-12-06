// Painting only: the cottage, the storm outside its round window, the fire,
// the chest, the lantern, Mira and Brine. Every shape is drawn from the
// numbers here — no image files, no fonts from the network. The functions take
// the time `t` in seconds so the rain, the fire and the cat's tail can move.
import { FIELD, PALETTE, SCENE_BOTTOM } from './config.js';

/** A rounded rectangle path, for panels, stones and the chest lid. */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A vertical gradient fill for a rectangle. */
function vgrad(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** The wall, the plank floor, the rug and the wall shelf with its bottles. */
function drawRoom(ctx) {
  vgrad(ctx, 0, 0, FIELD.width, 470, '#4a3626', PALETTE.wall);
  // Timber beams across the wall.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 0, FIELD.width, 14);
  ctx.fillRect(0, 300, FIELD.width, 12);
  ctx.fillRect(320, 14, 14, 286);
  ctx.fillRect(880, 14, 14, 286);
  // Plank floor.
  vgrad(ctx, 0, 470, FIELD.width, SCENE_BOTTOM - 470, PALETTE.floor, '#332312');
  ctx.strokeStyle = PALETTE.floorLine;
  ctx.lineWidth = 2;
  for (let y = 492; y < SCENE_BOTTOM; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
  }
  // The rug: deep red with a gold border, where Mira stands her watch.
  ctx.fillStyle = '#6e2a22';
  roundRect(ctx, 560, 486, 420, 70, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDim;
  ctx.lineWidth = 3;
  roundRect(ctx, 572, 494, 396, 54, 8);
  ctx.stroke();
  ctx.fillStyle = '#8a3a2e';
  roundRect(ctx, 700, 510, 140, 24, 6);
  ctx.fill();
  // Wall shelf with a ship in a bottle and two jars, right of the window.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(340, 330, 220, 10);
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(360, 298, 12, 32);
  ctx.fillRect(380, 290, 40, 40);
  ctx.fillStyle = '#9fc4e8';
  ctx.fillRect(384, 296, 32, 28);
  ctx.fillStyle = '#2c211a';
  ctx.beginPath();
  ctx.moveTo(392, 318);
  ctx.lineTo(400, 302);
  ctx.lineTo(408, 318);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(440, 302, 26, 28);
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.arc(453, 302, 13, Math.PI, 0);
  ctx.fill();
  // A framed chart of the bay on the far wall: the coast, the rocks, the light.
  ctx.strokeStyle = PALETTE.goldDim;
  ctx.lineWidth = 4;
  ctx.strokeRect(1180, 120, 76, 92);
  ctx.fillStyle = '#d8c49a';
  ctx.fillRect(1184, 124, 68, 84);
  ctx.fillStyle = '#7fa8c9';
  ctx.fillRect(1184, 124, 68, 50);
  ctx.fillStyle = '#d8c49a';
  ctx.beginPath();
  ctx.moveTo(1184, 174);
  ctx.quadraticCurveTo(1210, 158, 1222, 174);
  ctx.quadraticCurveTo(1236, 190, 1252, 178);
  ctx.lineTo(1252, 208);
  ctx.lineTo(1184, 208);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a33327';
  ctx.beginPath();
  ctx.arc(1218, 150, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a4a2a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(1218, 140);
  ctx.lineTo(1218, 160);
  ctx.moveTo(1208, 150);
  ctx.lineTo(1228, 150);
  ctx.stroke();
}

/** The round window: night sea, the lighthouse, rain on the glass, and — when the lamp is lit — its beam. */
function drawWindow(ctx, t, lit) {
  const cx = 196;
  const cy = 190;
  const r = 96;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  vgrad(ctx, cx - r, cy - r, r * 2, r * 2, PALETTE.windowNight, PALETTE.windowSea);
  // Moon and clouds.
  ctx.fillStyle = '#e8e4c8';
  ctx.beginPath();
  ctx.arc(cx + 58, cy - 62, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(160, 180, 210, 0.35)';
  ctx.beginPath();
  ctx.ellipse(cx - 40, cy - 70, 46, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 20, cy - 40, 56, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // The sea, with wave lines that drift with time.
  ctx.fillStyle = '#12283e';
  ctx.fillRect(cx - r, cy + 34, r * 2, r - 34);
  ctx.strokeStyle = '#3d6a8a';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    const y = cy + 52 + row * 18;
    ctx.beginPath();
    for (let x = cx - r; x <= cx + r; x += 8) {
      const wave = Math.sin((x + t * 40 + row * 30) / 26) * 3;
      if (x === cx - r) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  // The lighthouse on its rock, dark until the lamp is lit.
  ctx.fillStyle = '#0a1420';
  ctx.beginPath();
  ctx.moveTo(cx + 38, cy + 96);
  ctx.lineTo(cx + 52, cy + 40);
  ctx.lineTo(cx + 66, cy + 40);
  ctx.lineTo(cx + 80, cy + 96);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(cx + 48, cy + 28, 24, 14);
  ctx.fillStyle = '#0a1420';
  ctx.beginPath();
  ctx.moveTo(cx + 44, cy + 28);
  ctx.lineTo(cx + 76, cy + 28);
  ctx.lineTo(cx + 60, cy + 16);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    // The beam sweeps out of the lighthouse, left across the sea.
    const sweep = Math.sin(t * 0.7) * 0.35;
    ctx.save();
    ctx.translate(cx + 60, cy + 34);
    ctx.rotate(Math.PI + sweep);
    const beam = ctx.createLinearGradient(0, 0, 190, 0);
    beam.addColorStop(0, 'rgba(255, 233, 168, 0.85)');
    beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(190, -26);
    ctx.lineTo(190, 26);
    ctx.lineTo(0, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(cx + 50, cy + 30, 20, 10);
  }
  // Rain streaks on the glass, falling with time.
  ctx.strokeStyle = 'rgba(159, 196, 232, 0.55)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i += 1) {
    const seed = i * 37.7;
    const x = cx - r + ((seed * 13.3) % (r * 2));
    const y = cy - r + ((seed * 7.1 + t * 260) % (r * 2));
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + 14);
    ctx.stroke();
  }
  ctx.restore();
  // The brass frame and the crossbars.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

/** The fireplace: stone, a low fire that flares when matches are used on it. */
function drawFireplace(ctx, t, fireLit) {
  const x = 48;
  const y = 340;
  const w = 252;
  const h = 220;
  ctx.fillStyle = '#5a5a60';
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.fillStyle = '#6e6e74';
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      roundRect(ctx, x + 10 + col * 60, y + 12 + row * 28, 50, 20, 4);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#241a12';
  roundRect(ctx, x + 30, y + 120, w - 60, 84, 6);
  ctx.fill();
  // The fire: embers always, flames when the matches have been struck.
  const flicker = 0.75 + Math.sin(t * 9) * 0.15 + Math.sin(t * 23) * 0.1;
  const flameH = (fireLit ? 52 : 22) * flicker;
  const glow = ctx.createRadialGradient(x + w / 2, y + 168, 4, x + w / 2, y + 168, 110);
  glow.addColorStop(0, fireLit ? 'rgba(255, 154, 60, 0.5)' : 'rgba(255, 90, 31, 0.28)');
  glow.addColorStop(1, 'rgba(255, 90, 31, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 30, y + 60, w + 60, 150);
  ctx.fillStyle = PALETTE.ember;
  ctx.beginPath();
  ctx.ellipse(x + w / 2 - 24, y + 188, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + w / 2 + 22, y + 190, 22, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.fire;
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 26, y + 192);
  ctx.quadraticCurveTo(x + w / 2 - 30, y + 192 - flameH, x + w / 2, y + 192 - flameH - 12);
  ctx.quadraticCurveTo(x + w / 2 + 30, y + 192 - flameH, x + w / 2 + 26, y + 192);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a5a2a';
  ctx.fillRect(x + w / 2 - 34, y + 184, 68, 8);
  // The mantel: a kettle and a framed photo of a ship.
  ctx.fillStyle = '#2c211a';
  ctx.fillRect(x - 6, y - 12, w + 12, 14);
  ctx.fillStyle = '#3a3a44';
  ctx.beginPath();
  ctx.arc(x + 52, y - 28, 16, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x + 36, y - 28, 32, 12);
  ctx.strokeStyle = PALETTE.goldDim;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 180, y - 46, 62, 34);
  ctx.fillStyle = '#1d3a52';
  ctx.fillRect(x + 183, y - 43, 56, 28);
  ctx.fillStyle = '#f5ead2';
  ctx.beginPath();
  ctx.moveTo(x + 194, y - 22);
  ctx.lineTo(x + 202, y - 34);
  ctx.lineTo(x + 210, y - 22);
  ctx.closePath();
  ctx.fill();
}

/** The sea chest: iron-bound, locked, and — once opened — glowing faintly from inside. */
function drawChest(ctx, open) {
  const x = 946;
  const y = 410;
  const w = 252;
  const h = 150;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 6, w / 2, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.chestWood;
  roundRect(ctx, x, y + 40, w, h - 40, 6);
  ctx.fill();
  ctx.strokeStyle = '#4a2c14';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + (w / 4) * i, y + 44);
    ctx.lineTo(x + (w / 4) * i, y + h);
    ctx.stroke();
  }
  // The lid, shut or swung open.
  if (open) {
    ctx.save();
    ctx.translate(x + 8, y + 44);
    ctx.rotate(-1.1);
    ctx.fillStyle = '#7d4f28';
    roundRect(ctx, 0, -52, w - 16, 52, 10);
    ctx.fill();
    ctx.fillStyle = PALETTE.chestTrim;
    ctx.fillRect(20, -52, 14, 52);
    ctx.fillRect(w - 50, -52, 14, 52);
    ctx.restore();
    const glow = ctx.createRadialGradient(x + w / 2, y + 60, 4, x + w / 2, y + 60, 120);
    glow.addColorStop(0, 'rgba(242, 193, 78, 0.35)');
    glow.addColorStop(1, 'rgba(242, 193, 78, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x, y - 10, w, 120);
  } else {
    ctx.fillStyle = '#7d4f28';
    roundRect(ctx, x, y, w, 52, 12);
    ctx.fill();
    ctx.fillStyle = PALETTE.chestTrim;
    ctx.fillRect(x + 20, y, 14, 52);
    ctx.fillRect(x + w - 34, y, 14, 52);
    ctx.fillRect(x + 20, y + 40, w - 40, 8);
    // The lock.
    ctx.fillStyle = '#2c2c34';
    roundRect(ctx, x + w / 2 - 18, y + 30, 36, 30, 5);
    ctx.fill();
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 45, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + w / 2 - 2, y + 45, 4, 10);
  }
  // Iron bands and feet.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(x + 20, y + 40, 14, h - 40);
  ctx.fillRect(x + w - 34, y + 40, 14, h - 40);
  ctx.fillRect(x, y + h - 6, 26, 8);
  ctx.fillRect(x + w - 26, y + h - 6, 26, 8);
}

/** The brass lantern, hanging from its chain: dark glass, or a warm glow once lit. */
function drawLantern(ctx, t, lit) {
  const cx = 642;
  const sway = Math.sin(t * 0.8) * 3;
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(642, 0);
  ctx.lineTo(cx + sway, 96);
  ctx.stroke();
  ctx.save();
  ctx.translate(sway, 0);
  // The glow spills across the wall when the lamp burns.
  if (lit) {
    const glow = ctx.createRadialGradient(cx, 190, 10, cx, 190, 260);
    glow.addColorStop(0, 'rgba(255, 233, 168, 0.4)');
    glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 260, -40, 520, 560);
    // A shaft of light down to the floor.
    const shaft = ctx.createLinearGradient(cx, 240, cx, 560);
    shaft.addColorStop(0, 'rgba(255, 233, 168, 0.28)');
    shaft.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = shaft;
    ctx.beginPath();
    ctx.moveTo(cx - 34, 240);
    ctx.lineTo(cx + 34, 240);
    ctx.lineTo(cx + 110, 560);
    ctx.lineTo(cx - 110, 560);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 18, 96);
  ctx.lineTo(cx + 18, 96);
  ctx.lineTo(cx + 10, 116);
  ctx.lineTo(cx - 10, 116);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, 104, 8, 0, Math.PI * 2);
  ctx.fill();
  // The glass: dark panes, or lit panes with a flame inside.
  ctx.fillStyle = lit ? PALETTE.lampGlass : PALETTE.lampDark;
  ctx.beginPath();
  ctx.moveTo(cx - 40, 116);
  ctx.lineTo(cx + 40, 116);
  ctx.lineTo(cx + 30, 236);
  ctx.lineTo(cx - 30, 236);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, 116);
  ctx.lineTo(cx, 236);
  ctx.moveTo(cx - 40, 176);
  ctx.lineTo(cx + 40, 176);
  ctx.stroke();
  if (lit) {
    const flicker = 0.85 + Math.sin(t * 11) * 0.1 + Math.sin(t * 27) * 0.05;
    ctx.fillStyle = PALETTE.fire;
    ctx.beginPath();
    ctx.ellipse(cx, 196, 10 * flicker, 26 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(cx, 200, 5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 30, 236);
  ctx.lineTo(cx + 30, 236);
  ctx.lineTo(cx + 18, 254);
  ctx.lineTo(cx - 18, 254);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Mira, the keeper: red coat, yellow scarf, hair in a bun, watching the lamp. */
function drawMira(ctx, t) {
  const x = 800;
  const feet = 556;
  const bob = Math.sin(t * 1.4) * 1.5;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 4, 52, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Boots.
  ctx.fillStyle = '#2c211a';
  ctx.fillRect(x - 34, feet - 18, 26, 18);
  ctx.fillRect(x + 8, feet - 18, 26, 18);
  // The red coat, flaring to the knees.
  ctx.fillStyle = PALETTE.miraCoat;
  ctx.beginPath();
  ctx.moveTo(x - 30, feet - 16);
  ctx.quadraticCurveTo(x - 52, feet - 150, x - 26, feet - 196);
  ctx.lineTo(x + 26, feet - 196);
  ctx.quadraticCurveTo(x + 52, feet - 150, x + 30, feet - 16);
  ctx.closePath();
  ctx.fill();
  // Coat buttons and belt.
  ctx.fillStyle = PALETTE.gold;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(x, feet - 90 - i * 34, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#5a1f18';
  ctx.fillRect(x - 34, feet - 74, 68, 10);
  // Arms: one held out toward the lantern, one at her side.
  ctx.strokeStyle = PALETTE.miraCoat;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, feet - 178);
  ctx.lineTo(x - 78, feet - 150);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 22, feet - 178);
  ctx.lineTo(x + 34, feet - 96);
  ctx.stroke();
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(x - 80, feet - 148, 9, 0, Math.PI * 2);
  ctx.fill();
  // The yellow scarf, its end fluttering.
  ctx.fillStyle = PALETTE.miraScarf;
  ctx.fillRect(x - 24, feet - 206, 48, 16);
  ctx.save();
  ctx.translate(x + 20, feet - 192);
  ctx.rotate(0.35 + Math.sin(t * 2.2) * 0.12);
  ctx.fillRect(0, -6, 46, 12);
  ctx.restore();
  // Head, hair in a bun, eyes on the lamp.
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(x, feet - 228 + bob, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(x, feet - 236 + bob, 26, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 4, feet - 258 + bob, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(x - 12, feet - 230 + bob, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a34a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x - 8, feet - 216 + bob, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

/** Brine the cat, sitting by the hearth, tail swaying, eyes half shut. */
function drawCat(ctx, t, petted) {
  const x = 430;
  const feet = 556;
  const sway = Math.sin(t * 1.8) * 6;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(x, feet + 2, 46, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // The tail, curled around her paws.
  ctx.strokeStyle = PALETTE.catFur;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 34, feet - 8);
  ctx.quadraticCurveTo(x + 62, feet - 6, x + 52 + sway, feet - 34);
  ctx.stroke();
  // Body and haunches.
  ctx.fillStyle = PALETTE.catFur;
  ctx.beginPath();
  ctx.ellipse(x, feet - 34, 34, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.catBelly;
  ctx.beginPath();
  ctx.ellipse(x - 6, feet - 26, 18, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head, ears, and — when petted — happily shut eyes.
  ctx.fillStyle = PALETTE.catFur;
  ctx.beginPath();
  ctx.arc(x - 6, feet - 78, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 24, feet - 92);
  ctx.lineTo(x - 28, feet - 112);
  ctx.lineTo(x - 12, feet - 96);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 10, feet - 96);
  ctx.lineTo(x + 16, feet - 112);
  ctx.lineTo(x + 22, feet - 92);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8a8b8';
  ctx.beginPath();
  ctx.moveTo(x - 22, feet - 94);
  ctx.lineTo(x - 25, feet - 106);
  ctx.lineTo(x - 14, feet - 96);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 12, feet - 96);
  ctx.lineTo(x + 15, feet - 106);
  ctx.lineTo(x + 20, feet - 94);
  ctx.closePath();
  ctx.fill();
  if (petted) {
    ctx.strokeStyle = '#241a12';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x - 14, feet - 80, 5, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 2, feet - 80, 5, Math.PI, 0);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ffd766';
    ctx.beginPath();
    ctx.arc(x - 14, feet - 80, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 2, feet - 80, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#c98a8a';
  ctx.beginPath();
  ctx.moveTo(x - 8, feet - 70);
  ctx.lineTo(x - 2, feet - 70);
  ctx.lineTo(x - 5, feet - 66);
  ctx.closePath();
  ctx.fill();
}

/** The whole scene, in order: room, window, fireplace, chest, lantern, Mira, cat. */
export function drawScene(ctx, t, flags) {
  drawRoom(ctx);
  drawWindow(ctx, t, flags.lampLit);
  drawFireplace(ctx, t, flags.fireLit);
  drawChest(ctx, flags.chestOpen);
  drawLantern(ctx, t, flags.lampLit);
  drawMira(ctx, t);
  drawCat(ctx, t, flags.catPetted);
}
