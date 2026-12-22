// SVG analog clock with draggable hands that snap to 5 minutes.
import { wrap } from "./time.js";

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  parent?.appendChild(e);
  return e;
};

export class Clock {
  constructor(svg, { onChange, onRelease } = {}) {
    this.svg = svg;
    this.onChange = onChange;
    this.onRelease = onRelease;
    this.time = 0;
    this.locked = false;
    this.drag = null;
    this.build();
    this.set(0);
  }

  build() {
    const svg = this.svg;
    svg.setAttribute("viewBox", "-110 -110 220 220");
    el("circle", { r: 109, class: "rim" }, svg);
    el("circle", { r: 98, class: "face" }, svg);
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0;
      const a = (i * 6 * Math.PI) / 180;
      const r1 = big ? 86 : 91;
      el("line", {
        x1: Math.sin(a) * r1, y1: -Math.cos(a) * r1,
        x2: Math.sin(a) * 96, y2: -Math.cos(a) * 96,
        class: big ? "tick big" : "tick",
      }, svg);
    }
    this.helpers = el("g", { class: "helpers" }, svg);
    for (let h = 1; h <= 12; h++) {
      const a = (h * 30 * Math.PI) / 180;
      const t = el("text", { x: Math.sin(a) * 72, y: -Math.cos(a) * 72, class: "num" }, svg);
      t.textContent = h;
      const inner = el("text", { x: Math.sin(a) * 52, y: -Math.cos(a) * 52, class: "num24" }, this.helpers);
      inner.textContent = h + 12 === 24 ? "24" : h + 12;
      const mins = el("text", { x: Math.sin(a) * 103.5, y: -Math.cos(a) * 103.5, class: "nummin" }, this.helpers);
      mins.textContent = String((h * 5) % 60).padStart(2, "0");
    }
    this.ghost = el("g", { class: "ghost", visibility: "hidden" }, svg);
    this.ghostHour = el("line", { x1: 0, y1: 8, x2: 0, y2: -50, class: "hand hour" }, this.ghost);
    this.ghostMin = el("line", { x1: 0, y1: 10, x2: 0, y2: -80, class: "hand minute" }, this.ghost);

    this.hourG = el("g", { class: "handg hourg" }, svg);
    el("line", { x1: 0, y1: 8, x2: 0, y2: -50, class: "hit" }, this.hourG);
    el("line", { x1: 0, y1: 8, x2: 0, y2: -50, class: "hand hour" }, this.hourG);
    this.minG = el("g", { class: "handg ming" }, svg);
    el("line", { x1: 0, y1: 10, x2: 0, y2: -80, class: "hit" }, this.minG);
    el("line", { x1: 0, y1: 10, x2: 0, y2: -80, class: "hand minute" }, this.minG);
    el("circle", { r: 6, class: "hub" }, svg);

    svg.addEventListener("pointerdown", (e) => this.down(e));
    svg.addEventListener("pointermove", (e) => this.move(e));
    svg.addEventListener("pointerup", (e) => this.up(e));
    svg.addEventListener("pointercancel", (e) => this.up(e));
  }

  static angles(t) {
    t = wrap(t);
    const m = t % 60;
    return { min: m * 6, hour: ((Math.floor(t / 60) % 12) + m / 60) * 30 };
  }

  set(t, notify = false) {
    t = wrap(t);
    const changed = t !== this.time;
    this.time = t;
    const { min, hour } = Clock.angles(t);
    this.minG.setAttribute("transform", `rotate(${min})`);
    this.hourG.setAttribute("transform", `rotate(${hour})`);
    if (notify && changed) this.onChange?.(t);
  }

  showGhost(t) {
    if (t == null) return this.ghost.setAttribute("visibility", "hidden");
    const { min, hour } = Clock.angles(t);
    this.ghostMin.setAttribute("transform", `rotate(${min})`);
    this.ghostHour.setAttribute("transform", `rotate(${hour})`);
    this.ghost.setAttribute("visibility", "visible");
  }

  setHelpers(on) {
    this.helpers.style.display = on ? "" : "none";
  }

  angleAt(e) {
    const p = this.svg.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const q = p.matrixTransform(this.svg.getScreenCTM().inverse());
    return { deg: (Math.atan2(q.x, -q.y) * 180) / Math.PI + 360, dist: Math.hypot(q.x, q.y) } ;
  }

  down(e) {
    if (this.locked) return;
    const { deg, dist } = this.angleAt(e);
    if (dist < 6 || dist > 110) return;
    let hand;
    if (e.target.closest(".hourg")) hand = "hour";
    else if (e.target.closest(".ming")) hand = "minute";
    else {
      // Grab the hand pointing closest to where the finger landed.
      const { min, hour } = Clock.angles(this.time);
      const diff = (a) => Math.abs((((deg - a) % 360) + 540) % 360 - 180);
      hand = diff(hour) + 8 < diff(min) ? "hour" : "minute";
    }
    this.drag = { hand, id: e.pointerId };
    try {
      this.svg.setPointerCapture(e.pointerId);
    } catch {}
    this.svg.classList.add("dragging", `drag-${hand}`);
    this.move(e);
    e.preventDefault();
  }

  move(e) {
    if (!this.drag || e.pointerId !== this.drag.id) return;
    const deg = this.angleAt(e).deg % 360;
    const t = this.time;
    const m = t % 60;
    if (this.drag.hand === "minute") {
      const nm = (Math.round(deg / 30) * 5) % 60;
      let d = nm - m;
      if (d > 30) d -= 60;
      if (d < -30) d += 60;
      this.set(t + d, true);
    } else {
      // The hour hand sits partway past the hour, so compensate for the minutes.
      const h = ((Math.round(deg / 30 - m / 60) % 12) + 12) % 12;
      const a = h * 60 + m;
      const b = a + 720;
      const dist = (x) => Math.min(wrap(x - t), wrap(t - x));
      this.set(dist(a) <= dist(b) ? a : b, true);
    }
  }

  up(e) {
    if (!this.drag || e.pointerId !== this.drag.id) return;
    this.svg.classList.remove("dragging", "drag-hour", "drag-minute");
    this.drag = null;
    this.onRelease?.(this.time);
  }
}
