import * as THREE from "three";
import { model } from "./assets";
import type { MissionCard } from "./hud";
import { PLANET_RADIUS, Planet } from "./planet";
import type { House, World } from "./world";
import { near } from "./world";

type Kind = "mitten" | "cat" | "snowman";

interface Favour {
  kind: Kind;
  house: House;
  /** ask: knock on their door; do: find / fetch / build; back: return to the door. */
  stage: "ask" | "do" | "back";
  /** Where the job happens (mitten, cat tree, snowman spot). */
  spot: THREE.Vector3;
  objects: THREE.Object3D[];
  reward: number;
}

/** What a favour can do to the game when it pays out or costs effort. */
export interface FavourHost {
  pay(coins: number, text: string, extra?: { hunger?: number; warmth?: number }): void;
  say(text: string): void;
  /** A short timed activity behind a fade; `during` runs while the screen is dark. */
  busyFade(text: string, during: () => void): void;
  collider(pos: THREE.Vector3, radius: number, add: boolean): void;
}

export interface FavourAction {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
}

const ICONS: Record<Kind, string> = { mitten: "🧤", cat: "🐈", snowman: "⛄" };

const ASKS: Record<Kind, (family: string) => string> = {
  mitten: (f) => `${f}: "I lost my mitten somewhere around the house! Could you look?"`,
  cat: (f) => `${f}: "Our cat is stuck up the big tree out back! Please help!"`,
  snowman: (f) => `${f}: "Will you help the kids build a snowman, Mr. Claus?"`,
};

/**
 * Small daily favours for the townsfolk: find a lost mitten, rescue a cat from a tree, help the
 * kids build a snowman. A change from parcels and cans, with a little pay and a treat.
 */
export class Favours {
  private list: Favour[] = [];
  private day = -1;

  constructor(
    private readonly world: World,
    private readonly planet: Planet,
    private readonly scene: THREE.Scene,
    private readonly host: FavourHost,
  ) {}

  /** Post the day's favours (once per day; unfinished ones from yesterday are cleared). */
  refresh(day: number, quiet: boolean): void {
    if (day === this.day) return;
    this.day = day;
    for (const f of this.list) this.clear(f);
    this.list = [];
    if (quiet || day < 2) return;
    const count = day >= 8 ? 2 : 1;
    const kinds: Kind[] = ["mitten", "cat", "snowman"];
    const houses = [...this.world.houses].sort(() => Math.random() - 0.5);
    for (let i = 0; i < count; i++) {
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const house = houses[i];
      this.list.push({ kind, house, stage: "ask", spot: new THREE.Vector3(), objects: [], reward: kind === "cat" ? 10 : kind === "mitten" ? 8 : 7 });
    }
  }

  /** Houses with a favour waiting at the door (their door is for that, not for carols). */
  asking(house: House): boolean {
    return this.list.some((f) => f.house === house && f.stage === "ask");
  }

  actions(): FavourAction[] {
    const out: FavourAction[] = [];
    for (const f of this.list) {
      const h = f.house;
      if (f.stage === "ask") {
        out.push({ pos: h.door, radius: 1.8, label: `${ICONS[f.kind]} Knock: ${h.family} need a hand`, run: () => this.accept(f) });
      } else if (f.stage === "do") {
        if (f.kind === "mitten") out.push({ pos: f.spot, radius: 1.4, label: "Pick up the lost mitten", run: () => this.advance(f) });
        if (f.kind === "cat") out.push({ pos: f.spot, radius: 2.2, label: "Coax the cat down: \"Here, kitty kitty…\"", run: () => this.advance(f) });
        if (f.kind === "snowman") out.push({ pos: f.spot, radius: 2.0, label: "Help the kids build a snowman", run: () => this.advance(f) });
      } else {
        out.push({ pos: h.door, radius: 1.8, label: f.kind === "mitten" ? `Return the mitten to ${h.family}` : `Bring the cat home to ${h.family}`, run: () => this.finish(f) });
      }
    }
    return out;
  }

  missions(): (MissionCard & { pos?: THREE.Vector3 })[] {
    const out: (MissionCard & { pos?: THREE.Vector3 })[] = [];
    const asking = this.list.filter((f) => f.stage === "ask");
    if (asking.length) {
      out.push({
        icon: "🙋",
        title: asking.length > 1 ? `${asking.length} favours to do` : "Someone needs a hand",
        detail: asking.map((f) => `${ICONS[f.kind]} ${f.house.family}`).join(" · "),
        kind: "job",
        pos: asking[0].house.door,
      });
    }
    for (const f of this.list) {
      if (f.stage === "do") {
        const detail = { mitten: "Search around their house: it's red!", cat: "The big tree out back", snowman: "The kids are waiting near the house" }[f.kind];
        out.push({ icon: ICONS[f.kind], title: `Favour for ${f.house.family}`, detail, kind: "job", pos: f.kind === "mitten" ? undefined : f.spot });
      } else if (f.stage === "back") {
        out.push({ icon: ICONS[f.kind], title: `Back to ${f.house.family}`, detail: f.kind === "mitten" ? "Return the mitten" : "The cat wants to go home", kind: "job", pos: f.house.door });
      }
    }
    return out;
  }

  private accept(f: Favour): void {
    this.host.say(ASKS[f.kind](f.house.family));
    const dir = this.freeSpot(f.house, f.kind === "mitten" ? [7, 15] : f.kind === "cat" ? [6, 11] : [5, 8], f.kind === "cat" ? 1.8 : 1.2);
    f.spot.copy(dir).multiplyScalar(PLANET_RADIUS);
    if (f.kind === "mitten") {
      const m = model("mitten");
      this.planet.place(m, dir, { yaw: Math.random() * 6, sink: 0.02 });
      m.scale.setScalar(1.3);
      this.add(f, m);
      f.spot.copy(m.position);
    } else if (f.kind === "cat") {
      const tree = model("tree");
      this.planet.place(tree, dir, { yaw: Math.random() * 6, sink: 0.12 });
      tree.scale.setScalar(1.35);
      const kitty = model("cat");
      kitty.name = "StuckCat";
      kitty.position.set(0.42, 1.42, 0.25);
      kitty.rotation.y = 0.9;
      tree.add(kitty);
      this.add(f, tree);
      f.spot.copy(tree.position);
      this.host.collider(tree.position, 0.75, true);
    } else {
      f.spot.copy(dir).multiplyScalar(this.planet.radiusAt(dir));
    }
    f.stage = "do";
  }

  private advance(f: Favour): void {
    if (f.kind === "mitten") {
      for (const o of f.objects) o.visible = false;
      f.stage = "back";
      this.host.say("Found it! A little damp, but it's a mitten.");
    } else if (f.kind === "cat") {
      const kitty = f.objects[0].getObjectByName("StuckCat");
      if (kitty) kitty.visible = false;
      f.stage = "back";
      this.host.say("The cat leaps down into your arms. Purrr…");
    } else {
      this.host.busyFade("Rolling snowballs with the kids…", () => {
        const s = model("snowman");
        const dir = f.spot.clone().normalize();
        this.planet.place(s, dir, { facing: f.house.door });
        this.scene.add(s);
        this.host.collider(s.position, 0.45, true);
      });
      this.list = this.list.filter((x) => x !== f);
      this.host.pay(f.reward, `The kids cheer! ${f.house.family} pay 🪙 ${f.reward} and hand you a hot cocoa ☕`, { warmth: 25 });
    }
  }

  private finish(f: Favour): void {
    this.list = this.list.filter((x) => x !== f);
    this.clear(f);
    const treat = f.kind === "mitten" ? { hunger: 20 } : { warmth: 15 };
    this.host.pay(f.reward, f.kind === "mitten" ? `"My mitten! Thank you!" +🪙 ${f.reward} and a cookie 🍪` : `"Whiskers! You saved her!" +🪙 ${f.reward}`, treat);
  }

  private add(f: Favour, obj: THREE.Object3D): void {
    this.scene.add(obj);
    f.objects.push(obj);
  }

  private clear(f: Favour): void {
    if (f.kind === "cat" && f.objects[0] && f.stage !== "ask") this.host.collider(f.objects[0].position, 0.75, false);
    for (const o of f.objects) this.scene.remove(o);
    f.objects = [];
  }

  /** A spot `range` units from a house, clear of anything solid. */
  private freeSpot(house: House, [min, max]: [number, number], clearance: number): THREE.Vector3 {
    const center = house.obj.position.clone().normalize();
    for (let tries = 0; tries < 80; tries++) {
      const a = Math.random() * Math.PI * 2;
      const r = min + Math.random() * (max - min);
      const d = near(center, Math.cos(a) * r, Math.sin(a) * r);
      const p = d.clone().multiplyScalar(PLANET_RADIUS);
      if (this.world.colliders.every((c) => c.pos.distanceTo(p) > c.radius + clearance)) return d;
    }
    return near(center, 0, -max);
  }
}
