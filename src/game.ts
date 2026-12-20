import * as THREE from "three";
import { GameAudio } from "./audio";
import { calendar } from "./calendar";
import { Hud, MissionCard, ShopEntry, ShopMenu } from "./hud";
import { Flashback } from "./flashback";
import { Intro, STAND_POS } from "./intro";
import { Planet, basisQuat, surfaceDistance, toTangent } from "./planet";
import { Player } from "./player";
import { Sky } from "./sky";
import { TouchControls } from "./touch";
import { House, Spot, World } from "./world";

/** Real seconds in one game day. */
const DAY_SECONDS = 360;
const HOURS_PER_SECOND = 24 / DAY_SECONDS;
const MAX_STICKS = 5;
const STICK_FUEL = 30;
const MAX_CANS = 12;
const SAVE_KEY = "hohohobo.save.v2";

type ItemId = "boots" | "pants" | "coat" | "hat" | "bag" | "sleigh" | "reindeer" | "cabin";

const PAWN_ITEMS: { id: ItemId; name: string; price: number; desc: string; needs?: ItemId }[] = [
  { id: "boots", name: "Boots", price: 8, desc: "No more frozen toes. A little warmer." },
  { id: "pants", name: "Trousers", price: 12, desc: "Much less breezy. Warmer." },
  { id: "coat", name: "Red Coat", price: 25, desc: "The famous coat (patched). A lot warmer." },
  { id: "hat", name: "Santa Hat", price: 15, desc: "Your iconic hat. Keeps your head warm." },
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
  { name: "Christmas Pudding", price: 10, desc: "+40 food, +10 warmth, and a rounder belly", hunger: 40, warmth: 10, energy: 0, weight: 6 },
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
  /** Cans carried, worth a coin each at the recycler. */
  cans: number;
  /** 0..100: how round Santa is. Cold nights thin him out; eating past full fattens him up. */
  weight: number;
  /** Christmas morning has been celebrated (the calendar runs Dec 1 to 24). */
  christmas: boolean;
}

interface Mission extends MissionCard {
  /** Where the guide arrow points for this mission, if anywhere. */
  pos?: THREE.Vector3;
}

interface Delivery {
  house: House;
  pay: number;
  /** Seconds left for the speedy-delivery tip. */
  timeLeft: number;
}

/** Something Santa is busy doing in place: singing at a door or begging on a bench. */
type Activity =
  | { kind: "sing"; house: House; until: number; title: string }
  | { kind: "beg"; bench: Spot; nextRoll: number; earned: number };

const SING_LINES: Record<string, string> = {
  "Jingle Bells": "♪ Jingle bells, jingle bells… ♪",
  "Deck the Halls": "♪ Deck the halls with boughs of holly… ♪",
  "We Wish You a Merry Christmas": "♪ We wish you a merry Christmas… ♪",
  "Joy to the World": "♪ Joy to the world… ♪",
};

const BEG_LINES = [
  "A kind elf drops a coin in your cup.",
  "Someone tosses you a coin. Bless them!",
  "A little girl gives you a coin and a pat on the head.",
  "\"Here you go, old timer.\"",
  "A snowman-shaped coin! Still counts.",
];
const BEG_SNARKS = ["An elf walks by: \"Get a job, Claus!\"", "A reindeer stares at you. Awkward.", "\"Aren't you… no, can't be.\""];

interface Action {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
}

function freshState(): SaveState {
  return { coins: 0, owned: [], warmth: 80, hunger: 70, energy: 90, hours: 8, day: 1, sticks: 0, fuel: 60, won: false, christmas: false, weight: 75, cans: 0 };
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
  /** Horizontal look direction of the orbit camera (tangent at Santa); mouse yaw turns it. */
  private readonly camFwd = new THREE.Vector3(0, 0, 1);
  private camPitch = 0.42;
  private readonly canvas = document.getElementById("game") as HTMLCanvasElement;
  private elapsed = 0;
  private current: Action | null = null;
  private intro: Intro | null = null;
  private activity: Activity | null = null;
  private readonly bubble = document.getElementById("bubble")!;
  private flashback: Flashback | null = null;
  private readonly mainScene: THREE.Scene;

  constructor(
    scene: THREE.Scene,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly planet: Planet,
    private readonly world: World,
    private readonly player: Player,
  ) {
    this.mainScene = scene;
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
    this.audio.onSong = (title) => {
      if (this.started) this.hud.toast(`♪ ${title}`);
    };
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
    this.player.spawn(world.spawnDir, world.depot.pos);
    this.applyOwned();
    this.resetCamera();
  }

  // ------------------------------------------------------------------ lifecycle

  private toggleMute: () => void = () => {};

  start(loadSave: boolean): void {
    this.audio.unlock();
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
    this.player.spawn(this.world.spawnDir, this.world.depot.pos);
    this.applyOwned();
    if (loadSave) {
      this.resetCamera();
      this.begin(true);
    } else {
      // New game: flashback to the poker game, then wake up in the box at dawn.
      this.s.hours = 7.4;
      this.flashback = new Flashback(this.audio);
    }
  }

  /** Hand control to the player. */
  private begin(loaded: boolean): void {
    this.started = true;
    this.hud.show();
    this.touch.show(true);
    if (loaded) {
      this.hud.toast(`Welcome back! It's ${calendar(this.s.day).date}.`);
    } else {
      this.hud.toast("Rock bottom. Time to earn it all back before Christmas.");
      setTimeout(() => this.hud.toast("The Gift Depot always needs delivery help."), 1500);
    }
  }

  /** What to draw this frame: the flashback has its own little scene. */
  get view(): { scene: THREE.Scene; camera: THREE.Camera } {
    return this.flashback ? { scene: this.flashback.scene, camera: this.flashback.camera } : { scene: this.mainScene, camera: this.camera };
  }

  /** End (or skip) the opening: flashback and wake-up scene. */
  private endIntro(): void {
    if (!this.intro && !this.flashback) return;
    this.flashback?.finish();
    this.flashback = null;
    this.intro?.finish();
    this.intro = null;
    document.getElementById("fade")!.classList.remove("on");
    document.getElementById("skip")!.classList.add("hidden");
    const stand = this.world.bed.obj.localToWorld(STAND_POS.clone());
    this.player.spawn(stand.normalize(), this.world.depot.pos);
    this.resetCamera();
    this.begin(false);
  }

  private save(): void {
    localStorage.setItem(SAVE_KEY, JSON.stringify(this.s));
  }

  private owns(id: ItemId): boolean {
    return this.s.owned.includes(id);
  }

  private setWeight(w: number): void {
    this.s.weight = clamp(w);
    this.player.setWeight(this.s.weight);
  }

  private applyOwned(): void {
    this.player.setOutfit({ boots: this.owns("boots"), pants: this.owns("pants"), coat: this.owns("coat"), hat: this.owns("hat") });
    this.player.setWeight(this.s.weight);
    this.player.setSleigh(this.owns("sleigh"));
    this.player.setReindeer(this.owns("reindeer"));
    this.world.sleepingBag.visible = this.owns("bag");
    if (this.owns("cabin")) this.world.showCabin();
  }

  // ------------------------------------------------------------------ input

  private bindInput(): void {
    addEventListener("keydown", (e) => {
      this.keys.add(e.code);
      if (this.intro || this.flashback) {
        if (!e.repeat) this.endIntro();
        return;
      }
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
    addEventListener("pointerdown", () => (this.intro || this.flashback) && this.endIntro());
    addEventListener("blur", () => this.keys.clear());
    // Mouse look: click the game to capture the mouse (Esc releases it).
    this.canvas.addEventListener("click", () => {
      if (this.started && !this.busy && !this.shopMenu.isOpen && !this.touch.enabled && !document.pointerLockElement) {
        void this.canvas.requestPointerLock();
      }
    });
    addEventListener("mousemove", (e) => {
      if (document.pointerLockElement === this.canvas) this.look(e.movementX, e.movementY);
    });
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
      // Camera-relative movement: W/S along the view, A/D sideways. Arrow left/right turn the camera.
      const p = this.player;
      const camTurn = this.axis(["ArrowRight"], ["ArrowLeft"]);
      if (camTurn) this.camFwd.applyAxisAngle(p.up, camTurn * 2.2 * dt);
      const look = this.touch.takeLook();
      if (look.x || look.y) this.look(look.x * 1.6, look.y * 1.6);
      toTangent(this.camFwd, p.up);
      const forward = THREE.MathUtils.clamp(this.axis(["KeyS", "ArrowDown"], ["KeyW", "ArrowUp"]) + this.touch.throttle, -1, 1);
      const strafe = THREE.MathUtils.clamp(this.axis(["KeyA"], ["KeyD"]) + this.touch.turn, -1, 1);
      const right = new THREE.Vector3().crossVectors(this.camFwd, p.up);
      const move = this.camFwd.clone().multiplyScalar(forward).addScaledVector(right, strafe);
      if (move.lengthSq() > 1) move.normalize();
      let moving = move.lengthSq() > 0.0025;
      if (moving && this.activity?.kind === "beg") this.stopActivity();
      if (this.activity) moving = false; // singing: stay put until the song is done
      const runKey = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touch.run;
      const running = !this.player.riding && moving && runKey && this.s.energy > 5;
      let speed = running ? 7 : 4.2;
      if (this.owns("reindeer")) speed = 9.5;
      else if (this.owns("sleigh")) speed = 7;
      this.player.update(dt, moving ? move : null, speed, this.world.colliders);

      this.s.hours += dt * HOURS_PER_SECOND;
      if (this.s.hours >= 24) {
        this.s.hours -= 24;
        this.s.day++;
        if (this.s.day === 25) void this.christmasMorning();
      }
      this.tickSurvival(dt, running && Math.abs(this.player.speed) > 1);
      this.updateActivity();
      if (this.delivery) this.delivery.timeLeft -= dt;
      this.respawnThings();
    } else if (this.flashback) {
      this.flashback.update(dt);
      if (this.flashback.done) {
        this.flashback = null;
        this.intro = new Intro(this.player, this.world, this.camera, this.audio);
      }
    } else if (this.intro) {
      this.intro.update(dt);
      if (this.intro.done) this.endIntro();
    } else {
      this.player.update(dt, null, 0, []);
    }

    this.updateFire(dt);
    this.audio.update(dt, {
      night: this.sky.night,
      fireDistance: this.s.fuel > 0 ? this.player.pos.distanceTo(this.world.fire.pos) : Infinity,
      ridingSpeed: this.player.riding && !paused ? Math.abs(this.player.speed) : 0,
    });
    this.sky.update(dt, this.s.hours, this.player.pos, this.camera);
    if (!this.intro && !this.flashback) this.placeCamera(1 - Math.exp(-dt * 14));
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
    // In just underpants the cold bites; every piece of clothing and a round belly help.
    const clothes = 1.45 - (this.owns("boots") ? 0.12 : 0) - (this.owns("pants") ? 0.15 : 0) - (this.owns("coat") ? 0.3 : 0) - (this.owns("hat") ? 0.13 : 0);
    const skinny = 1 + (1 - s.weight / 100) * 0.5;
    const still = this.activity?.kind === "beg" ? 1.3 : 1; // sitting still on a cold bench
    let cold = (0.25 + 0.6 * night) * clothes * skinny * still;
    if (this.nearFire()) cold = -5;
    else if (this.nearCabin()) cold = -3;
    s.warmth = clamp(s.warmth - cold * dt);
    s.hunger = clamp(s.hunger - (running ? 0.34 : 0.16) * dt);
    s.energy = clamp(s.energy - (running ? 0.5 : 0.22) * dt);
    s.fuel = clamp(s.fuel - 0.3 * dt);
    if (s.hunger < 15) this.setWeight(s.weight - 0.05 * dt);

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
    for (const p of [...this.world.sticks, ...this.world.cans]) {
      if (!p.obj.visible && this.elapsed >= p.respawnAt) p.obj.visible = true;
    }
  }

  /** Third-person orbit camera around Santa, aimed by the mouse (yaw = camFwd, pitch). */
  private placeCamera(blend: number): void {
    const p = this.player;
    toTangent(this.camFwd, p.up);
    const d = this.camDistance;
    const pivot = p.pos.clone().addScaledVector(p.up, 1.4);
    const desired = pivot
      .clone()
      .addScaledVector(this.camFwd, -Math.cos(this.camPitch) * d)
      .addScaledVector(p.up, Math.sin(this.camPitch) * d);
    this.camera.position.lerp(desired, blend);
    this.camUp.lerp(p.up, blend).normalize();
    this.camera.up.copy(this.camUp);
    this.camera.lookAt(pivot);
  }

  /** Snap the camera behind Santa (after spawning). */
  private resetCamera(): void {
    this.camFwd.copy(this.player.fwd);
    this.camPitch = 0.42;
    this.camUp.copy(this.player.up);
    this.placeCamera(1);
  }

  private look(dx: number, dy: number): void {
    this.camFwd.applyAxisAngle(this.player.up, -dx * 0.0025);
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * 0.0025, -0.12, 1.25);
  }

  private releaseMouse(): void {
    if (document.pointerLockElement) document.exitPointerLock();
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

    if (s.sticks < MAX_STICKS) {
      for (const pile of w.sticks) if (pile.obj.visible) list.push({ pos: pile.pos, radius: 1.6, label: "Pick up sticks", run: () => this.pickSticks(pile) });
    }
    if (s.cans < MAX_CANS) {
      for (const can of w.cans) if (can.obj.visible) list.push({ pos: can.pos, radius: 1.4, label: "Pick up the can", run: () => this.pickCan(can) });
    }
    if (s.cans > 0) {
      list.push({ pos: w.recycler.pos, radius: 2.0, label: `Recycle ${s.cans} can${s.cans > 1 ? "s" : ""} for 🪙 ${s.cans}`, run: () => this.recycle() });
    }
    for (const bench of w.benches) list.push({ pos: bench.pos, radius: 1.8, label: "Sit down and beg for coins", run: () => this.startBegging(bench) });
    for (const house of w.houses) {
      if (house.sungDay === s.day || this.delivery?.house === house) continue;
      list.push({ pos: house.door, radius: 1.8, label: `Sing a carol for ${house.family}`, run: () => this.startSinging(house) });
    }

    if (!this.delivery) {
      const dressed = this.owns("pants") && this.owns("coat");
      list.push(
        dressed
          ? { pos: w.depot.pos, radius: 2.4, label: "Pick up a delivery job", run: () => this.takeDelivery() }
          : { pos: w.depot.pos, radius: 2.4, label: "\"Not in your underpants, mister!\" (need trousers + coat)" },
      );
    }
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
    const act = this.activity;
    if (act?.kind === "beg") {
      best = { pos: this.player.pos, radius: 1, label: `Begging… 🪙 ${act.earned} so far (E or move to get up)`, run: () => this.stopActivity() };
    } else if (act) {
      best = { pos: this.player.pos, radius: 1, label: "Singing…" };
    } else if (!this.busy && !this.shopMenu.isOpen) {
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

  private pickCan(can: World["cans"][number]): void {
    this.s.cans++;
    can.obj.visible = false;
    can.respawnAt = this.elapsed + 180 + Math.random() * 120;
    this.audio.clank();
    this.hud.toast(`+1 can 🥫 (${this.s.cans}/${MAX_CANS})`);
  }

  private recycle(): void {
    const n = this.s.cans;
    this.s.cans = 0;
    this.s.coins += n;
    this.audio.clank();
    setTimeout(() => this.audio.coin(), 300);
    this.hud.toast(`Clunk clunk… the Recycle-o-matic pays 🪙 ${n}!`, "good");
    this.save();
  }

  private startBegging(bench: Spot): void {
    // Sit in the middle of the bench, facing out.
    const seat = bench.obj.localToWorld(new THREE.Vector3(0, 0, 0.1));
    const facing = bench.obj.localToWorld(new THREE.Vector3(0, 0, 2)).sub(seat);
    this.player.placeAt(seat, facing);
    this.player.pose = "sit";
    this.activity = { kind: "beg", bench, nextRoll: this.elapsed + 1, earned: 0 };
    this.hud.toast("You hold out your cup and look hopeful…");
  }

  private startSinging(house: House): void {
    const towardHouse = house.obj.position.clone().sub(house.door);
    this.player.placeAt(house.door, towardHouse);
    this.player.pose = "sing";
    const { title, seconds } = this.audio.singPhrase();
    this.activity = { kind: "sing", house, until: this.elapsed + seconds + 0.4, title };
  }

  private stopActivity(): void {
    const act = this.activity;
    if (!act) return;
    this.activity = null;
    this.player.pose = "none";
    this.bubble.classList.add("hidden");
    if (act.kind === "beg") {
      this.player.placeAt(act.bench.pos, act.bench.obj.localToWorld(new THREE.Vector3(0, 0, 3)).sub(act.bench.pos));
      if (act.earned) this.save();
    }
  }

  private updateActivity(): void {
    const act = this.activity;
    if (!act) return;
    if (act.kind === "beg") {
      if (this.elapsed < act.nextRoll) return;
      // Balance: ~6 coins a real minute by day in underpants, below what deliveries pay.
      act.nextRoll = this.elapsed + 4;
      const daytime = this.s.hours >= 7 && this.s.hours < 19;
      // Folks pity a Santa in his underpants a bit more.
      const chance = (daytime ? 0.3 : 0.08) * (this.owns("coat") ? 1 : 1.35);
      const roll = Math.random();
      if (roll < chance) {
        const c = Math.random() < 0.15 ? 2 : 1;
        this.s.coins += c;
        act.earned += c;
        this.audio.coin();
        this.hud.toast(`${BEG_LINES[Math.floor(Math.random() * BEG_LINES.length)]} +🪙 ${c}`, "good");
      } else if (roll > 0.985) {
        this.hud.toast(BEG_SNARKS[Math.floor(Math.random() * BEG_SNARKS.length)]);
      }
      return;
    }
    // Singing: show the lyric over Santa's head, then see how the house liked it.
    this.bubble.textContent = SING_LINES[act.title] ?? "♪ La la la… ♪";
    this.bubble.classList.remove("hidden");
    const head = this.player.head.localToWorld(new THREE.Vector3(0, 0.8, 0)).project(this.camera);
    this.bubble.style.left = `${(head.x * 0.5 + 0.5) * innerWidth}px`;
    this.bubble.style.top = `${(-head.y * 0.5 + 0.5) * innerHeight}px`;
    if (this.elapsed < act.until) return;
    const house = act.house;
    house.sungDay = this.s.day;
    this.stopActivity();
    if (!this.owns("coat") && Math.random() < 0.5) {
      this.audio.slam();
      this.hud.toast(`${house.family}: "Eek! Put some clothes on!" *SLAM*`, "bad");
      return;
    }
    const evening = this.s.hours >= 16 && this.s.hours < 21;
    const c = 1 + Math.floor(Math.random() * 3) + (this.owns("hat") ? 1 : 0) + (evening ? 1 : 0);
    this.s.coins += c;
    this.audio.coin();
    if (Math.random() < 0.3) {
      this.s.hunger = clamp(this.s.hunger + 15);
      this.hud.toast(`${house.family} loved it! +🪙 ${c} and a cookie 🍪`, "good");
    } else {
      this.hud.toast(`${house.family} loved it! +🪙 ${c}`, "good");
    }
    this.save();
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
    // Balance (planet radius 40): jobs run 12-125 units, paying ~6-20 coins.
    let pay = Math.round(4 + dist * 0.13);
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
    if (Math.random() < 0.4 && this.s.cans < MAX_CANS) {
      const n = Math.min(MAX_CANS - this.s.cans, 1 + Math.floor(Math.random() * 2));
      this.s.cans += n;
      setTimeout(() => this.hud.toast(`…and ${n} empty can${n > 1 ? "s" : ""} for recycling 🥫`), 400);
    }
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
    this.releaseMouse();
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
    this.releaseMouse();
    const entries = (): ShopEntry[] => FOOD_ITEMS.map((f) => ({ name: f.name, desc: f.desc, price: f.price, blocked: null }));
    this.shopMenu.open("Cocoa & Cookies", "Warm treats for cold paws.", entries(), this.s.coins, (i) => {
      const f = FOOD_ITEMS[i];
      if (this.s.coins < f.price) return;
      this.s.coins -= f.price;
      // Eating past full goes straight to the belly.
      const overflow = Math.max(0, this.s.hunger + f.hunger - 100);
      const gain = overflow * 0.2 + (f.weight ?? 0);
      this.s.hunger = clamp(this.s.hunger + f.hunger);
      this.s.warmth = clamp(this.s.warmth + f.warmth);
      this.s.energy = clamp(this.s.energy + f.energy);
      if (gain > 0) this.setWeight(this.s.weight + gain);
      this.hud.toast(gain >= 1 ? `Mmm, ${f.name.toLowerCase()}! Belly +${Math.round(gain)} 🎅` : `Mmm, ${f.name.toLowerCase()}!`, "good");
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
    // Every night out in the cold thins Santa a little; how much depends on how he slept.
    const thinner = !night ? 0 : inCabin ? 0 : this.owns("bag") ? 2 : warm ? 4 : 9;
    this.audio.lullaby();
    const wake = calendar(s.hours >= 19 ? s.day + 1 : s.day);
    const caption = night ? `Zzz…<br><small>${wake.date} · ${wake.countdown}</small>` : "A quick nap… Zzz";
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
      this.setWeight(s.weight - thinner);
      this.save();
    });
    this.busy = false;
    if (s.day === 25 && !s.christmas) {
      await this.christmasMorning();
      return;
    }
    if (!warm) {
      this.hud.toast("Brr! The fire went out in the night.", "bad");
      this.audio.bad();
    }
    if (thinner >= 4) setTimeout(() => this.hud.toast(`A cold night… Santa got a bit thinner (belly -${thinner}). Must eat up before Christmas!`, "bad"), 900);
    else if (night) this.hud.toast(inCabin ? "What a lovely night's sleep." : "Rise and shine, Santa!", "good");
  }

  private async collapse(reason: string): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const lost = Math.ceil(this.s.coins / 2);
    this.stopActivity();
    this.audio.bad();
    await this.hud.fade(`${reason}…<br><small>A passing elf dragged him back to camp.</small>`, () => {
      this.s.coins -= lost;
      this.setWeight(this.s.weight - 5);
      this.s.warmth = Math.max(this.s.warmth, 50);
      this.s.hunger = Math.max(this.s.hunger, 50);
      this.s.energy = Math.max(this.s.energy, 50);
      this.s.hours = (this.s.hours + 3) % 24;
      this.delivery = null;
      this.player.setCarrying(false);
      this.player.spawn(this.world.spawnDir, this.world.depot.pos);
      this.resetCamera();
      this.save();
    });
    this.busy = false;
    if (lost) this.hud.toast(`Your pockets feel lighter. Lost 🪙 ${lost}.`, "bad");
  }

  /** Dec 25: sum up what Santa got back. Play continues afterwards. */
  private async christmasMorning(): Promise<void> {
    if (this.s.christmas) return;
    while (this.busy) await new Promise((r) => setTimeout(r, 200));
    this.busy = true;
    this.s.christmas = true;
    this.save();
    const got = PAWN_ITEMS.filter((it) => this.owns(it.id));
    const missing = PAWN_ITEMS.filter((it) => !this.owns(it.id));
    this.audio.hoho();
    const w = this.s.weight;
    const belly = w >= 95 ? "And he's perfectly round. Ho ho ho!" : w >= 75 ? "He's a little on the slim side this year." : "He's far too skinny… he'll fall right down the chimney!";
    const text = missing.length === 0
      ? `🎄 Merry Christmas! 🎄<br><small>Santa is home with everything back.<br>${belly}</small>`
      : `🎄 Christmas morning 🎄<br><small>You got back ${got.length} of ${PAWN_ITEMS.length}${got.length ? ": " + got.map((i) => i.name).join(", ") : ""}.<br>Still at the pawn shop: ${missing.map((i) => i.name).join(", ")}.<br>${belly}<br>Keep going, it's never too late!</small>`;
    await this.hud.fade(text, () => {}, 4500);
    this.busy = false;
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

  // ------------------------------------------------------------------ missions

  /** Mission cards, most urgent first; the arrow points at the first one with a place. */
  private missions(): Mission[] {
    const s = this.s;
    const w = this.world;
    const list: Mission[] = [];
    const bed = this.owns("cabin") ? w.cabin.pos : w.bed.pos;
    const cozy = this.owns("bag") || this.owns("cabin");

    if (s.warmth < 30) {
      list.push({ icon: "🥶", title: "Freezing!", detail: s.fuel > 0 ? "Warm up by the campfire" : "Bring sticks to relight the campfire", kind: "warn", pos: w.fire.pos });
    }
    if (s.hunger < 30) list.push({ icon: "🍪", title: "Hungry", detail: "Buy food at the stand or rummage in a bin", kind: "warn", pos: w.food.pos });
    if (s.energy < 25) list.push({ icon: "🥱", title: "Exhausted", detail: "Get some sleep", kind: "warn", pos: bed });
    else if (s.hours >= 18 && s.fuel < 40 && !cozy) {
      list.push({ icon: "🪵", title: "Night is coming", detail: `Stock the campfire with sticks (${s.sticks}/${MAX_STICKS})`, kind: "warn", pos: s.sticks > 0 ? w.fire.pos : undefined });
    } else if (s.hours >= 21 || s.hours < 5) {
      list.push({ icon: "🌙", title: "Bedtime", detail: this.owns("cabin") ? "Sleep in your cabin" : "Sleep in your box by the fire", kind: "warn", pos: bed });
    }

    const dressed = this.owns("pants") && this.owns("coat");
    if (s.cans > 0) {
      const full = s.cans >= MAX_CANS;
      list.push({
        icon: "🥫",
        title: `Cans: ${s.cans}/${MAX_CANS}`,
        detail: full ? "Bag's full! Take them to the Recycle-o-matic" : "🪙 1 each at the Recycle-o-matic in town",
        kind: "job",
        pos: full || (!dressed && s.cans >= 6) ? w.recycler.pos : undefined,
      });
    }
    if (!dressed && !this.delivery) {
      const p = this.player.pos;
      const nearest = <T extends { pos: THREE.Vector3 }>(xs: T[]) =>
        xs.reduce<T | null>((b, x) => (!b || p.distanceTo(x.pos) < p.distanceTo(b.pos) ? x : b), null);
      const can = nearest(w.cans.filter((c) => c.obj.visible && p.distanceTo(c.pos) < 30));
      list.push({
        icon: "🪙",
        title: "Scrape together some coins",
        detail: "No job in your underpants! Sing at doors, beg on a bench, or collect cans",
        kind: "job",
        pos: can?.pos ?? nearest(w.benches)?.pos,
      });
    } else if (this.delivery) {
      const d = this.delivery;
      const tip = d.timeLeft > 0 ? ` · ⏱ ${Math.ceil(d.timeLeft)}s for a tip` : "";
      const dist = Math.round(surfaceDistance(this.player.pos, d.house.pos));
      list.push({ icon: "🎁", title: `Deliver to ${d.house.family}`, detail: `🪙 ${d.pay} · ${dist} m${tip}`, kind: "job", pos: d.house.pos });
    } else {
      list.push({ icon: "📦", title: "Find work", detail: "Pick up a delivery at the Gift Depot", kind: "job", pos: w.depot.pos });
    }

    const next = PAWN_ITEMS.find((it) => !this.owns(it.id) && (!it.needs || this.owns(it.needs)));
    if (next) {
      const ready = s.coins >= next.price;
      list.push({
        icon: "🎯",
        title: `Buy back: ${next.name}`,
        detail: ready ? "You can afford it! Visit the pawn shop" : `🪙 ${s.coins} / ${next.price}`,
        kind: "goal",
        progress: Math.min(1, s.coins / next.price),
        pos: ready ? w.shop.pos : undefined,
      });
    } else {
      list.push({ icon: "🏠", title: "Everything is back!", detail: "Ho ho ho! Enjoy the rest of December", kind: "goal" });
    }

    if (s.weight < 95) {
      list.push({ icon: "🎅", title: "Get round for Christmas", detail: `Belly ${Math.round(s.weight)}% · eat past full, sleep warm`, kind: "goal", progress: s.weight / 100, pos: s.weight < 50 && s.hunger > 60 ? w.food.pos : undefined });
    }

    // Jobs come before goals for the arrow unless the goal is affordable right now.
    const goal = list.find((m) => m.kind === "goal" && m.pos);
    if (goal && !this.delivery) {
      list.splice(list.indexOf(goal), 1);
      list.splice(list.findIndex((m) => m.kind === "job"), 0, goal);
    }
    return list;
  }

  private updateGuide(): void {
    const missions = this.missions();
    this.hud.setMissions(missions);
    const target = missions.find((m) => m.pos)?.pos;
    const p = this.player;
    this.arrow.visible = !!target && p.pos.distanceTo(target) > 4 && !this.busy;
    if (target && this.arrow.visible) {
      const dir = toTangent(target.clone().sub(p.pos), p.up);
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
    this.hud.setStat("belly", s.weight, 50);
    const hint = !this.touch.enabled && !document.pointerLockElement && !this.shopMenu.isOpen && !this.busy;
    document.getElementById("look-hint")!.classList.toggle("hidden", !hint);
    this.hud.setInfo(calendar(s.day), s.hours, s.coins, s.sticks, MAX_STICKS, s.fuel);
    document.getElementById("cans")!.textContent = `🥫 ${s.cans}/${MAX_CANS}`;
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
