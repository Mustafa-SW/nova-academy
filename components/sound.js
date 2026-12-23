// Tiny synthesised 8-bit blips. Sound is off until the visitor turns it on.
let ctx;
let enabled = false;

export function setSound(on) {
  enabled = on;
  if (on) {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
  }
}

export function blip(freq = 440, duration = 0.06, slide = 1.5) {
  if (!enabled || !ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime;
  osc.type = "square";
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * slide, t + duration);
  gain.gain.setValueAtTime(0.04, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + duration);
}
