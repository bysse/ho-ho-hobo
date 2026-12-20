/**
 * Public-domain Christmas carols, arranged for the music box in audio.ts.
 * Melodies are [midi note | null for a rest, length in beats]; one chord name per bar.
 */

export interface Song {
  title: string;
  bpm: number;
  beatsPerBar: number;
  /** Beats of silence before the first melody note (pickup). */
  pickup?: number;
  melody: [number | null, number][];
  chords: string[];
  /** Add sleigh bells on the off-beats. */
  bells?: boolean;
  /** Suited to night time: gentle, quieter. */
  lullaby?: boolean;
}

// Note names → midi, for readability.
const N: Record<string, number> = {};
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
for (let oct = 2; oct <= 6; oct++) NAMES.forEach((n, i) => (N[`${n}${oct}`] = 12 * (oct + 1) + i));
const m = (spec: string): [number | null, number][] =>
  spec
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const [note, len] = tok.split(":");
      return [note === "-" ? null : N[note], Number(len)];
    });

export const SONGS: Song[] = [
  {
    title: "Jingle Bells",
    bpm: 132,
    beatsPerBar: 4,
    bells: true,
    melody: m(`
      B4:1 B4:1 B4:2  B4:1 B4:1 B4:2  B4:1 D5:1 G4:1.5 A4:0.5  B4:4
      C5:1 C5:1 C5:1.5 C5:0.5  C5:1 B4:1 B4:1 B4:0.5 B4:0.5  B4:1 A4:1 A4:1 B4:1  A4:2 D5:2
      B4:1 B4:1 B4:2  B4:1 B4:1 B4:2  B4:1 D5:1 G4:1.5 A4:0.5  B4:4
      C5:1 C5:1 C5:1.5 C5:0.5  C5:1 B4:1 B4:1 B4:0.5 B4:0.5  D5:1 D5:1 C5:1 A4:1  G4:4`),
    chords: ["G", "G", "G", "G", "C", "G", "A7", "D7", "G", "G", "G", "G", "C", "G", "D7", "G"],
  },
  {
    title: "Deck the Halls",
    bpm: 112,
    beatsPerBar: 4,
    melody: m(`
      D5:1.5 C5:0.5 B4:1 A4:1  G4:1 A4:1 B4:1 G4:1  A4:0.5 B4:0.5 C5:0.5 A4:0.5 B4:1.5 A4:0.5  G4:1 F#4:1 G4:2
      D5:1.5 C5:0.5 B4:1 A4:1  G4:1 A4:1 B4:1 G4:1  A4:0.5 B4:0.5 C5:0.5 A4:0.5 B4:1.5 A4:0.5  G4:1 F#4:1 G4:2
      A4:1.5 B4:0.5 C5:1 A4:1  B4:1.5 C5:0.5 D5:1 A4:1  B4:0.5 C#5:0.5 D5:1 E5:0.5 F#5:0.5 G5:1  F#5:1 E5:1 D5:2
      D5:1.5 C5:0.5 B4:1 A4:1  G4:1 A4:1 B4:1 G4:1  E5:0.5 E5:0.5 E5:0.5 E5:0.5 D5:1.5 C5:0.5  B4:1 A4:1 G4:2`),
    chords: ["G", "G", "D", "G", "G", "G", "D", "G", "D", "D", "D", "D", "G", "G", "C", "G"],
  },
  {
    title: "We Wish You a Merry Christmas",
    bpm: 150,
    beatsPerBar: 3,
    pickup: 2,
    melody: m(`
      D4:1
      G4:1 G4:0.5 A4:0.5 G4:0.5 F#4:0.5  E4:1 E4:1 E4:1  A4:1 A4:0.5 B4:0.5 A4:0.5 G4:0.5  F#4:1 D4:1 D4:1
      B4:1 B4:0.5 C5:0.5 B4:0.5 A4:0.5  G4:1 E4:1 D4:0.5 D4:0.5  E4:1 A4:1 F#4:1  G4:2 D4:1
      G4:1 G4:1 G4:1  F#4:2 F#4:1  G4:1 F#4:1 E4:1  D4:2 A4:1
      B4:1 A4:1 G4:1  D5:1 D4:1 D4:0.5 D4:0.5  E4:1 A4:1 F#4:1  G4:3`),
    chords: ["D", "G", "C", "A", "D", "B", "Em", "D", "G", "G", "D", "Em", "D", "G", "D", "D", "G"],
  },
  {
    title: "Joy to the World",
    bpm: 100,
    beatsPerBar: 4,
    melody: m(`
      D5:1 C#5:0.75 B4:0.25 A4:1.5 G4:0.5  F#4:1 E4:1 D4:2
      A4:0.5 B4:1.5 B4:0.5 C#5:1.5  C#5:0.5 D5:3.5
      D5:0.5 D5:0.5 C#5:0.5 B4:0.5 A4:0.5 A4:0.75 G4:0.25 F#4:0.5  D5:0.5 D5:0.5 C#5:0.5 B4:0.5 A4:0.5 A4:0.75 G4:0.25 F#4:0.5
      F#4:0.5 F#4:0.5 F#4:0.5 F#4:0.25 G4:0.25 A4:1.5 G4:0.25 F#4:0.25  E4:0.5 E4:0.5 E4:0.5 E4:0.25 F#4:0.25 G4:1.5 F#4:0.25 E4:0.25
      D4:0.5 D5:1 B4:0.5 A4:0.75 G4:0.25 F#4:0.5 G4:0.5  F#4:1 E4:1 D4:2`),
    chords: ["D", "A", "G", "D", "D", "D", "D", "A", "G", "D"],
  },
  {
    title: "Silent Night",
    bpm: 72,
    beatsPerBar: 3,
    lullaby: true,
    melody: m(`
      G4:1.5 A4:0.5 G4:1  E4:3  G4:1.5 A4:0.5 G4:1  E4:3
      D5:2 D5:1  B4:3  C5:2 C5:1  G4:3
      A4:2 A4:1  C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1  E4:3
      A4:2 A4:1  C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1  E4:3
      D5:2 D5:1  F5:1.5 D5:0.5 B4:1  C5:3  E5:3
      C5:1 G4:1 E4:1  G4:1.5 F4:0.5 D4:1  C4:3  -:3`),
    chords: ["C", "C", "C", "C", "G", "G", "C", "C", "F", "F", "C", "C", "F", "F", "C", "C", "G", "G", "C", "C", "C", "G", "C", "C"],
  },
];

/** Chord name → midi notes around C3. */
export function chordNotes(name: string): number[] {
  const match = /^([A-G]#?)(m?)(7?)$/.exec(name);
  if (!match) return [48, 52, 55];
  const root = 48 + NAMES.indexOf(match[1]);
  const notes = [root, root + (match[2] ? 3 : 4), root + 7];
  if (match[3]) notes.push(root + 10);
  return notes;
}
