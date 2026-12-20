const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export type ToastKind = "info" | "good" | "bad";

/** Thin wrapper around the DOM overlay in index.html. */
export class Hud {
  private readonly root = $("hud");
  private readonly prompt = $("prompt");
  private readonly objective = $("objective");
  private readonly toasts = $("toasts");
  private lastPrompt = "";

  show(): void {
    this.root.classList.remove("hidden");
  }

  setStat(id: "warmth" | "hunger" | "energy", value: number): void {
    const el = $(`stat-${id}`);
    (el.querySelector(".fill") as HTMLElement).style.width = `${Math.max(0, Math.min(100, value))}%`;
    el.classList.toggle("low", value < 25);
  }

  setInfo(day: number, hours: number, coins: number, sticks: number, maxSticks: number, fuel: number): void {
    const h = Math.floor(hours);
    const m = Math.floor((hours - h) * 60 / 10) * 10;
    $("clock").textContent = `Day ${day} · ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    $("coins").textContent = `🪙 ${coins}`;
    $("sticks").textContent = `🪵 ${sticks}/${maxSticks}`;
    $("fuel").textContent = fuel > 0 ? `Campfire 🔥 ${Math.ceil(fuel)}%` : "Campfire is out";
  }

  setPrompt(text: string | null): void {
    if (text === this.lastPrompt) return;
    this.lastPrompt = text ?? "";
    this.prompt.classList.toggle("hidden", !text);
    if (text) this.prompt.innerHTML = document.body.classList.contains("touch") ? text : `<kbd>E</kbd>${text}`;
  }

  setObjective(text: string): void {
    if (this.objective.textContent !== text) this.objective.textContent = text;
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
  async fade(text: string, during: () => void): Promise<void> {
    const fade = $("fade");
    $("fade-text").innerHTML = text;
    fade.classList.add("on");
    await wait(1100);
    during();
    await wait(1600);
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
