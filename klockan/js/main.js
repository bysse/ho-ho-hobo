import { Clock } from "./clock.js";
import { say, stop, preload } from "./speech.js";
import {
  LEVELS, randomTime, sameOnDial, spokenTokens, timePhrase,
  digital12, digital24, dayPart, wrap,
} from "./time.js";

const $ = (id) => document.getElementById(id);
const store = {
  get: (k, d) => JSON.parse(localStorage.getItem(`klockan-${k}`) ?? JSON.stringify(d)),
  set: (k, v) => localStorage.setItem(`klockan-${k}`, JSON.stringify(v)),
};

const clock = new Clock($("clock"), {
  onChange: () => mode === "free" && renderFree(),
  onRelease: (t) => {
    if (mode === "free") say(spokenTokens(t));
    else clearFeedback();
  },
});

let mode = "free";
let freeTime = wrap(Math.round((new Date().getHours() * 60 + new Date().getMinutes()) / 5) * 5);
const quiz = {
  level: store.get("level", "halv"),
  format: store.get("format", "words"),
  target: 0,
  tries: 0,
  solved: false,
  score: store.get("score", 0),
};

// ---------- Mode switching ----------
document.querySelectorAll(".tab").forEach((b) =>
  b.addEventListener("click", () => setMode(b.dataset.mode)),
);

let started = false;
function setMode(m) {
  if (started && m === mode) return;
  stop();
  if (started && mode === "free") freeTime = clock.time;
  started = true;
  mode = m;
  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
  document.querySelector('[data-panel="free"]').hidden = m !== "free";
  document.querySelector('[data-panel="quiz"]').hidden = m === "free";
  $("read-format").hidden = m !== "read";
  $("quiz-hear").hidden = m !== "listen";
  document.body.dataset.mode = m;
  if (m === "free") {
    clock.locked = false;
    clock.showGhost(null);
    clock.svg.classList.remove("right", "wrong");
    clock.set(freeTime);
    renderFree();
  } else {
    newQuestion();
  }
}

// ---------- Free play ----------
function renderFree() {
  const t = clock.time;
  const part = dayPart(t);
  $("free-phrase").textContent = timePhrase(t);
  $("free-12").textContent = digital12(t);
  $("free-part").textContent = `${part.icon} ${part.name}`;
  $("free-24").textContent = digital24(t);
}

$("free-say").addEventListener("click", () => say(spokenTokens(clock.time)));
$("free-flip").addEventListener("click", () => {
  clock.set(clock.time + 720);
  renderFree();
});

// ---------- Quizzes ----------
const levelBox = $("levels");
for (const l of LEVELS) {
  const b = document.createElement("button");
  b.className = "chip";
  b.textContent = l.name;
  b.dataset.level = l.id;
  b.addEventListener("click", () => {
    quiz.level = l.id;
    store.set("level", l.id);
    newQuestion();
  });
  levelBox.appendChild(b);
}

document.querySelectorAll("[data-format]").forEach((b) =>
  b.addEventListener("click", () => {
    quiz.format = b.dataset.format;
    store.set("format", quiz.format);
    newQuestion();
  }),
);

function renderChips() {
  levelBox.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b.dataset.level === quiz.level));
  document.querySelectorAll("[data-format]").forEach((b) => b.classList.toggle("active", b.dataset.format === quiz.format));
}

function questionText(t) {
  if (quiz.format === "12") return digital12(t);
  if (quiz.format === "24") return digital24(t);
  return timePhrase(t);
}

function newQuestion() {
  stop();
  renderChips();
  const step = LEVELS.find((l) => l.id === quiz.level).step;
  // Start the hands on 12:00 and never ask for 12:00 itself.
  clock.set(0);
  quiz.target = randomTime(step, 0);
  quiz.tries = 0;
  quiz.solved = false;
  clock.locked = false;
  clock.showGhost(null);
  clock.svg.classList.remove("right", "wrong");
  $("quiz-check").hidden = false;
  $("quiz-next").hidden = true;
  $("score").textContent = quiz.score;
  clearFeedback();
  if (mode === "listen") {
    $("prompt").textContent = "Lyssna och ställ klockan!";
    $("question").textContent = "";
    say(spokenTokens(quiz.target));
  } else {
    $("prompt").textContent = "Ställ klockan på";
    $("question").textContent = questionText(quiz.target);
  }
}

function clearFeedback() {
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  clock.svg.classList.remove("wrong");
}

function feedback(text, cls) {
  $("feedback").textContent = text;
  $("feedback").className = `feedback ${cls}`;
}

$("quiz-hear").addEventListener("click", () => say(spokenTokens(quiz.target)));

$("quiz-check").addEventListener("click", () => {
  if (quiz.solved) return;
  if (sameOnDial(clock.time, quiz.target)) {
    quiz.solved = true;
    quiz.score += quiz.tries === 0 ? 2 : 1;
    store.set("score", quiz.score);
    $("score").textContent = quiz.score;
    clock.locked = true;
    clock.svg.classList.add("right");
    feedback(quiz.tries === 0 ? "Rätt! ⭐⭐" : "Rätt! ⭐", "good");
    if (mode === "read") $("question").textContent = `${questionText(quiz.target)} = ${timePhrase(quiz.target)}`;
    else $("question").textContent = timePhrase(quiz.target);
    say(spokenTokens(quiz.target));
    $("quiz-check").hidden = true;
    $("quiz-next").hidden = false;
    return;
  }
  quiz.tries++;
  clock.svg.classList.remove("wrong");
  void clock.svg.getBoundingClientRect(); // restart the shake animation
  clock.svg.classList.add("wrong");
  if (quiz.tries >= 3) {
    clock.showGhost(quiz.target);
    feedback("Titta, så här ska visarna stå. Flytta dem dit!", "hint");
  } else {
    feedback(hint(clock.time, quiz.target), "bad");
  }
});

/** A gentle hint about which hand is off. */
function hint(t, target) {
  const minOk = t % 60 === target % 60;
  const hourOk = Math.floor(t / 60) % 12 === Math.floor(target / 60) % 12;
  if (minOk && !hourOk) return "Långa visaren är rätt! Titta på den korta visaren.";
  if (!minOk && hourOk) return "Korta visaren pekar nästan rätt. Titta på den långa visaren.";
  return "Inte riktigt. Försök igen!";
}

$("quiz-next").addEventListener("click", newQuestion);

// ---------- Settings ----------
const helpers = $("helpers");
helpers.checked = store.get("helpers", true);
clock.setHelpers(helpers.checked);
helpers.addEventListener("change", () => {
  store.set("helpers", helpers.checked);
  clock.setHelpers(helpers.checked);
});

preload();
const start = new URLSearchParams(location.search).get("mode");
setMode(["free", "listen", "read"].includes(start) ? start : "free");
