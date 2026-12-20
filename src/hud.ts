
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export type ToastKind = "info" | "good" | "bad";

export interface MissionCard {
  icon: string;
  title: string;
  detail: string;
  /** warn: survival need, job: work, goal: next buy-back. */
  kind: "warn" | "job" | "goal";
  /** 0..1, drawn as a bar. */
  progress?: number;
}

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Thin wrapper around the DOM overlay in index.html. */
export class Hud {
  private readonly root = $("hud");
  private readonly prompt = $("prompt");
  private readonly missions = $("missions");
  private lastMissions = "";
  private readonly toasts = $("toasts");
  private lastPrompt = "";

  show(): void {
    this.root.classList.remove("hidden");
  }

  setStat(id: "warmth" | "hunger" | "energy" | "belly", value: number, lowBelow = 25): void {
    const el = $(`stat-${id}`);
    (el.querySelector(".fill") as HTMLElement).style.width = `${Math.max(0, Math.min(100, value))}%`;
    el.classList.toggle("low", value < lowBelow);
  }

  setInfo(hours: number, countdown: string | null, coins: number, sticks: number, maxSticks: number): void {
    const h = Math.floor(hours);
    const m = Math.floor((hours - h) * 60 / 10) * 10;
    const night = hours < 6.5 || hours >= 18;
    $("date").textContent = `${night ? "🌙" : "☀️"} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    if (countdown) $("countdown").textContent = `🎄 ${countdown}`;
    $("calendar").classList.toggle("morning", !!countdown);
    $("coins").textContent = `🪙 ${coins}`;
    $("sticks").textContent = `🪵 ${sticks}/${maxSticks}`;
  }

  /** Firewood left, floating over the campfire; `at` is in screen pixels, or null when the fire is off screen or far away. */
  setFireLabel(at: { x: number; y: number } | null, fuel: number): void {
    const el = $("fire-label");
    el.classList.toggle("hidden", !at);
    if (!at) return;
    el.style.left = `${at.x}px`;
    el.style.top = `${at.y}px`;
    // Never sit under the action prompt: if they overlap, the label steps aside.
    if (!this.prompt.classList.contains("hidden")) {
      const a = el.getBoundingClientRect();
      const b = this.prompt.getBoundingClientRect();
      if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) el.classList.add("hidden");
    }
    el.classList.toggle("low", fuel < 35);
    const text = fuel > 0 ? `🔥 ${Math.ceil(fuel)}%` : "🔥 Out";
    if (el.dataset.text !== text) {
      el.dataset.text = text;
      el.innerHTML = `<span>${text}</span><div class="fbar"><div style="width:${Math.max(0, Math.min(100, fuel))}%"></div></div>`;
    }
  }

  /** The 🎁 delivery tag; `angle` (radians, 0 = up) means it's pinned to the screen edge and points that way. */
  setDeliveryMarker(m: { x: number; y: number; angle: number | null; text: string } | null): void {
    const el = $("deliver-mark");
    el.classList.toggle("hidden", !m);
    if (!m) return;
    el.style.left = `${m.x}px`;
    el.style.top = `${m.y}px`;
    el.classList.toggle("edge", m.angle !== null);
    const arrow = el.querySelector(".dm-arrow") as HTMLElement;
    if (m.angle !== null) arrow.style.transform = `rotate(${m.angle}rad) translateY(-44px)`;
    const text = el.querySelector(".dm-text")!;
    if (text.textContent !== m.text) text.textContent = m.text;
  }

  /** A little hop on a counter chip instead of a toast. */
  bump(id: "sticks" | "cans" | "coins"): void {
    const el = $(id);
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }

  setPrompt(text: string | null): void {
    if (text === this.lastPrompt) return;
    this.lastPrompt = text ?? "";
    this.prompt.classList.toggle("hidden", !text);
    if (text) this.prompt.innerHTML = document.body.classList.contains("touch") ? `<kbd>👆</kbd>${esc(text)}` : `<kbd>E</kbd>${esc(text)}`;
  }

  /** Only the two most pressing cards, and only the first one explains itself. */
  setMissions(cards: MissionCard[]): void {
    const html = cards
      .slice(0, 2)
      .map((c, i) => {
        if (i > 0) c = { ...c, detail: "" };
        const bar = c.progress === undefined ? "" : `<div class="mbar"><div style="width:${Math.round(c.progress * 100)}%"></div></div>`;
        return `<div class="mission ${c.kind}"><span class="micon">${c.icon}</span><div class="mtext"><div class="mtitle">${esc(c.title)}</div>${c.detail ? `<div class="mdetail">${esc(c.detail)}</div>` : ""}${bar}</div></div>`;
      })
      .join("");
    if (html === this.lastMissions) return;
    this.lastMissions = html;
    this.missions.innerHTML = html;
  }

  toast(text: string, kind: ToastKind = "info"): void {
    const el = document.createElement("div");
    el.className = `toast ${kind === "info" ? "" : kind}`;
    el.textContent = text;
    this.toasts.appendChild(el);
    setTimeout(() => el.remove(), 3600);
    while (this.toasts.children.length > 4) this.toasts.firstChild?.remove();
  }

  /** Fade to black with a caption, run `during` while dark, then fade back. */
  async fade(text: string, during: () => void, holdMs = 1600): Promise<void> {
    const fade = $("fade");
    $("fade-text").innerHTML = text;
    fade.classList.add("on");
    await wait(1100);
    during();
    await wait(holdMs);
    fade.classList.remove("on");
    await wait(600);
  }
}

export function wait(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export interface ShopEntry {
  name: string;
  desc: string;
  price: number;
  /** null if it can be bought, otherwise why not (e.g. "Owned"). */
  blocked: string | null;
}

/** The buy menu used by the pawn shop and the food stand. */
export class ShopMenu {
  private readonly el = $("shop");
  private onBuy: ((i: number) => void) | null = null;
  private entries: ShopEntry[] = [];

  constructor() {
    $("shop-close").addEventListener("click", () => this.close());
  }

  get isOpen(): boolean {
    return !this.el.classList.contains("hidden");
  }

  open(title: string, sub: string, entries: ShopEntry[], coins: number, onBuy: (i: number) => void): void {
    this.onBuy = onBuy;
    $("shop-title").textContent = title;
    $("shop-sub").textContent = sub;
    this.render(entries, coins);
    this.el.classList.remove("hidden");
  }

  render(entries: ShopEntry[], coins: number): void {
    this.entries = entries;
    const list = $("shop-items");
    list.innerHTML = "";
    entries.forEach((e, i) => {
      const row = document.createElement("div");
      row.className = `item ${e.blocked === "Owned" ? "owned" : ""}`;
      row.innerHTML = `<span class="key">${i + 1}</span><div class="info"><div class="name"></div><div class="desc"></div></div>`;
      (row.querySelector(".name") as HTMLElement).textContent = e.name;
      (row.querySelector(".desc") as HTMLElement).textContent = e.desc;
      const btn = document.createElement("button");
      btn.className = "btn";
      btn.textContent = e.blocked ?? `🪙 ${e.price}`;
      btn.disabled = !!e.blocked || coins < e.price;
      btn.addEventListener("click", () => this.onBuy?.(i));
      row.appendChild(btn);
      list.appendChild(row);
    });
  }

  /** Keyboard shortcut: number keys buy. */
  press(i: number): void {
    if (this.isOpen && i < this.entries.length) this.onBuy?.(i);
  }

  close(): void {
    this.el.classList.add("hidden");
    this.onBuy = null;
  }
}
