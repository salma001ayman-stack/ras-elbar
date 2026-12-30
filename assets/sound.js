/* sound.js — small, quiet sounds, made by the phone itself (no audio files).
   Each voice takes (ac, out, t): an audio context, where to play, and when.
   Phones only allow sound after the first touch. The choice is kept in "iti.sound". */
const made = new WeakMap();
const noise = (ac) => {
  if (!made.has(ac)) {
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    made.set(ac, b);
  }
  return made.get(ac);
};
// a soft wooden key: a sine, with a short brighter one on top
const key = (ac, out, t, f, v = 0.1, len = 0.9) => {
  for (const [k, a, l] of [[1, 1, len], [3.93, 0.16, len * 0.18]]) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f * k;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + l);
    o.connect(g).connect(out); o.start(t); o.stop(t + l + 0.02);
  }
};
// air: noise through a filter that moves from f0 to f1
const air = (ac, out, t, f0, f1, v, len, peak = 0.35, type = "bandpass") => {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise(ac); s.loop = true; f.type = type; f.Q.value = 0.8;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * peak); g.gain.linearRampToValueAtTime(0, t + len);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + len + 0.02);
};
export const voices = {
  tap: (ac, o, t) => key(ac, o, t, 330, 0.05, 0.12),
  paper: (ac, o, t) => air(ac, o, t, 900, 3200, 0.13, 0.34), // the next drawing
  rise: (ac, o, t) => { air(ac, o, t, 260, 2600, 0.12, 1.05, 0.85); key(ac, o, t, 146.8, 0.07, 1.1); }, // the lights go down
  grand: (ac, o, t) => { // the chair arrives
    key(ac, o, t, 98, 0.2, 0.9); key(ac, o, t, 146.8, 0.13, 1.8); air(ac, o, t, 5200, 1400, 0.09, 1.5, 0.04);
    [293.7, 370, 440, 587.3, 740, 880].forEach((f, i) => key(ac, o, t + 0.04 + i * 0.075, f, 0.075, 2));
  },
  found: (ac, o, t) => [440, 659.3].forEach((f, i) => key(ac, o, t + i * 0.12, f, 0.09, 1)),
  no: (ac, o, t) => [293.7, 247].forEach((f, i) => key(ac, o, t + i * 0.11, f, 0.08, 0.22)),
  help: (ac, o, t) => air(ac, o, t, 500, 1700, 0.12, 1), // the lighthouse beam
  sea: (ac, o, t) => { air(ac, o, t, 1000, 450, 0.17, 2.6, 0.4, "lowpass"); air(ac, o, t + 0.5, 2600, 1100, 0.035, 1.8, 0.3); }, // a story opens
  look: (ac, o, t) => [523.3, 659.3].forEach((f, i) => key(ac, o, t + i * 0.06, f, 0.045, 0.3)),
  away: (ac, o, t) => [659.3, 523.3].forEach((f, i) => key(ac, o, t + i * 0.06, f, 0.045, 0.3)),
  stamp: (ac, o, t) => { key(ac, o, t, 165, 0.15, 0.2); air(ac, o, t, 1400, 500, 0.05, 0.1, 0.1); },
  finish: (ac, o, t) => [293.7, 370, 440, 587.3, 740, 880].forEach((f, i) => key(ac, o, t + i * 0.13, f, 0.075, 1.6)),
};

let ac = null, out = null, on = true;
try { on = localStorage.getItem("iti.sound") !== "off"; } catch { /* private mode */ }
const wake = () => {
  if (!on || document.hidden) return;
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    ac = new C(); out = ac.createGain(); out.gain.value = 0.9; out.connect(ac.destination);
  }
  if (ac.state !== "running") ac.resume().catch(() => {});
};
for (const e of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(e, wake, { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { if (document.hidden) ac?.suspend().catch(() => {}); else if (ac) wake(); });

export const isOn = () => on;
export const state = () => ac?.state;
export function sound(name) {
  if (on && ac?.state === "running") voices[name](ac, out, ac.currentTime + 0.01);
}
export function toggle() {
  on = !on;
  try { localStorage.setItem("iti.sound", on ? "on" : "off"); } catch { /* private mode */ }
  if (!on) { ac?.suspend().catch(() => {}); return on; }
  wake(); ac?.resume().then(() => sound("found")).catch(() => {});
  return on;
}
