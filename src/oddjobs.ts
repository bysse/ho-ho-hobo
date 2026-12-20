import * as THREE from "three";
import { type ModelName, model } from "./assets";
import type { Find } from "./game";
import type { MissionCard } from "./hud";
import { PLANET_RADIUS, Planet } from "./planet";
import type { Player } from "./player";
import { WrapGame } from "./wrap";
import type { Village, World } from "./world";
import { near } from "./world";

/** Odd jobs reset each morning: one shift per job per day, and a few fish. */
export interface Shifts {
  day: number;
  done: Village["job"][];
  fish: number;
}

export interface JobHost {
  readonly player: Player;
  readonly day: number;
  /** Today's shifts (the game saves it). */
  readonly shifts: Shifts;
  /** Trousers (real or sack): the park keeper's one rule. */
  readonly hasTrousers: boolean;
  gain(g: { coins?: number; hunger?: number; cans?: number }): void;
  toast(text: string, kind?: "info" | "good" | "bad"): void;
  /** A line over Santa's head. */
  say(text: string, seconds?: number): void;
  /** Show a catch the way bin finds are shown: take it or leave it. */
  offer(find: Find): void;
  releaseMouse(): void;
  sound(name: "pickup" | "coin" | "whoosh" | "clank" | "click" | "bad"): void;
}

interface Action {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
}

const ICON: Record<Village["job"], string> = { posters: "📌", fishing: "🎣", wrapping: "🎁", litter: "🧹" };
const POSTER_TIME = 70;
const LITTER_TIME = 70;
const LITTER_COUNT = 10;
const FISH_PER_DAY = 6;

interface PosterRun {
  kind: "posters";
  village: Village;
  left: number;
  /** One per lamppost; null while empty. */
  up: (THREE.Object3D | null)[];
  nextGust: number;
  flying: { obj: THREE.Object3D; t: number; drift: THREE.Vector3 }[];
}

interface LitterRun {
  kind: "litter";
  village: Village;
  left: number;
  pieces: THREE.Object3D[];
  picked: number;
}

interface Fishing {
  kind: "fishing";
  rod: THREE.Object3D;
  bobber: THREE.Object3D;
  /** wait: nothing yet; bite: press now!; landed: deciding what to do with the catch. */
  state: "wait" | "bite" | "landed";
  until: number;
  t: number;
  /** The bobber's resting height on its line. */
  baseY: number;
}

/**
 * The villages' odd jobs: stapling LOST CAT posters while the wind steals them, picking up
 * litter for the park keeper, ice fishing, and a shift at the gift-wrapping shed.
 */
export class OddJobs {
  private run: PosterRun | LitterRun | Fishing | null = null;
  readonly wrap = new WrapGame();
  private time = 0;
  private readonly greeted = new Set<string>();

  constructor(
    private readonly world: World,
    private readonly planet: Planet,
    private readonly scene: THREE.Scene,
    private readonly host: JobHost,
  ) {}

  /** Sitting on the fishing stool. */
  get seated(): boolean {
    return this.run?.kind === "fishing";
  }

  private doneToday(job: Village["job"]): boolean {
    const s = this.host.shifts;
    if (s.day !== this.host.day) {
      s.day = this.host.day;
      s.done = [];
      s.fish = 0;
    }
    return job === "fishing" ? s.fish >= FISH_PER_DAY : s.done.includes(job);
  }

  actions(): Action[] {
    const out: Action[] = [];
    const run = this.run;
    if (run?.kind === "posters") {
      run.village.sign.obj.visible = true;
      this.world.jobs.posts.forEach((p, i) => {
        if (!run.up[i]) out.push({ pos: p.pos, radius: 1.5, label: "📌 Staple a LOST CAT poster", run: () => this.staple(run, i) });
      });
      return out;
    }
    if (run) return out;
    for (const v of this.world.villages) {
      const done = this.doneToday(v.job);
      const label = {
        posters: done ? "📌 No more posters today" : "📌 \"LOST CAT\" posters: staple them up around the village",
        fishing: done ? "🎣 The fish have gone quiet for today" : "🎣 Sit down and go ice fishing",
        wrapping: done ? "🎁 Shift's over. Come back tomorrow!" : "🎁 Work a shift at the wrapping shed",
        litter: done ? "🧹 The square's spotless. Tomorrow!" : this.host.hasTrousers ? "🧹 Pick up litter for the park keeper" : "🧹 Park keeper: \"No trousers, no job.\"",
      }[v.job];
      const can = !done && (v.job !== "litter" || this.host.hasTrousers);
      out.push({ pos: v.sign.pos, radius: v.job === "fishing" ? 1.6 : 2.0, label, run: can ? () => this.start(v) : undefined });
    }
    return out;
  }

  /** The prompt while fishing (Santa stays on the stool until he moves). */
  seatedAction(): Action | null {
    const run = this.run;
    if (run?.kind !== "fishing" || run.state === "landed") return null;
    const label = run.state === "bite" ? "❗ Bite! Reel it in!" : `🎣 Waiting for a bite… (${this.host.shifts.fish}/${FISH_PER_DAY} today)`;
    return { pos: this.host.player.pos, radius: 1, label, run: () => this.reel(run) };
  }

  missions(): (MissionCard & { pos?: THREE.Vector3 })[] {
    const run = this.run;
    if (!run) return [];
    const clock = (t: number) => `0:${String(Math.max(0, Math.ceil(t))).padStart(2, "0")}`;
    if (run.kind === "posters") {
      const up = run.up.filter(Boolean).length;
      const empty = this.world.jobs.posts.filter((_, i) => !run.up[i]).map((p) => p.pos);
      return [{ icon: "📌", title: `Posters up: ${up}/${run.up.length}`, detail: `Keep them up! The wind is gusty · ${clock(run.left)}`, kind: "job", progress: run.left / POSTER_TIME, pos: this.nearest(empty) }];
    }
    if (run.kind === "litter") {
      const left = run.pieces.filter((p) => p.visible).map((p) => p.position);
      return [{ icon: "🧹", title: `Litter: ${run.picked}/${LITTER_COUNT}`, detail: `Walk over it to pick it up · ${clock(run.left)}`, kind: "job", progress: run.left / LITTER_TIME, pos: this.nearest(left) }];
    }
    return [];
  }

  /** Litter still lying about and lampposts still bare, for the minimap. */
  dots(): { pos: THREE.Vector3; color: string }[] {
    const run = this.run;
    if (run?.kind === "litter") return run.pieces.filter((p) => p.visible).map((p) => ({ pos: p.position, color: "#e8a400" }));
    if (run?.kind === "posters") return this.world.jobs.posts.filter((_, i) => !run.up[i]).map((p) => ({ pos: p.pos, color: "#e8a400" }));
    return [];
  }

  update(dt: number): void {
    this.time += dt;
    this.greet();
    const run = this.run;
    if (!run) return;
    if (run.kind === "posters") this.updatePosters(run, dt);
    else if (run.kind === "litter") this.updateLitter(run, dt);
    else this.updateFishing(run, dt);
  }

  /** Moving off the stool. */
  standUp(): void {
    const run = this.run;
    if (run?.kind !== "fishing") return;
    run.rod.removeFromParent();
    this.run = null;
    this.host.player.pose = "none";
  }

  // ------------------------------------------------------------------ starting

  private start(v: Village): void {
    if (v.job === "wrapping") {
      this.host.releaseMouse();
      this.host.shifts.done.push("wrapping");
      this.wrap.open((right, total) => {
        const pay = right + (right === total ? 3 : 0);
        if (pay) this.host.gain({ coins: pay });
        this.host.toast(right === total ? `Perfect shift! 🪙 ${pay} (bonus included)` : `Shift done: ${right}/${total} wrapped right. 🪙 ${pay}`, pay ? "good" : "bad");
        if (pay) this.host.sound("coin");
      });
      return;
    }
    if (v.job === "fishing") return this.startFishing();
    this.host.shifts.done.push(v.job);
    if (v.job === "posters") {
      this.run = { kind: "posters", village: v, left: POSTER_TIME, up: this.world.jobs.posts.map(() => null), nextGust: this.time + 10, flying: [] };
      this.host.say("\"LOST: Mr. Whiskers. Grumpy. Bites.\"", 2.6);
      this.host.toast("Staple a poster on every lamppost, and keep them up until time runs out.");
    } else {
      const pieces: THREE.Object3D[] = [];
      const kinds: ModelName[] = ["litter_paper", "litter_peel", "litter_wrapper", "can"];
      for (let i = 0; i < LITTER_COUNT; i++) {
        const obj = model(kinds[i % kinds.length]);
        this.planet.place(obj, this.freeAround(v.center, 3, 12), { yaw: Math.random() * 6, sink: 0.01 });
        this.scene.add(obj);
        pieces.push(obj);
      }
      this.run = { kind: "litter", village: v, left: LITTER_TIME, pieces, picked: 0 };
      this.host.say("Ugh. Who eats a banana in the snow?", 2.4);
      this.host.toast(`Clear the square of litter: 🪙 1 a piece, 🪙 3 extra for all ${LITTER_COUNT}.`);
    }
  }

  // ------------------------------------------------------------------ posters

  private staple(run: PosterRun, i: number): void {
    const p = this.world.jobs.posts[i];
    const obj = model("poster");
    obj.position.copy(p.mount);
    const up = p.mount.clone().normalize();
    const m = new THREE.Matrix4().lookAt(p.facing, p.mount, up);
    obj.quaternion.setFromRotationMatrix(m);
    this.scene.add(obj);
    run.up[i] = obj;
    this.host.sound("click");
    this.host.say(["*ka-chunk*", "Stay!", "There. Lovely.", "*staple staple*"][Math.floor(Math.random() * 4)], 1.2);
  }

  private updatePosters(run: PosterRun, dt: number): void {
    run.left -= dt;
    // Gusts tear a poster off now and then.
    const up = run.up.map((o, i) => (o ? i : -1)).filter((i) => i >= 0);
    if (this.time > run.nextGust && up.length >= 2) {
      const i = up[Math.floor(Math.random() * up.length)];
      const obj = run.up[i]!;
      run.up[i] = null;
      const dirUp = obj.position.clone().normalize();
      const drift = new THREE.Vector3().randomDirection().addScaledVector(dirUp, -new THREE.Vector3().randomDirection().dot(dirUp)).normalize();
      run.flying.push({ obj, t: 0, drift });
      run.nextGust = this.time + 6 + Math.random() * 5;
      this.host.sound("whoosh");
      this.host.toast("Whoosh! The wind snatched a poster!", "bad");
    }
    for (const f of run.flying) {
      f.t += dt;
      const up2 = f.obj.position.clone().normalize();
      f.obj.position.addScaledVector(up2, dt * 1.6).addScaledVector(f.drift, dt * 3);
      f.obj.rotateX(dt * 5);
      f.obj.rotateZ(dt * 3);
      f.obj.scale.setScalar(Math.max(0.01, 1 - f.t / 2.5));
    }
    for (const f of run.flying.filter((x) => x.t > 2.5)) this.scene.remove(f.obj);
    run.flying = run.flying.filter((x) => x.t <= 2.5);
    if (run.left > 0) return;
    const count = run.up.filter(Boolean).length;
    const all = count === run.up.length;
    const pay = count * 2 + (all ? 3 : 0);
    for (const o of run.up) if (o) this.scene.remove(o);
    for (const f of run.flying) this.scene.remove(f.obj);
    this.run = null;
    if (pay) this.host.gain({ coins: pay });
    this.host.sound(pay ? "coin" : "bad");
    this.host.toast(all ? `Every poster still up! The cat's owner pays 🪙 ${pay}` : `${count} poster${count === 1 ? "" : "s"} still up. 🪙 ${pay}`, pay ? "good" : "bad");
  }

  // ------------------------------------------------------------------ litter

  private updateLitter(run: LitterRun, dt: number): void {
    run.left -= dt;
    const santa = this.host.player.pos;
    for (const p of run.pieces) {
      if (!p.visible || p.position.distanceTo(santa) > 1.3) continue;
      p.visible = false;
      run.picked++;
      this.host.sound("pickup");
    }
    if (run.picked < LITTER_COUNT && run.left > 0) return;
    for (const p of run.pieces) this.scene.remove(p);
    this.run = null;
    const all = run.picked === LITTER_COUNT;
    const pay = run.picked + (all ? 3 : 0);
    if (pay) this.host.gain({ coins: pay });
    this.host.sound(pay ? "coin" : "bad");
    this.host.toast(all ? `Spotless! The park keeper pays 🪙 ${pay}` : `Time's up: ${run.picked} picked up. 🪙 ${pay}`, pay ? "good" : "bad");
  }

  // ------------------------------------------------------------------ fishing

  private startFishing(): void {
    const { seat, hole } = this.world.jobs.pond;
    const p = this.host.player;
    p.placeAt(seat, hole.clone().sub(seat));
    p.pose = "fish";
    const rod = model("fishing_rod");
    rod.position.set(0.12, 0.58, 0.22);
    p.root.add(rod);
    const bobber = rod.getObjectByName("Bobber")!;
    this.run = { kind: "fishing", rod, bobber, state: "wait", until: this.time + this.waitTime(), t: 0, baseY: bobber.position.y };
    this.host.say("Here, fishy fishy…", 1.8);
  }

  private waitTime(): number {
    return 3 + Math.random() * 5;
  }

  private updateFishing(run: Fishing, dt: number): void {
    run.t += dt;
    this.host.player.pose = run.state === "landed" ? this.host.player.pose : "fish";
    const b = run.bobber;
    if (run.state === "wait") {
      b.position.y = run.baseY + Math.sin(run.t * 2) * 0.01;
      if (this.time > run.until) {
        run.state = "bite";
        run.until = this.time + 1.0;
        this.host.sound("click");
      }
    } else if (run.state === "bite") {
      b.position.y = run.baseY - 0.05 - Math.abs(Math.sin(run.t * 18)) * 0.05;
      if (this.time > run.until) {
        run.state = "wait";
        run.until = this.time + this.waitTime();
        this.host.say("…it got away.", 1.4);
      }
    }
  }

  private reel(run: Fishing): void {
    if (run.state === "wait") {
      this.host.say(["Too soon! Something laughs under the ice.", "Nothing. Patience, Claus.", "Just a bit of slush."][Math.floor(Math.random() * 3)], 1.6);
      run.until = this.time + this.waitTime();
      return;
    }
    if (run.state !== "bite") return;
    run.state = "landed";
    this.host.shifts.fish++;
    this.host.sound("pickup");
    const find = this.catchOf();
    const after = () => {
      if (this.run !== run) return;
      if (this.host.shifts.fish >= FISH_PER_DAY) {
        this.standUp();
        this.host.toast("The fish have wised up for today. 🎣", "info");
        return;
      }
      run.state = "wait";
      run.until = this.time + this.waitTime();
      this.host.player.pose = "fish";
    };
    find.after = after;
    this.host.offer(find);
  }

  private catchOf(): Find {
    const r = Math.random();
    const h = this.host;
    if (r < 0.55) {
      const fish = [
        { icon: "🐟", text: "A fat herring! Still wriggling." },
        { icon: "🐠", text: "A stripy little fish. Fancy!" },
        { icon: "🐡", text: "A puffer fish?! In a frozen pond?" },
      ][Math.floor(Math.random() * 3)];
      return {
        icon: fish.icon, text: fish.text, take: "Eat it raw", leave: "Sell it (🪙 2)",
        onTake: () => h.gain({ hunger: 25 }), onLeave: () => { h.gain({ coins: 2 }); h.sound("coin"); },
        tookLine: ["Crunchy. Scaly. Dinner.", "Sushi! …that's what this is, right?", "I'm not proud."][Math.floor(Math.random() * 3)],
        leftLine: "Off to the fishmonger with you.",
      };
    }
    if (r < 0.72) return { icon: "👢", text: "An old boot. Squelchy.", take: "Check inside", leave: "Toss it back", onTake: () => h.gain({ coins: 1 }), tookLine: "A coin in the toe! Ho ho!", leftLine: "Splash." };
    if (r < 0.87) return { icon: "🥫", text: "A rusty can, full of pond.", take: "Keep it", leave: "Toss it back", onTake: () => h.gain({ cans: 1 }), tookLine: "One more for the recycler.", leftLine: "Splash." };
    if (r < 0.95) return { icon: "🦐", text: "The tiniest fish you've ever seen.", take: "Throw it back", leave: "Eat it anyway", onTake: () => {}, onLeave: () => h.gain({ hunger: 5 }), tookLine: "Grow big, little buddy!", leftLine: "…that was a shrimp. A sad shrimp." };
    return { icon: "👛", text: "A soggy purse! Someone lost it skating.", take: "Keep the coins", leave: "Leave it", onTake: () => h.gain({ coins: 5 }), tookLine: "Finders keepers! Ho ho!", leftLine: "Honest Santa. Broke, but honest." };
  }

  // ------------------------------------------------------------------ helpers

  /** A first-visit hint when Santa walks into a village. */
  private greet(): void {
    for (const v of this.world.villages) {
      if (this.greeted.has(v.name)) continue;
      const d = this.host.player.pos.distanceTo(v.center.clone().multiplyScalar(PLANET_RADIUS));
      if (d > 11) continue;
      this.greeted.add(v.name);
      const what = { posters: "someone's lost their cat and needs posters up", fishing: "the pond's frozen solid: good fishing", wrapping: "the wrapping shed is hiring", litter: "the park keeper needs a litter picker" }[v.job];
      this.host.toast(`${ICON[v.job]} ${v.name}: ${what}.`);
    }
  }

  private nearest(points: THREE.Vector3[]): THREE.Vector3 | undefined {
    const santa = this.host.player.pos;
    let best: THREE.Vector3 | undefined;
    for (const p of points) if (!best || p.distanceTo(santa) < best.distanceTo(santa)) best = p;
    return best;
  }

  private freeAround(center: THREE.Vector3, min: number, max: number): THREE.Vector3 {
    for (let tries = 0; tries < 60; tries++) {
      const a = Math.random() * Math.PI * 2;
      const r = min + Math.random() * (max - min);
      const d = near(center, Math.cos(a) * r, Math.sin(a) * r);
      const p = d.clone().multiplyScalar(PLANET_RADIUS);
      if (this.world.colliders.every((c) => c.pos.distanceTo(p) > c.radius + 0.6)) return d;
    }
    return near(center, min, 0);
  }
}

export { ICON as JOB_ICONS };
