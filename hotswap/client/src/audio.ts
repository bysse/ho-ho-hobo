// Tiny synthesized sound effects; no asset files needed.

let ctx: AudioContext | null = null;

function ac(): AudioContext | null {
  if (!ctx) {
    try {
      ctx = new AudioContext();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.06, delay = 0, slideTo?: number) {
  const a = ac();
  if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur);
}

export const sfx = {
  plug: () => tone(660, 0.08, 'square', 0.05, 0, 990),
  unplug: () => tone(520, 0.1, 'square', 0.05, 0, 260),
  grab: () => tone(300, 0.06, 'triangle', 0.08),
  snap: () => tone(900, 0.25, 'sawtooth', 0.05, 0, 120),
  error: () => tone(140, 0.15, 'square', 0.04),
  jump: () => tone(380, 0.12, 'triangle', 0.05, 0, 620),
  land: () => tone(120, 0.08, 'triangle', 0.08),
  taut: () => tone(200, 0.18, 'sawtooth', 0.03, 0, 150),
  solved: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'triangle', 0.08, i * 0.11)),
};
