/**
 * A shift at the gift-wrapping shed: boxes ride a belt, each with a tag asking for a paper and
 * a bow. Pick both before the box falls off the end. The foreman is an elf who won Santa's hat.
 */

const PAPERS = [
  { id: "red", name: "Red", color: "#d8434e" },
  { id: "green", name: "Green", color: "#3fa34d" },
  { id: "blue", name: "Blue", color: "#4f8fd6" },
] as const;
const BOWS = [
  { id: "gold", name: "Gold" },
  { id: "silver", name: "Silver" },
] as const;
type Paper = (typeof PAPERS)[number]["id"];
type Bow = (typeof BOWS)[number]["id"];

const BOXES = 12;

const FOREMAN = {
  start: ["Faster, Claus! These won't wrap themselves.", "Nice hat on me, eh? Won it fair and square.", "Twelve boxes. Don't mess it up."],
  right: ["Hmph. Acceptable.", "Not bad… for an amateur.", "Keep it moving!", "Fine. FINE."],
  wrong: ["I said the OTHER colour.", "Can you even read a tag?", "That's coming out of your pay.", "Unbelievable."],
  fell: ["It fell off the end! Pick up the pace!", "Gone. Into the snow. Wonderful.", "Asleep at the belt, Claus?"],
  end: ["Same time tomorrow. Don't be late.", "Shift's over. Go on, shoo.", "You call that wrapping? …See you tomorrow."],
};

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

export class WrapGame {
  isOpen = false;
  private readonly root: HTMLElement;
  private readonly belt: HTMLElement;
  private readonly box: HTMLElement;
  private readonly tag: HTMLElement;
  private readonly say: HTMLElement;
  private readonly score: HTMLElement;
  private readonly papers: HTMLButtonElement[] = [];
  private readonly bows: HTMLButtonElement[] = [];
  private onDone: (right: number, total: number) => void = () => {};
  private n = 0;
  private right = 0;
  private want: { paper: Paper; bow: Bow } = { paper: "red", bow: "gold" };
  private paper: Paper | null = null;
  private bow: Bow | null = null;
  private t = 0;
  /** Seconds a box takes to cross the belt (it speeds up). */
  private crossing = 6;
  /** Between boxes, or showing the end-of-shift card. */
  private pause = 0;
  private over = false;
  private last = 0;
  private raf = 0;

  constructor() {
    this.root = document.createElement("div");
    this.root.id = "wrap";
    this.root.className = "modal hidden";
    this.root.innerHTML = `
      <div class="panel wrap-panel">
        <h2>🎁 Ribbon Row Wrapping Shed</h2>
        <div class="wrap-foreman"><span class="wrap-elf">🧝</span><div class="wrap-say"></div></div>
        <div class="wrap-belt"><div class="wrap-box"><div class="wrap-tag"></div></div></div>
        <div class="wrap-controls">
          <div class="wrap-row">${PAPERS.map((p, i) => `<button class="btn wrap-paper" data-i="${i}" style="--wp:${p.color}"><kbd>${i + 1}</kbd>${p.name} paper</button>`).join("")}</div>
          <div class="wrap-row">${BOWS.map((b, i) => `<button class="btn wrap-bow ${b.id}" data-i="${i}"><kbd>${i + 4}</kbd><span class="bow">🎀</span>${b.name} bow</button>`).join("")}</div>
        </div>
        <div class="wrap-score"></div>
        <p class="wrap-hint">Match the tag: pick a paper and a bow before the box falls off the belt. Esc ends the shift.</p>
      </div>`;
    document.body.appendChild(this.root);
    const $ = (sel: string) => this.root.querySelector(sel) as HTMLElement;
    this.belt = $(".wrap-belt");
    this.box = $(".wrap-box");
    this.tag = $(".wrap-tag");
    this.say = $(".wrap-say");
    this.score = $(".wrap-score");
    this.root.querySelectorAll<HTMLButtonElement>(".wrap-paper").forEach((b) => {
      this.papers.push(b);
      b.addEventListener("click", () => this.choosePaper(Number(b.dataset.i)));
    });
    this.root.querySelectorAll<HTMLButtonElement>(".wrap-bow").forEach((b) => {
      this.bows.push(b);
      b.addEventListener("click", () => this.chooseBow(Number(b.dataset.i)));
    });
    addEventListener("keydown", (e) => {
      if (!this.isOpen || e.repeat) return;
      if (this.over) {
        if (["Escape", "KeyE", "Enter", "Space"].includes(e.code)) this.close();
        return;
      }
      const k = Number(e.key);
      if (k >= 1 && k <= 3) this.choosePaper(k - 1);
      if (k >= 4 && k <= 5) this.chooseBow(k - 4);
      if (e.code === "Escape") this.finish();
    });
  }

  open(onDone: (right: number, total: number) => void): void {
    this.onDone = onDone;
    this.isOpen = true;
    this.over = false;
    this.n = 0;
    this.right = 0;
    this.crossing = 6;
    this.root.classList.remove("hidden");
    this.root.querySelector(".wrap-controls")!.classList.remove("hidden");
    this.talk(pick(FOREMAN.start));
    this.nextBox();
    this.last = performance.now();
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame((t) => this.frame(t));
  }

  private nextBox(): void {
    this.paper = null;
    this.bow = null;
    this.t = 0;
    this.want = { paper: pick(PAPERS).id, bow: pick(BOWS).id };
    const p = PAPERS.find((x) => x.id === this.want.paper)!;
    this.tag.innerHTML = `<span class="swatch" style="background:${p.color}"></span>${p.name} · <span class="bow ${this.want.bow}">🎀</span>${this.want.bow === "gold" ? "Gold" : "Silver"}`;
    this.box.className = "wrap-box";
    this.box.style.removeProperty("--wp");
    this.box.dataset.bow = "";
    this.highlight();
    this.updateScore();
  }

  private choosePaper(i: number): void {
    if (this.pause > 0 || this.over) return;
    this.paper = PAPERS[i].id;
    this.box.style.setProperty("--wp", PAPERS[i].color);
    this.box.classList.add("papered");
    this.highlight();
    this.check();
  }

  private chooseBow(i: number): void {
    if (this.pause > 0 || this.over) return;
    this.bow = BOWS[i].id;
    this.box.dataset.bow = this.bow;
    this.highlight();
    this.check();
  }

  private check(): void {
    if (!this.paper || !this.bow) return;
    const ok = this.paper === this.want.paper && this.bow === this.want.bow;
    if (ok) this.right++;
    this.box.classList.add(ok ? "good" : "bad");
    this.talk(pick(ok ? FOREMAN.right : FOREMAN.wrong));
    this.done();
  }

  private done(): void {
    this.n++;
    this.crossing = Math.max(2.6, this.crossing * 0.9);
    this.pause = 0.7;
    this.updateScore();
  }

  private frame(now: number): void {
    if (!this.isOpen) return;
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    if (!this.over) {
      if (this.pause > 0) {
        this.pause -= dt;
        if (this.pause <= 0) {
          if (this.n >= BOXES) this.finish();
          else this.nextBox();
        }
      } else {
        this.t += dt / this.crossing;
        if (this.t >= 1) {
          this.box.classList.add("fell");
          this.talk(pick(FOREMAN.fell));
          this.done();
        }
      }
      const travel = this.belt.clientWidth - this.box.offsetWidth;
      this.box.style.transform = `translateX(${Math.min(1, this.t) * travel}px)`;
    }
    this.raf = requestAnimationFrame((t) => this.frame(t));
  }

  private finish(): void {
    if (this.over) return;
    this.over = true;
    this.root.querySelector(".wrap-controls")!.classList.add("hidden");
    this.talk(pick(FOREMAN.end));
    const pay = this.right + (this.right === BOXES ? 3 : 0);
    this.score.innerHTML = `Wrapped right: <b>${this.right}/${BOXES}</b> · Pay: <b>🪙 ${pay}</b><br><small>E or Esc to leave</small>`;
  }

  private close(): void {
    this.isOpen = false;
    cancelAnimationFrame(this.raf);
    this.root.classList.add("hidden");
    this.onDone(this.right, BOXES);
  }

  private talk(text: string): void {
    this.say.textContent = text;
    this.say.classList.remove("pop");
    void this.say.offsetWidth;
    this.say.classList.add("pop");
  }

  private highlight(): void {
    this.papers.forEach((b, i) => b.classList.toggle("on", PAPERS[i].id === this.paper));
    this.bows.forEach((b, i) => b.classList.toggle("on", BOWS[i].id === this.bow));
  }

  private updateScore(): void {
    this.score.textContent = `Box ${Math.min(this.n + 1, BOXES)} of ${BOXES} · wrapped right: ${this.right}`;
  }
}
