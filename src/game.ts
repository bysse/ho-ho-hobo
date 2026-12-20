import * as THREE from "three";
import { GameAudio } from "./audio";
import { Hud, ShopEntry, ShopMenu } from "./hud";
import { Planet, basisQuat, surfaceDistance, toTangent } from "./planet";
import { Player } from "./player";
import { Sky } from "./sky";
import { TouchControls } from "./touch";
import { House, World } from "./world";

/** Real seconds in one game day. */
const DAY_SECONDS = 360;
const HOURS_PER_SECOND = 24 / DAY_SECONDS;
const MAX_STICKS = 5;
const STICK_FUEL = 30;
const SAVE_KEY = "hohohobo.save.v1";

type ItemId = "hat" | "bag" | "sleigh" | "reindeer" | "cabin";

const PAWN_ITEMS: { id: ItemId; name: string; price: number; desc: string; needs?: ItemId }[] = [
  { id: "hat", name: "Santa Hat", price: 15, desc: "Your iconic hat. You lose warmth 35% slower." },
  { id: "bag", name: "Sleeping Bag", price: 35, desc: "Sleep snug even if the campfire dies overnight." },
  { id: "sleigh", name: "Sleigh", price: 80, desc: "Glide over the snow. Much faster than walking." },
  { id: "reindeer", name: "Reindeer", price: 140, desc: "Your old friend pulls the sleigh: faster still, and deliveries pay 50% more.", needs: "sleigh" },
  { id: "cabin", name: "Cozy Cabin", price: 250, desc: "Home sweet home. Buy it back to win!" },
];

const FOOD_ITEMS = [
  { name: "Gingerbread Cookie", price: 3, desc: "+30 food", hunger: 30, warmth: 0, energy: 0 },
  { name: "Hot Cocoa", price: 4, desc: "+15 food, +35 warmth", hunger: 15, warmth: 35, energy: 0 },
  { name: "Elf Espresso", price: 5, desc: "+35 energy", hunger: 0, warmth: 5, energy: 35 },
  { name: "Turnip Soup", price: 8, desc: "+60 food, +20 warmth, +10 energy", hunger: 60, warmth: 20, energy: 10 },
];

const BIN_LINES = [
  "Half a candy cane. Only slightly licked.",
  "A cold fruitcake. It's always fruitcake.",
  "Someone's leftover sprouts. Delicious, sort of.",
  "A crust of stollen. Festive!",
  "Three soggy chips and a pickle.",
];

interface SaveState {
  coins: number;
  owned: ItemId[];
  warmth: number;
  hunger: number;
  energy: number;
  hours: number;
  day: number;
  sticks: number;
  fuel: number;
  won: boolean;
}

interface Delivery {
  house: House;
  pay: number;
  /** Seconds left for the speedy-delivery tip. */
  timeLeft: number;
}

interface Action {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
}

function freshState(): SaveState {
  return { coins: 0, owned: [], warmth: 80, hunger: 70, energy: 90, hours: 8, day: 1, sticks: 0, fuel: 60, won: false };
}

export function hasSave(): boolean {
  return !!localStorage.getItem(SAVE_KEY);
}

export class Game {
  private s: SaveState = freshState();
  private delivery: Delivery | null = null;
  private busy = false;
  private started = false;
  private readonly keys = new Set<string>();
  private readonly hud = new Hud();
  private readonly shopMenu = new ShopMenu();
  readonly audio = new GameAudio();
  private readonly touch = new TouchControls(() => this.interact());
  private readonly sky: Sky;
  private readonly arrow: THREE.Group;
  private readonly beacon: THREE.Mesh;
  private camDistance = 8;
  private readonly camUp = new THREE.Vector3(0, 1, 0);
  private elapsed = 0;
  private current: Action | null = null;

  constructor(
    scene: THREE.Scene,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly planet: Planet,
    private readonly world: World,
    private readonly player: Player,
  ) {
    this.sky = new Sky(scene);
    scene.add(player.root);

    this.arrow = new THREE.Group();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.6, 4),
      new THREE.MeshStandardMaterial({ color: "#ffd34e", emissive: "#ffb000", emissiveIntensity: 0.6, flatShading: true }),
    );
    cone.rotation.x = Math.PI / 2;
    this.arrow.add(cone);
    scene.add(this.arrow);

    this.beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 16, 8, 1, true),
      new THREE.MeshBasicMaterial({ color: "#ffd34e", transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide, fog: false }),
    );
    this.beacon.visible = false;
    scene.add(this.beacon);

    this.bindInput();
    this.player.onStep = () => this.audio.step();
    const mute = document.getElementById("btn-mute")!;
    const showMute = () => (mute.textContent = this.audio.muted ? "🔇" : "🔊");
    showMute();
    mute.addEventListener("click", () => {
      this.audio.toggleMute();
      showMute();
    });
    this.toggleMute = () => {
      this.audio.toggleMute();
      showMute();
    };
    this.player.spawn(world.spawnDir, world.fire.pos);
    this.applyOwned();
    this.placeCamera(1);
  }

  // ------------------------------------------------------------------ lifecycle

  private toggleMute: () => void = () => {};

  start(loadSave: boolean): void {
    this.audio.unlock();
    this.touch.show(true);
    this.s = freshState();
    if (loadSave) {
      try {
        Object.assign(this.s, JSON.parse(localStorage.getItem(SAVE_KEY) ?? "{}"));
      } catch {
        /* corrupt save: start fresh */
      }
    }
    this.delivery = null;
    this.player.setCarrying(false);
    this.player.spawn(this.world.spawnDir, this.world.fire.pos);
    this.applyOwned();
    this.placeCamera(1);
    this.started = true;
    this.hud.show();
    if (!loadSave) {
      this.hud.toast("Brr. Rock bottom. Time to earn it all back.");
      setTimeout(() => this.hud.toast("The Gift Depot always needs delivery help."), 1500);
    } else {
      this.hud.toast(`Welcome back! Day ${this.s.day}.`);
    }
  }

  private save(): void {
    localStorage.setItem(SAVE_KEY, JSON.stringify(this.s));
  }

  private owns(id: ItemId): boolean {
    return this.s.owned.includes(id);
  }

  private applyOwned(): void {
    this.player.setHat(this.owns("hat"));
    this.player.setSleigh(this.owns("sleigh"));
    this.player.setReindeer(this.owns("reindeer"));
    this.world.sleepingBag.visible = this.owns("bag");
    if (this.owns("cabin")) this.world.showCabin();
  }

  // ------------------------------------------------------------------ input

  private bindInput(): void {
    addEventListener("keydown", (e) => {
      this.keys.add(e.code);
      if (!this.started || e.repeat) return;
      if (this.shopMenu.isOpen) {
        if (e.code === "Escape" || e.code === "KeyE") this.shopMenu.close();
        const n = Number(e.key);
        if (n >= 1 && n <= 9) this.shopMenu.press(n - 1);
        return;
      }
      if (e.code === "KeyE" || e.code === "Space") this.interact();
      if (e.code === "KeyM") this.toggleMute();
    });
    addEventListener("keyup", (e) => this.keys.delete(e.code));
    addEventListener("blur", () => this.keys.clear());
    addEventListener("wheel", (e) => {
      this.camDistance = THREE.MathUtils.clamp(this.camDistance + Math.sign(e.deltaY) * 0.8, 4.5, 16);
    });
  }

  private axis(neg: string[], pos: string[]): number {
    return (pos.some((k) => this.keys.has(k)) ? 1 : 0) - (neg.some((k) => this.keys.has(k)) ? 1 : 0);
  }

  // ------------------------------------------------------------------ frame

  update(dt: number): void {
    this.elapsed += dt;
    const paused = !this.started || this.busy || this.shopMenu.isOpen;

    if (!paused) {
      const throttle = THREE.MathUtils.clamp(this.axis(["KeyS", "ArrowDown"], ["KeyW", "ArrowUp"]) + this.touch.throttle, -1, 1);
      const turn = THREE.MathUtils.clamp(this.axis(["KeyA", "ArrowLeft"], ["KeyD", "ArrowRight"]) + this.touch.turn, -1, 1);
      const runKey = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touch.run;
      const running = !this.player.riding && throttle > 0 && runKey && this.s.energy > 5;
      let speed = running ? 7 : 4.2;
      if (this.owns("reindeer")) speed = 9.5;
      else if (this.owns("sleigh")) speed = 7;
      this.player.update(dt, throttle * (throttle < 0 ? 0.55 : 1), turn, speed, this.world.colliders);

      this.s.hours += dt * HOURS_PER_SECOND;
      if (this.s.hours >= 24) {
        this.s.hours -= 24;
        this.s.day++;
      }
      this.tickSurvival(dt, running && Math.abs(this.player.speed) > 1);
      if (this.delivery) this.delivery.timeLeft -= dt;
      this.respawnThings();
    } else {
      this.player.update(dt, 0, 0, 0, []);
    }

    this.updateFire(dt);
    this.audio.update(dt, {
      night: this.sky.night,
      fireDistance: this.s.fuel > 0 ? this.player.pos.distanceTo(this.world.fire.pos) : Infinity,
      ridingSpeed: this.player.riding && !paused ? Math.abs(this.player.speed) : 0,
    });
    this.sky.update(dt, this.s.hours, this.player.pos, this.camera);
    this.placeCamera(1 - Math.exp(-dt * 5));
    if (this.started) {
      this.updateInteraction();
      this.updateGuide();
      this.updateHud();
    }
  }

  private nearFire(): boolean {
    return this.s.fuel > 0 && this.player.pos.distanceTo(this.world.fire.pos) < 4.2;
  }

  private nearCabin(): boolean {
    return this.owns("cabin") && this.player.pos.distanceTo(this.world.cabin.obj.position) < 4.5;
  }

  private tickSurvival(dt: number, running: boolean): void {
    const s = this.s;
    const night = this.sky.night;
    let cold = (0.25 + 0.6 * night) * (this.owns("hat") ? 0.65 : 1);
    if (this.nearFire()) cold = -5;
    else if (this.nearCabin()) cold = -3;
    s.warmth = clamp(s.warmth - cold * dt);
    s.hunger = clamp(s.hunger - (running ? 0.34 : 0.16) * dt);
    s.energy = clamp(s.energy - (running ? 0.5 : 0.22) * dt);
    s.fuel = clamp(s.fuel - 0.3 * dt);

    if (s.warmth <= 0) this.collapse("Santa froze stiff");
    else if (s.hunger <= 0) this.collapse("Santa fainted from hunger");
    else if (s.energy <= 0) this.collapse("Santa fell asleep in a snowdrift");
  }

  private updateFire(dt: number): void {
    const { flame, light } = this.world.fire;
    const lit = this.s.fuel > 0;
    flame.visible = lit;
    const size = lit ? 0.45 + (this.s.fuel / 100) * 0.75 : 0;
    const flicker = 1 + Math.sin(this.elapsed * 13) * 0.06 + Math.sin(this.elapsed * 23.7) * 0.05;
    flame.scale.set(size * (2 - flicker), size * flicker, size * (2 - flicker));
    flame.rotation.y += dt * 1.5;
    light.intensity = lit ? (6 + 10 * this.sky.night) * size * flicker : 0;
  }

  private respawnThings(): void {
    for (const p of this.world.sticks) {
      if (!p.obj.visible && this.elapsed >= p.respawnAt) p.obj.visible = true;
    }
  }

  private placeCamera(blend: number): void {
    const p = this.player;
    const d = this.camDistance;
    const desired = p.pos.clone().addScaledVector(p.up, 1.4 + d * 0.45).addScaledVector(p.fwd, -d);
    this.camera.position.lerp(desired, blend);
    this.camUp.lerp(p.up, blend).normalize();
    this.camera.up.copy(this.camUp);
    this.camera.lookAt(p.pos.clone().addScaledVector(p.up, 1.3).addScaledVector(p.fwd, 1.5));
  }

  // ------------------------------------------------------------------ interaction

  private actions(): Action[] {
    const w = this.world;
    const s = this.s;
    const list: Action[] = [];

    const sleepy = s.hours >= 19 || s.hours < 5 || s.energy < 35;
    const bedLabel = sleepy ? (this.owns("bag") ? "Crawl into your sleeping bag" : "Sleep in your cardboard box") : "Not sleepy yet (after 19:00)";
    list.push({ pos: w.bed.pos, radius: 1.8, label: bedLabel, run: sleepy ? () => this.sleep(false) : undefined });
    if (this.owns("cabin")) {
      list.push({ pos: w.cabin.pos, radius: 2.2, label: sleepy ? "Sleep in your cozy cabin" : "Your cabin (sleep after 19:00)", run: sleepy ? () => this.sleep(true) : undefined });
    }

    const fireLabel = s.sticks > 0 ? `Add firewood (${s.sticks})` : s.fuel > 0 ? "Warm your hands" : "The fire is out. Find sticks!";
    list.push({ pos: w.fire.pos, radius: 2.2, label: fireLabel, run: s.sticks > 0 ? () => this.feedFire() : undefined });

    for (const pile of w.sticks) {
      if (!pile.obj.visible) continue;
      list.push({
        pos: pile.pos,
        radius: 1.6,
        label: s.sticks < MAX_STICKS ? "Pick up sticks" : "Your arms are full of sticks",
        run: s.sticks < MAX_STICKS ? () => this.pickSticks(pile) : undefined,
      });
    }

    list.push({
      pos: w.depot.pos,
      radius: 2.4,
      label: this.delivery ? "You're already carrying a present" : "Pick up a delivery job",
      run: this.delivery ? undefined : () => this.takeDelivery(),
    });
    if (this.delivery) {
      const h = this.delivery.house;
      list.push({ pos: h.pos, radius: 2.4, label: `Deliver the present to ${h.family}`, run: () => this.deliver() });
    }

    list.push({ pos: w.shop.pos, radius: 2.4, label: "Browse the pawn shop", run: () => this.openPawnShop() });
    list.push({ pos: w.food.pos, radius: 2.2, label: "Buy something warm", run: () => this.openFoodStand() });

    for (const bin of w.bins) {
      const ready = this.elapsed >= bin.readyAt;
      list.push({ pos: bin.pos, radius: 1.6, label: ready ? "Rummage through the bin" : "Picked clean, for now", run: ready ? () => this.rummage(bin) : undefined });
    }
    return list;
  }

  private updateInteraction(): void {
    let best: Action | null = null;
    let bestD = Infinity;
    if (!this.busy && !this.shopMenu.isOpen) {
      for (const a of this.actions()) {
        const d = this.player.pos.distanceTo(a.pos);
        if (d < a.radius && d < bestD) {
          best = a;
          bestD = d;
        }
      }
    }
    this.current = best;
    this.hud.setPrompt(best ? best.label : null);
  }

  private interact(): void {
    if (this.busy) return;
    this.current?.run?.();
  }

  private pickSticks(pile: World["sticks"][number]): void {
    const take = Math.min(2 + Math.floor(Math.random() * 2), MAX_STICKS - this.s.sticks);
    this.s.sticks += take;
    pile.obj.visible = false;
    pile.respawnAt = this.elapsed + 70 + Math.random() * 40;
    this.hud.toast(`+${take} sticks 🪵`);
    this.audio.pickup();
  }

  private feedFire(): void {
    const n = this.s.sticks;
    const before = this.s.fuel;
    this.s.fuel = clamp(this.s.fuel + n * STICK_FUEL);
    this.s.sticks = 0;
    this.audio.whoosh();
    this.hud.toast(before <= 0 ? "The fire crackles back to life!" : `Added ${n} sticks to the fire`, "good");
  }

  private takeDelivery(): void {
    const options = this.world.houses.filter((h) => surfaceDistance(h.pos, this.player.pos) > 12);
    const house = options[Math.floor(Math.random() * options.length)];
    const dist = surfaceDistance(house.pos, this.player.pos);
    // Balance: a walking round trip averages ~28s for ~14 coins, so the full buy-back takes ~5-6 days.
    let pay = Math.round(4 + dist * 0.22);
    if (this.owns("reindeer")) pay = Math.round(pay * 1.5);
    this.delivery = { house, pay, timeLeft: dist / 4.0 + 6 };
    this.player.setCarrying(true);
    this.audio.pickup();
    this.hud.toast(`Deliver to ${house.family}: 🪙 ${pay}. Hurry for a tip!`);
  }

  private deliver(): void {
    const d = this.delivery;
    if (!d) return;
    const tip = d.timeLeft > 0 ? Math.max(1, Math.round(d.pay * 0.25)) : 0;
    this.s.coins += d.pay + tip;
    this.delivery = null;
    this.player.setCarrying(false);
    this.audio.hoho();
    setTimeout(() => this.audio.coin(), 750);
    this.hud.toast(tip ? `Ho ho ho! +🪙 ${d.pay} and a 🪙 ${tip} tip for speed!` : `Delivered! +🪙 ${d.pay}`, "good");
    this.save();
  }

  private rummage(bin: World["bins"][number]): void {
    bin.readyAt = this.elapsed + 120;
    this.s.hunger = clamp(this.s.hunger + 18);
    this.audio.clank();
    this.hud.toast(BIN_LINES[Math.floor(Math.random() * BIN_LINES.length)]);
    if (Math.random() < 0.35) {
      const c = 1 + Math.floor(Math.random() * 3);
      this.s.coins += c;
      setTimeout(() => {
        this.hud.toast(`Found 🪙 ${c} under a banana peel!`, "good");
        this.audio.coin();
      }, 700);
    }
  }

  private pawnEntries(): ShopEntry[] {
    return PAWN_ITEMS.map((it) => ({
      name: it.name,
      desc: it.desc,
      price: it.price,
      blocked: this.owns(it.id) ? "Owned" : it.needs && !this.owns(it.needs) ? `Needs ${PAWN_ITEMS.find((x) => x.id === it.needs)!.name}` : null,
    }));
  }

  private openPawnShop(): void {
    this.shopMenu.open("Pawn Shop", "\"Ah, Mr. Claus. Your things are all still here... for a price.\"", this.pawnEntries(), this.s.coins, (i) => {
      const it = PAWN_ITEMS[i];
      const entry = this.pawnEntries()[i];
      if (entry.blocked || this.s.coins < it.price) return;
      this.s.coins -= it.price;
      this.s.owned.push(it.id);
      this.applyOwned();
      this.save();
      this.audio.buy();
      this.shopMenu.render(this.pawnEntries(), this.s.coins);
      if (it.id === "cabin") {
        this.shopMenu.close();
        this.win();
      } else {
        this.hud.toast(`Got your ${it.name} back!`, "good");
      }
    });
  }

  private openFoodStand(): void {
    const entries = (): ShopEntry[] => FOOD_ITEMS.map((f) => ({ name: f.name, desc: f.desc, price: f.price, blocked: null }));
    this.shopMenu.open("Cocoa & Cookies", "Warm treats for cold paws.", entries(), this.s.coins, (i) => {
      const f = FOOD_ITEMS[i];
      if (this.s.coins < f.price) return;
      this.s.coins -= f.price;
      this.s.hunger = clamp(this.s.hunger + f.hunger);
      this.s.warmth = clamp(this.s.warmth + f.warmth);
      this.s.energy = clamp(this.s.energy + f.energy);
      this.hud.toast(`Mmm, ${f.name.toLowerCase()}!`, "good");
      this.audio.pickup();
      this.shopMenu.render(entries(), this.s.coins);
    });
  }

  // ------------------------------------------------------------------ sleep, collapse, win

  private async sleep(inCabin: boolean): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const s = this.s;
    const night = s.hours >= 19 || s.hours < 5;
    const slept = night ? (s.hours >= 19 ? 24 - s.hours + 7 : 7 - s.hours) : 4;
    const fuelLeft = s.fuel - slept * 6;
    const warm = inCabin || this.owns("bag") || fuelLeft > 0;
    this.audio.lullaby();
    const caption = night ? `Zzz…<br><small>Day ${s.hours >= 19 ? s.day + 1 : s.day}</small>` : "A quick nap… Zzz";
    await this.hud.fade(caption, () => {
      s.hours += slept;
      if (s.hours >= 24) {
        s.hours -= 24;
        s.day++;
      }
      s.fuel = clamp(fuelLeft);
      s.hunger = clamp(s.hunger - slept * 2.5, 5);
      s.energy = night ? 100 : clamp(s.energy + 50);
      s.warmth = warm ? Math.max(s.warmth, inCabin || this.owns("bag") ? 100 : 75) : clamp(s.warmth - 30, 10);
      this.save();
    });
    this.busy = false;
    if (!warm) {
      this.hud.toast("Brr! The fire went out in the night.", "bad");
      this.audio.bad();
    }
    else if (night) this.hud.toast(inCabin ? "What a lovely night's sleep." : "Rise and shine, Santa!", "good");
  }

  private async collapse(reason: string): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const lost = Math.ceil(this.s.coins / 2);
    this.audio.bad();
    await this.hud.fade(`${reason}…<br><small>A passing elf dragged him back to camp.</small>`, () => {
      this.s.coins -= lost;
      this.s.warmth = Math.max(this.s.warmth, 50);
      this.s.hunger = Math.max(this.s.hunger, 50);
      this.s.energy = Math.max(this.s.energy, 50);
      this.s.hours = (this.s.hours + 3) % 24;
      this.delivery = null;
      this.player.setCarrying(false);
      this.player.spawn(this.world.spawnDir, this.world.fire.pos);
      this.placeCamera(1);
      this.save();
    });
    this.busy = false;
    if (lost) this.hud.toast(`Your pockets feel lighter. Lost 🪙 ${lost}.`, "bad");
  }

  private async win(): Promise<void> {
    this.busy = true;
    this.s.won = true;
    this.save();
    this.audio.hoho();
    await this.hud.fade("🏠 You bought back your cabin! 🏠<br><small>Ho ho home! Thanks for playing.</small>", () => {});
    this.busy = false;
    this.hud.toast("Your cabin is next to the old campfire.", "good");
  }

  // ------------------------------------------------------------------ guidance

  private guideTarget(): { pos: THREE.Vector3; text: string } {
    const s = this.s;
    const w = this.world;
    if (this.delivery) {
      const tip = this.delivery.timeLeft > 0 ? ` · tip ${Math.ceil(this.delivery.timeLeft)}s` : "";
      return { pos: this.delivery.house.pos, text: `Deliver the present to ${this.delivery.house.family}${tip}` };
    }
    if (s.warmth < 30) return { pos: w.fire.pos, text: s.fuel > 0 ? "You're freezing! Warm up by the campfire" : "You're freezing! Bring sticks to relight the fire" };
    if (s.hunger < 30) return { pos: w.food.pos, text: "Your tummy rumbles. Buy food or rummage in a bin" };
    const bed = this.owns("cabin") ? w.cabin.pos : w.bed.pos;
    if (s.hours >= 19 || s.hours < 5 || s.energy < 30) {
      if (s.fuel < 40 && !this.owns("bag") && !this.owns("cabin")) return { pos: w.fire.pos, text: "Night is coming: stock the campfire with sticks, then sleep" };
      return { pos: bed, text: "It's late. Time to sleep" };
    }
    const next = PAWN_ITEMS.find((it) => !this.owns(it.id) && (!it.needs || this.owns(it.needs)));
    if (next && s.coins >= next.price) return { pos: w.shop.pos, text: `You can afford your ${next.name}! Visit the pawn shop` };
    if (next) return { pos: w.depot.pos, text: `Earn coins at the Gift Depot · next: ${next.name} (🪙 ${next.price})` };
    return { pos: w.depot.pos, text: "You've got everything back. Ho ho ho!" };
  }

  private updateGuide(): void {
    const g = this.guideTarget();
    this.hud.setObjective(g.text);
    const p = this.player;
    const dist = p.pos.distanceTo(g.pos);
    this.arrow.visible = dist > 4 && !this.busy;
    if (this.arrow.visible) {
      const dir = toTangent(g.pos.clone().sub(p.pos), p.up);
      this.arrow.position.copy(p.pos).addScaledVector(p.up, 2.7 + Math.sin(this.elapsed * 4) * 0.1);
      basisQuat(p.up, dir, this.arrow.quaternion);
    }
    this.beacon.visible = !!this.delivery;
    if (this.delivery) {
      const up = this.delivery.house.pos.clone().normalize();
      this.beacon.position.copy(this.delivery.house.pos).addScaledVector(up, 8);
      this.beacon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
      (this.beacon.material as THREE.MeshBasicMaterial).opacity = 0.25 + Math.sin(this.elapsed * 3) * 0.1;
    }
  }

  private updateHud(): void {
    const s = this.s;
    this.hud.setStat("warmth", s.warmth);
    this.hud.setStat("hunger", s.hunger);
    this.hud.setStat("energy", s.energy);
    this.hud.setInfo(s.day, s.hours, s.coins, s.sticks, MAX_STICKS, s.fuel);
  }

  /** For debugging from the console. */
  get state(): SaveState {
    return this.s;
  }

  get planetRef(): Planet {
    return this.planet;
  }
}

function clamp(v: number, min = 0): number {
  return Math.max(min, Math.min(100, v));
}
