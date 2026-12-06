// Sound, synthesized and nothing else: a few short WebAudio tones for a click,
// a pick-up, an unlock, a purr and a win. No sound files, no network, and
// silence until the player first interacts (browsers demand the gesture).
export function createAudio() {
  let context = null;

  /** Build the shared AudioContext on the first user gesture. */
  function ensure() {
    if (context !== null) return context;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      context = new AudioContextClass();
      if (context.state === 'suspended') context.resume().catch(() => {});
    } catch {
      context = null;
    }
    return context;
  }

  /** One tone: a frequency that slides to another over `seconds`, then stops. */
  function tone(from, to, seconds, gainValue, delay = 0) {
    const ac = ensure();
    if (ac === null) return;
    const start = ac.currentTime + delay;
    const oscillator = ac.createOscillator();
    const gain = ac.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, to), start + seconds);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(gainValue, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    oscillator.connect(gain);
    gain.connect(ac.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds + 0.05);
  }

  /** Play a named sound. Unknown names are silent. */
  function play(name) {
    if (name === 'click') tone(660, 520, 0.07, 0.08);
    else if (name === 'pickup') { tone(520, 780, 0.09, 0.08); }
    else if (name === 'unlock') { tone(392, 392, 0.08, 0.1); tone(523, 523, 0.1, 0.1, 0.09); tone(659, 659, 0.14, 0.1, 0.18); }
    else if (name === 'ignite') { tone(220, 440, 0.16, 0.07); tone(330, 660, 0.18, 0.06, 0.08); }
    else if (name === 'purr') { tone(140, 120, 0.28, 0.09); tone(150, 130, 0.28, 0.07, 0.3); }
    else if (name === 'win') {
      tone(523, 523, 0.16, 0.1);
      tone(659, 659, 0.16, 0.1, 0.14);
      tone(784, 784, 0.16, 0.1, 0.28);
      tone(1047, 1047, 0.34, 0.12, 0.42);
    }
  }

  return { play, ensure };
}
