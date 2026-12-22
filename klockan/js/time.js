// Swedish time language. A time is minutes since midnight, 0..1439.

export const HOURS = ["tolv", "ett", "två", "tre", "fyra", "fem", "sex", "sju", "åtta", "nio", "tio", "elva"];

// Minute (multiple of 5) -> [words before the hour, hour offset].
const MINUTE_WORDS = {
  0: [[], 0],
  5: [["fem", "över"], 0],
  10: [["tio", "över"], 0],
  15: [["kvart", "över"], 0],
  20: [["tjugo", "över"], 0],
  25: [["fem", "i", "halv"], 1],
  30: [["halv"], 1],
  35: [["fem", "över", "halv"], 1],
  40: [["tjugo", "i"], 1],
  45: [["kvart", "i"], 1],
  50: [["tio", "i"], 1],
  55: [["fem", "i"], 1],
};

export const wrap = (t) => ((t % 1440) + 1440) % 1440;

/** Words for a time, e.g. 15:25 -> ["fem", "i", "halv", "fyra"]. */
export function timeWords(t) {
  t = wrap(t);
  const m = t % 60;
  const [words, offset] = MINUTE_WORDS[m - (m % 5)];
  const h = (Math.floor(t / 60) + offset) % 12;
  return [...words, HOURS[h]];
}

/** Written phrase; whole hours read "klockan tre" rather than a bare "tre". */
export const timePhrase = (t) => (wrap(t) % 60 === 0 ? "klockan " : "") + timeWords(t).join(" ");

/** Tokens to speak: "klockan är" + the time. */
export const spokenTokens = (t) => ["klockan", "är", ...timeWords(t)];

const pad = (n) => String(n).padStart(2, "0");

export function digital24(t) {
  t = wrap(t);
  return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
}

export function digital12(t) {
  t = wrap(t);
  const h = Math.floor(t / 60) % 12 || 12;
  return `${h}:${pad(t % 60)}`;
}

export function dayPart(t) {
  const h = Math.floor(wrap(t) / 60);
  if (h < 6) return { name: "natt", icon: "🌙" };
  if (h < 10) return { name: "morgon", icon: "🌅" };
  if (h < 12) return { name: "förmiddag", icon: "☀️" };
  if (h < 18) return { name: "eftermiddag", icon: "☀️" };
  return { name: "kväll", icon: "🌆" };
}

/** Same position on an analog clock (ignores am/pm). */
export const sameOnDial = (a, b) => wrap(a) % 720 === wrap(b) % 720;

export const LEVELS = [
  { id: "hel", name: "Hela", step: 60 },
  { id: "halv", name: "Halva", step: 30 },
  { id: "kvart", name: "Kvartar", step: 15 },
  { id: "fem", name: "Fem minuter", step: 5 },
];

/** Random time on the given step, different from `avoid` on the dial. */
export function randomTime(step, avoid = -1) {
  let t;
  do {
    t = Math.floor(Math.random() * (1440 / step)) * step;
  } while (avoid >= 0 && sameOnDial(t, avoid));
  return t;
}
