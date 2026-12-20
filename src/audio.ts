/**
 * All sound is synthesised with WebAudio: no audio files.
 * Call unlock() from a user gesture before anything plays.
 */

const MUTE_KEY = "hohohobo.muted";

// An original little waltz-free tune in F major: I - vi - IV - V, one chord per bar.
const CHORDS = [
  [53, 57, 60], // F
  [50, 53, 57], // Dm
  [46, 50, 53], // Bb
  [48, 52, 55], // C
];
const SCALE = [65, 67, 69, 72, 74, 77, 79, 81]; // F pentatonic-ish, upper register
const BPM = 92;

function midiHz(n: number): number {
  return 440 * 2 ** ((n - 69) / 12);
}

function mulberry(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface AmbientState {
  night: number;
  /** Distance to a lit campfire, or Infinity. */
  fireDistance: number;
  ridingSpeed: number;
}

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private music!: GainNode;
  private noise!: AudioBuffer;
  private wind!: GainNode;
  private windFilter!: BiquadFilterNode;
  private rumble!: GainNode;
  private melody: (number | null)[] = [];
  private eighth = 0;
  private nextNote = 0;
  private crackleAt = 0;
  private jingleAt = 0;
  private time = 0;
  muted = localStorage.getItem(MUTE_KEY) === "1";

  unlock(): void {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    this.master.connect(ctx.destination);
    this.sfx = ctx.createGain();
    this.sfx.connect(this.master);
    this.music = ctx.createGain();
    this.music.gain.value = 0.18;
    this.music.connect(this.master);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // Wind: looping noise through a wandering band-pass.
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = "bandpass";
    this.windFilter.Q.value = 0.8;
    this.wind = ctx.createGain();
    this.wind.gain.value = 0;
    this.loopNoise().connect(this.windFilter).connect(this.wind).connect(this.master);

    // Fire: low rumble that swells near the campfire (crackles are one-shots).
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 350;
    this.rumble = ctx.createGain();
    this.rumble.gain.value = 0;
    this.loopNoise().connect(lp).connect(this.rumble).connect(this.master);

    this.composeMelody();
    this.nextNote = ctx.currentTime + 0.3;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    localStorage.setItem(MUTE_KEY, this.muted ? "1" : "0");
    if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.8, this.ctx.currentTime, 0.05);
    return this.muted;
  }

  // ------------------------------------------------------------------ continuous

  update(dt: number, s: AmbientState): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.time += dt;
    const now = ctx.currentTime;

    this.wind.gain.setTargetAtTime(0.025 + 0.05 * s.night, now, 0.5);
    this.windFilter.frequency.setTargetAtTime(500 + Math.sin(this.time * 0.37) * 250 + Math.sin(this.time * 0.13) * 150, now, 0.3);

    const near = s.fireDistance < 14 ? 1 - s.fireDistance / 14 : 0;
    this.rumble.gain.setTargetAtTime(near * near * 0.12, now, 0.2);
    if (near > 0 && this.time > this.crackleAt) {
      this.crackleAt = this.time + 0.05 + Math.random() * 0.25;
      this.crackle(near * near);
    }

    if (s.ridingSpeed > 1 && this.time > this.jingleAt) {
      this.jingleAt = this.time + 0.18 + Math.random() * 0.12;
      this.bell(0.05 + Math.min(s.ridingSpeed / 10, 1) * 0.05);
    }

    // Music: quieter at night, scheduled a little ahead.
    this.music.gain.setTargetAtTime(0.16 - 0.08 * s.night, now, 1);
    if (this.nextNote < now) this.nextNote = now + 0.05; // tab was hidden: don't burst-catch-up
    while (this.nextNote < now + 0.25) {
      this.playStep(this.eighth, this.nextNote);
      this.eighth = (this.eighth + 1) % this.melody.length;
      this.nextNote += 60 / BPM / 2;
    }
  }

  private composeMelody(): void {
    const rand = mulberry(2512);
    // 8 bars of eighth notes; leans on chord tones on strong beats.
    let idx = 3;
    for (let bar = 0; bar < 8; bar++) {
      const chord = CHORDS[bar % 4];
      for (let e = 0; e < 8; e++) {
        if (e % 2 === 1 && rand() < 0.45) {
          this.melody.push(null);
          continue;
        }
        if (e === 0) {
          const tone = chord[Math.floor(rand() * 3)] + 12;
          idx = SCALE.reduce((best, n, i) => (Math.abs(n - tone) < Math.abs(SCALE[best] - tone) ? i : best), 0);
        } else {
          idx = Math.max(0, Math.min(SCALE.length - 1, idx + Math.floor(rand() * 5) - 2));
        }
        this.melody.push(bar === 7 && e >= 4 ? (e === 4 ? 72 : null) : SCALE[idx]);
      }
    }
  }

  private playStep(eighth: number, t: number): void {
    const bar = (eighth / 8) | 0;
    const e = eighth % 8;
    const chord = CHORDS[bar % 4];
    if (e === 0) this.pluck(midiHz(chord[0] - 12), t, 1.6, 0.35, "sine", this.music);
    if (e === 4) this.pluck(midiHz(chord[2] - 12), t, 1.2, 0.25, "sine", this.music);
    if (e === 2 || e === 6) {
      for (const n of chord) this.pluck(midiHz(n), t, 0.6, 0.06, "triangle", this.music);
    }
    const m = this.melody[eighth % this.melody.length];
    if (m !== null && m !== undefined) {
      this.pluck(midiHz(m), t, 1.1, 0.22, "sine", this.music);
      this.pluck(midiHz(m) * 2, t, 0.4, 0.05, "sine", this.music); // music-box sparkle
    }
  }

  // ------------------------------------------------------------------ building blocks

  private loopNoise(): AudioBufferSourceNode {
    const src = this.ctx!.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    src.start();
    return src;
  }

  private pluck(freq: number, t: number, decay: number, vol: number, type: OscillatorType, out: AudioNode): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + decay + 0.05);
  }

  private burst(t: number, dur: number, vol: number, filter: BiquadFilterType, freq: number, q = 1): void {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.02);
  }

  private crackle(vol: number): void {
    this.burst(this.ctx!.currentTime, 0.03 + Math.random() * 0.04, 0.25 * vol, "highpass", 1500 + Math.random() * 3000);
  }

  private bell(vol: number): void {
    const t = this.ctx!.currentTime;
    const base = 2200 + Math.random() * 600;
    for (const k of [1, 1.47, 2.09]) this.pluck(base * k, t, 0.25, vol / k, "sine", this.sfx);
  }

  // ------------------------------------------------------------------ one-shots

  step(): void {
    if (!this.ctx) return;
    this.burst(this.ctx.currentTime, 0.09, 0.09, "bandpass", 1400 + Math.random() * 1200, 0.9);
  }

  coin(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.pluck(midiHz(88), t, 0.15, 0.12, "square", this.sfx);
    this.pluck(midiHz(93), t + 0.08, 0.4, 0.12, "square", this.sfx);
  }

  pickup(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.pluck(midiHz(72), t, 0.15, 0.15, "triangle", this.sfx);
    this.pluck(midiHz(79), t + 0.06, 0.25, 0.15, "triangle", this.sfx);
  }

  buy(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [72, 76, 79, 84].forEach((n, i) => this.pluck(midiHz(n), t + i * 0.09, 0.6, 0.15, "triangle", this.sfx));
    for (let i = 0; i < 6; i++) setTimeout(() => this.bell(0.06), i * 70);
  }

  bad(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [64, 60, 55].forEach((n, i) => this.pluck(midiHz(n), t + i * 0.18, 0.5, 0.15, "triangle", this.sfx));
  }

  whoosh(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.setValueAtTime(200, t);
    f.frequency.exponentialRampToValueAtTime(1800, t + 0.5);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t);
    src.stop(t + 0.75);
  }

  clank(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const f of [310, 787, 1430]) this.pluck(f, t, 0.35, 0.07, "square", this.sfx);
    this.burst(t + 0.1, 0.25, 0.12, "bandpass", 900);
  }

  /** Three jolly "ho"s: a falling sawtooth through vowel-ish formants. */
  hoho(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    for (let i = 0; i < 3; i++) {
      const t = ctx.currentTime + i * 0.26;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(150 - i * 8, t);
      o.frequency.exponentialRampToValueAtTime(105 - i * 6, t + 0.22);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      for (const [freq, gain] of [[450, 1], [800, 0.5]] as const) {
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = freq;
        f.Q.value = 6;
        const fg = ctx.createGain();
        fg.gain.value = gain;
        o.connect(f).connect(fg).connect(g);
      }
      g.connect(this.sfx);
      o.start(t);
      o.stop(t + 0.26);
    }
  }

  lullaby(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [77, 72, 69, 65].forEach((n, i) => this.pluck(midiHz(n), t + i * 0.3, 1.5, 0.12, "sine", this.sfx));
  }

  click(): void {
    if (!this.ctx) return;
    this.pluck(1200, this.ctx.currentTime, 0.05, 0.06, "triangle", this.sfx);
  }
}
