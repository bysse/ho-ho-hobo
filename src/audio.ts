import { SONGS, Song, chordNotes } from "./songs";

/**
 * All sound is synthesised with WebAudio: no audio files.
 * Call unlock() from a user gesture before anything plays.
 */

const MUTE_KEY = "hohohobo.muted";

/** Gap between songs, in seconds. */
const SONG_GAP = 2.5;

interface MusicEvent {
  /** Beats from the start of the song. */
  beat: number;
  kind: "melody" | "bass" | "pad" | "shaker";
  notes: number[];
  /** Length in beats. */
  len: number;
}

function midiHz(n: number): number {
  return 440 * 2 ** ((n - 69) / 12);
}

export interface AmbientState {
  night: number;
  /** Distance to a lit campfire, or Infinity. */
  fireDistance: number;
  ridingSpeed: number;
  /** 0..1 blizzard strength. */
  storm: number;
}

export type VoiceLine = "hohoho" | "merry";

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private music!: GainNode;
  private noise!: AudioBuffer;
  private wind!: GainNode;
  private windFilter!: BiquadFilterNode;
  private rumble!: GainNode;
  private song: Song | null = null;
  private songIndex = -1;
  private events: MusicEvent[] = [];
  private nextEvent = 0;
  private songStart = 0;
  private songEnd = 0;
  private night = 0;
  /** While Santa sings, the background music stays quiet. */
  private duckUntil = 0;
  /** Recorded voice lines from public/sfx, loaded once the audio is unlocked. */
  private readonly clips: Record<VoiceLine, AudioBuffer[]> = { hohoho: [], merry: [] };
  private lastClip: AudioBuffer | null = null;
  /** Called with the title when a new song starts. */
  onSong?: (title: string) => void;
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
    void this.loadClips(ctx);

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

    this.songEnd = ctx.currentTime - SONG_GAP + 0.5;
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

    // A blizzard howls: much louder, higher and gustier wind.
    const gusts = Math.sin(this.time * 0.37) * 250 + Math.sin(this.time * 0.13) * 150 + s.storm * Math.sin(this.time * 1.7) * 400;
    this.wind.gain.setTargetAtTime(0.025 + 0.05 * s.night + s.storm * (0.16 + 0.06 * Math.sin(this.time * 0.9)), now, 0.5);
    this.windFilter.frequency.setTargetAtTime(500 + s.storm * 500 + gusts, now, 0.3);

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

    // Music: a playlist of carols, quieter at night, scheduled a little ahead.
    this.night = s.night;
    if (this.time > this.duckUntil) this.music.gain.setTargetAtTime(0.17 - 0.08 * s.night, now, 1);
    if (now > this.songEnd + SONG_GAP - 0.3) this.startSong(Math.max(now + 0.1, this.songEnd + SONG_GAP));
    const spb = 60 / (this.song?.bpm ?? 100);
    while (this.nextEvent < this.events.length) {
      const ev = this.events[this.nextEvent];
      const t = this.songStart + ev.beat * spb;
      if (t > now + 0.3) break;
      if (t > now - 0.1) this.playEvent(ev, t, spb); // skip what was missed while the tab slept
      this.nextEvent++;
    }
  }

  /** Daytime rotates through the jolly carols; at night a lullaby comes in between. */
  /** Cut to a particular carol right now (the finale wants Jingle Bells). */
  playSong(title: string): void {
    if (!this.ctx) return;
    const i = SONGS.findIndex((x) => x.title === title);
    if (i >= 0) this.startSong(this.ctx.currentTime + 0.1, i);
  }

  private startSong(at: number, force?: number): void {
    const lullaby = SONGS.findIndex((x) => x.lullaby);
    let next: number;
    if (force !== undefined) {
      next = force;
    } else if (this.night > 0.6 && !this.song?.lullaby && lullaby >= 0) {
      next = lullaby;
    } else {
      next = this.songIndex;
      do next = (next + 1) % SONGS.length;
      while (SONGS[next].lullaby);
    }
    const song = SONGS[next];
    this.songIndex = next;
    this.song = song;

    const events: MusicEvent[] = [];
    let beat = song.pickup ?? 0;
    for (const [note, len] of song.melody) {
      if (note !== null) events.push({ beat, kind: "melody", notes: [note], len });
      beat += len;
    }
    const bar = song.beatsPerBar;
    song.chords.forEach((name, i) => {
      const chord = chordNotes(name);
      const b0 = i * bar;
      if (i === 0 && song.pickup) return; // let the pickup ring alone
      events.push({ beat: b0, kind: "bass", notes: [chord[0] - 12], len: bar });
      if (bar === 4) events.push({ beat: b0 + 2, kind: "bass", notes: [chord[2] - 12], len: 2 });
      for (const off of bar === 4 ? [1, 3] : [1, 2]) events.push({ beat: b0 + off, kind: "pad", notes: chord, len: 1 });
      if (song.bells) for (let k = 0; k < bar; k++) events.push({ beat: b0 + k + 0.5, kind: "shaker", notes: [], len: 0.25 });
    });
    events.sort((x, y) => x.beat - y.beat);
    this.events = events;
    this.nextEvent = 0;
    this.songStart = at;
    this.songEnd = at + Math.max(beat, song.chords.length * bar) * (60 / song.bpm);
    this.onSong?.(song.title);
  }

  private playEvent(ev: MusicEvent, t: number, spb: number): void {
    const soft = this.song?.lullaby ? 0.75 : 1;
    switch (ev.kind) {
      case "melody": {
        const f = midiHz(ev.notes[0]);
        this.pluck(f, t, Math.max(0.5, ev.len * spb * 1.4), 0.22 * soft, "sine", this.music);
        this.pluck(f * 2, t, 0.35, 0.05 * soft, "sine", this.music); // music-box sparkle
        break;
      }
      case "bass":
        this.pluck(midiHz(ev.notes[0]), t, Math.min(2, ev.len * spb), 0.3 * soft, "sine", this.music);
        break;
      case "pad":
        for (const n of ev.notes) this.pluck(midiHz(n + 12), t, 0.5, 0.045 * soft, "triangle", this.music);
        break;
      case "shaker":
        this.burst(t, 0.05, 0.05, "highpass", 6500, 0.7, this.music);
        break;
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

  private burst(t: number, dur: number, vol: number, filter: BiquadFilterType, freq: number, q = 1, out?: AudioNode): void {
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
    src.connect(f).connect(g).connect(out ?? this.sfx);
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

  /** A passer-by's crunchy footstep, quieter with distance (0..1 volume). */
  folkStep(volume: number): void {
    if (!this.ctx || volume <= 0.02) return;
    this.burst(this.ctx.currentTime, 0.06, 0.05 * volume, "bandpass", 2200 + Math.random() * 1400, 1.2);
  }

  /** A little elf voice: a rising "thank you!" or a falling "hmph". */
  elfVoice(happy: boolean): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const notes = happy ? [[84, 0, 0.09], [88, 0.1, 0.16]] : [[74, 0, 0.12], [67, 0.12, 0.22]];
    for (const [note, at, len] of notes) {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(midiHz(note), t + at);
      o.frequency.linearRampToValueAtTime(midiHz(note + (happy ? 2 : -2)), t + at + len);
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = happy ? 1800 : 1100;
      f.Q.value = 2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + at);
      g.gain.exponentialRampToValueAtTime(0.22, t + at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
      o.connect(f).connect(g).connect(this.sfx);
      o.start(t + at);
      o.stop(t + at + len + 0.02);
    }
  }

  /** A cheerful run of sleigh bells (the grotto is open!). */
  bells(): void {
    for (let i = 0; i < 9; i++) setTimeout(() => this.bell(0.12), i * 70 + Math.random() * 30);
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
  private async loadClips(ctx: AudioContext): Promise<void> {
    const files: Record<VoiceLine, string[]> = {
      hohoho: ["hohoho-01", "hohoho-02", "hohoho-03"],
      merry: ["merry-christmas-01", "merry-christmas-02"],
    };
    for (const [line, names] of Object.entries(files) as Array<[VoiceLine, string[]]>) {
      for (const name of names) {
        try {
          const res = await fetch(`${import.meta.env.BASE_URL}sfx/${name}.mp3`);
          this.clips[line].push(await ctx.decodeAudioData(await res.arrayBuffer()));
        } catch {
          // A missing clip just falls back to the synthesised voice.
        }
      }
    }
  }

  /**
   * Santa's recorded voice: "hohoho" is "Ho ho ho, merry Christmas!", "merry" just "Merry Christmas!".
   * Picks a different take than last time and ducks the music while he speaks.
   */
  voice(line: VoiceLine, volume = 1): void {
    if (!this.ctx) return;
    const takes = this.clips[line];
    if (!takes.length) {
      if (line === "hohoho") this.hoho();
      return;
    }
    const pool = takes.length > 1 ? takes.filter((b) => b !== this.lastClip) : takes;
    const buf = pool[Math.floor(Math.random() * pool.length)];
    this.lastClip = buf;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.value = volume;
    src.connect(g).connect(this.sfx);
    src.start();
    this.music.gain.cancelScheduledValues(ctx.currentTime);
    this.music.gain.setTargetAtTime(0.06, ctx.currentTime, 0.1);
    this.duckUntil = Math.max(this.duckUntil, this.time + buf.duration + 0.3);
  }

  /** Synthesised fallback for the recorded ho ho ho. */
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

  /**
   * Santa sings the opening of a carol in a warm "la-la" voice (sawtooth through vowel formants,
   * an octave down from the melody), with the music ducked. Returns the song and how long it lasts.
   */
  singPhrase(): { title: string; seconds: number } {
    const songs = SONGS.filter((x) => !x.lullaby);
    const song = songs[Math.floor(Math.random() * songs.length)];
    if (!this.ctx) return { title: song.title, seconds: 3 };
    const ctx = this.ctx;
    const spb = 60 / (song.bpm * 0.9);
    let t = ctx.currentTime + 0.15;
    let beats = 0;
    for (const [note, len] of song.melody) {
      if (beats >= 8) break;
      beats += len;
      if (note === null) {
        t += len * spb;
        continue;
      }
      const dur = len * spb;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = midiHz(note - 12);
      const vib = ctx.createOscillator();
      vib.frequency.value = 5.5;
      const vibAmt = ctx.createGain();
      vibAmt.gain.value = 4;
      vib.connect(vibAmt).connect(o.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.35, t + 0.04);
      g.gain.setValueAtTime(0.35, t + Math.max(0.05, dur - 0.08));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      for (const [freq, gain] of [[700, 1], [1150, 0.6], [2600, 0.15]] as const) {
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = freq;
        f.Q.value = 5;
        const fg = ctx.createGain();
        fg.gain.value = gain;
        o.connect(f).connect(fg).connect(g);
      }
      g.connect(this.sfx);
      o.start(t);
      vib.start(t);
      o.stop(t + dur + 0.02);
      vib.stop(t + dur + 0.02);
      t += dur;
    }
    const seconds = t - ctx.currentTime;
    this.music.gain.cancelScheduledValues(ctx.currentTime);
    this.music.gain.setTargetAtTime(0.03, ctx.currentTime, 0.1);
    this.duckUntil = this.time + seconds + 0.3;
    return { title: song.title, seconds };
  }

  /** A door slammed shut. */
  slam(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.25);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.6, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(this.sfx);
    o.start(t);
    o.stop(t + 0.32);
    this.burst(t, 0.12, 0.3, "lowpass", 600);
  }

  /** A sleepy snore: a slow swell of low, rumbly noise. */
  snore(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.setValueAtTime(220, t);
    f.frequency.linearRampToValueAtTime(420, t + 0.6);
    f.Q.value = 4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t, Math.random());
    src.stop(t + 1.2);
  }

  click(): void {
    if (!this.ctx) return;
    this.pluck(1200, this.ctx.currentTime, 0.05, 0.06, "triangle", this.sfx);
  }
}
