// Tiny synthesized sound effects (WebAudio, no audio files, works offline).
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

// A bright two-note chime; pitch climbs with the combo.
export function playFound(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 7) / 12);
  tone(base, 0, 0.18, "sine", 0.18);
  tone(base * 1.5, 0.07, 0.26, "sine", 0.16);
}

export function playWrong() {
  tone(160, 0, 0.22, "triangle", 0.14);
  tone(120, 0.05, 0.26, "triangle", 0.12);
}

export function playHint() {
  tone(880, 0, 0.16, "sine", 0.1);
  tone(1174, 0.12, 0.22, "sine", 0.1);
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, "sine", 0.16));
  tone(1318, 0.55, 0.5, "sine", 0.14);
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, "triangle", 0.13));
}

export function playClick() {
  tone(520, 0, 0.07, "sine", 0.07);
}
