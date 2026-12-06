// Boot and the one loop: the mouse and keyboard are read every frame, the
// renderer paints what is there, and the clock drives the rain, the fire and
// the cat's tail. The game plays in the cottage: click a hotspot to look at it,
// pick up an item and click a hotspot to use it there, and light the lamp
// before the storm hits. Tab cycles the hotspots, Enter uses the focused one.
//
// ?shot=cover|puzzle|light stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.
import { createState, restart } from './state.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);
const audio = createAudio();

/** The status line screen readers announce, kept in step with the dialogue. */
function announce(state) {
  status.textContent = state.dialogue ? `${state.dialogue.who}: ${state.dialogue.text}` : '';
}

function runShot(name) {
  const { state, time } = stageShot(name);
  let painted = 0;
  function paint() {
    // A fixed `now` just after the win, so the win panel stays down and the
    // lit scene itself is what the screenshot shows.
    renderer.draw(state, time, 1000);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  announce(state);
  requestAnimationFrame(paint);
}

function runGame() {
  let state = createState();
  state.startedAt = performance.now();
  const input = createInput(canvas, renderer);
  let lastSpoken = state.dialogue ? state.dialogue.text : '';

  /** A sound name, or 'restart' for a fresh night after winning. */
  function playSound(sound) {
    if (sound === null || sound === undefined) return;
    if (sound === 'restart') {
      state = restart(state);
      lastSpoken = state.dialogue ? state.dialogue.text : '';
      announce(state);
      return;
    }
    audio.play(sound);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const t = now / 1000;
    const taken = input.takeActions();
    playSound(input.handleKeys(state, taken, now));
    playSound(input.handleMouse(state, now));
    if (state.dialogue && state.dialogue.text !== lastSpoken) {
      lastSpoken = state.dialogue.text;
      announce(state);
    }
    renderer.draw(state, t, now);
  }

  announce(state);
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
