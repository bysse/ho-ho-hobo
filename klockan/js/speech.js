// Plays phrases from recorded clips in audio/, joined back to back.
// Clips are named by their tokens joined with "_", e.g. "klockan_är.wav" or "sju.wav";
// the longest recorded run of tokens wins. audio/manifest.json lists the clips.
// If any token has no recording, the whole phrase falls back to browser TTS (sv-SE).

const GAP = -0.04; // seconds between clips; negative overlaps the padding a little

let ctx = null;
let manifest = null; // Set of clip names
const buffers = new Map();
let current = []; // playing sources

async function loadManifest() {
  if (manifest) return manifest;
  try {
    const r = await fetch("audio/manifest.json", { cache: "no-cache" });
    manifest = new Set(r.ok ? await r.json() : []);
  } catch {
    manifest = new Set();
  }
  return manifest;
}

async function buffer(name) {
  if (!buffers.has(name)) {
    buffers.set(
      name,
      fetch(`audio/${name}.wav`)
        .then((r) => r.arrayBuffer())
        .then((b) => ctx.decodeAudioData(b)),
    );
  }
  return buffers.get(name);
}

/** Split tokens into the longest runs that have a recording, or null if any is missing. */
function plan(tokens, have) {
  const out = [];
  for (let i = 0; i < tokens.length; ) {
    let found = 0;
    for (let j = tokens.length; j > i; j--) {
      if (have.has(tokens.slice(i, j).join("_"))) {
        found = j;
        break;
      }
    }
    if (!found) return null;
    out.push(tokens.slice(i, found).join("_"));
    i = found;
  }
  return out;
}

export function stop() {
  current.forEach((s) => s.stop());
  current = [];
  speechSynthesis?.cancel();
}

function tts(text) {
  if (!("speechSynthesis" in window)) return Promise.resolve();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "sv-SE";
    const voice = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("sv"));
    if (voice) u.voice = voice;
    u.rate = 0.9;
    u.onend = u.onerror = resolve;
    speechSynthesis.speak(u);
  });
}

/** Speak a list of word tokens. Resolves when done. */
export async function say(tokens) {
  stop();
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") await ctx.resume();
  const names = plan(tokens, await loadManifest());
  if (!names) return tts(tokens.join(" "));
  let bufs;
  try {
    bufs = await Promise.all(names.map(buffer));
  } catch {
    return tts(tokens.join(" "));
  }
  let at = ctx.currentTime + 0.05;
  const sources = bufs.map((b) => {
    const s = ctx.createBufferSource();
    s.buffer = b;
    s.connect(ctx.destination);
    s.start(at);
    at += b.duration + GAP;
    return s;
  });
  current = sources;
  return new Promise((resolve) => (sources.at(-1).onended = resolve));
}

/** Warm up the manifest so the first phrase is quick. */
export const preload = loadManifest;
