import * as THREE from "three";
import { model } from "./assets";
import type { MissionCard } from "./hud";
import type { Kid, Kids } from "./kids";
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
  /** The children waiting for (and helping with) a snowman. */
  kids: Kid[];
  /** The snowman going up: grows over BUILD_TIME, then the kids celebrate and the family pays. */
  build?: { obj: THREE.Object3D; t: number };
  /** The bubble over their door while they're waiting for Santa to knock. */
  bubble?: THREE.Sprite;
}

const BUILD_TIME = 5;

/** What a favour can do to the game when it pays out or costs effort. */
export interface FavourHost {
  pay(coins: number, text: string, extra?: { hunger?: number; warmth?: number }): void;
  say(text: string): void;
  /** Santa works in place for a few seconds (no moving), with a line over his head. */
  perform(seconds: number, text: string, facing: THREE.Vector3): void;
  collider(pos: THREE.Vector3, radius: number, add: boolean): void;
}

export interface FavourAction {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
}

const ICONS: Record<Kind, string> = { mitten: "🧤", cat: "🐈", snowman: "⛄" };
const WHAT: Record<Kind, string> = { mitten: "a lost mitten", cat: "a cat up a tree", snowman: "a snowman" };

/** A floating emoji over a door: in the world, so you spot who's asking as you walk by. */
function emojiSprite(icon: string): THREE.Sprite {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "rgba(255,255,255,0.92)";
  g.beginPath();
  g.arc(64, 58, 50, 0, Math.PI * 2);
  g.moveTo(50, 100);
  g.lineTo(64, 124);
  g.lineTo(78, 100);
  g.fill();
  g.font = "64px sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(icon, 64, 62);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
  sprite.scale.setScalar(1.3);
  return sprite;
}

const ASKS: Record<Kind, (family: string) => string> = {
  mitten: (f) => `${f}: "I lost my mitten somewhere around the house! Could you look?"`,
  cat: (f) => `${f}: "Our cat is stuck up the big tree out back! Please help!"`,
  snowman: (f) => `${f}: "The kids are building a snowman out back. Will you help, Mr. Claus?"`,
};

/**
 * Small daily favours for the townsfolk: find a lost mitten, rescue a cat from a tree, help the
 * kids build a snowman. A change from parcels and cans, with a little pay and a treat.
 */
export class Favours {
  private list: Favour[] = [];
  private day = -1;
  private time = 0;

  constructor(
    private readonly world: World,
    private readonly planet: Planet,
    private readonly scene: THREE.Scene,
    private readonly host: FavourHost,
    private readonly kids: Kids,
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
      const f: Favour = { kind, house, stage: "ask", spot: new THREE.Vector3(), objects: [], kids: [], reward: kind === "cat" ? 10 : kind === "mitten" ? 8 : 9 };
      f.bubble = emojiSprite(ICONS[kind]);
      this.scene.add(f.bubble);
      this.list.push(f);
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
        if (f.kind === "snowman" && !f.build) out.push({ pos: f.spot, radius: 2.6, label: "Help the kids build a snowman", run: () => this.advance(f) });
      } else {
        out.push({ pos: h.door, radius: 1.8, label: f.kind === "mitten" ? `Return the mitten to ${h.family}` : `Bring the cat home to ${h.family}`, run: () => this.finish(f) });
      }
    }
    return out;
  }

  missions(): (MissionCard & { pos?: THREE.Vector3 })[] {
    const out: (MissionCard & { pos?: THREE.Vector3 })[] = [];
    for (const f of this.list.filter((f) => f.stage === "ask")) {
      out.push({
        icon: ICONS[f.kind],
        title: `${f.house.family} need a hand`,
        detail: `Knock on their door: ${WHAT[f.kind]} (🪙 ${f.reward})`,
        kind: "job",
        pos: f.house.door,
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

  /** Where the favours are, for the minimap. */
  dots(): { pos: THREE.Vector3; icon: string }[] {
    return this.list.map((f) => ({ pos: f.stage === "do" && f.kind !== "mitten" ? f.spot : f.house.door, icon: ICONS[f.kind] }));
  }

  private accept(f: Favour): void {
    this.dropBubble(f);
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
      // Three kids already out in the snow, waiting for help.
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.5;
        const kid = this.kids.spawn(near(dir, Math.cos(a) * 1.5, Math.sin(a) * 1.5).multiplyScalar(PLANET_RADIUS), f.spot);
        f.kids.push(kid);
      }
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
      // Build it right there with them: the snowman grows while everyone pitches in.
      const s = model("snowman");
      this.planet.place(s, f.spot.clone().normalize(), { facing: f.house.door });
      s.scale.setScalar(0.01);
      this.scene.add(s);
      f.build = { obj: s, t: 0 };
      this.host.perform(BUILD_TIME, "Big ball for the bottom… ho ho!", f.spot);
      for (const k of f.kids) this.kids.act(k, "cheer", BUILD_TIME, f.spot);
    }
  }

  /** Kids wave when Santa comes over; a snowman under construction grows, then pays out. */
  update(dt: number, santa: THREE.Vector3): void {
    this.time += dt;
    for (const f of this.list) {
      if (f.bubble) {
        const up = f.house.door.clone().normalize();
        f.bubble.position.copy(f.house.door).addScaledVector(up, 3.3 + Math.sin(this.time * 2.5 + f.reward) * 0.15);
      }
    }
    for (const f of this.list) {
      if (f.kind !== "snowman" || f.stage !== "do") continue;
      if (!f.build) {
        if (santa.distanceTo(f.spot) < 9) for (const k of f.kids) if (k.mood === "idle") this.kids.act(k, "wave", 1.5 + Math.random(), santa);
        continue;
      }
      const b = f.build;
      b.t += dt / BUILD_TIME;
      // Three lumps, like three balls stacking up.
      const k = Math.min(3, b.t * 3);
      const lump = Math.floor(k);
      const grow = 1 - Math.pow(1 - Math.min(1, (k - lump) * 1.6), 3);
      b.obj.scale.setScalar(Math.max(0.01, Math.min(1, (lump + grow) / 3)));
      if (b.t < 1) continue;
      b.obj.scale.setScalar(1);
      this.host.collider(b.obj.position, 0.45, true);
      this.list = this.list.filter((x) => x !== f);
      for (const k of f.kids) {
        this.kids.act(k, "cheer", 3, f.spot);
        setTimeout(() => this.kids.leave(k, f.house.door), 3000 + Math.random() * 1500);
      }
      this.host.pay(f.reward, `"Best snowman EVER!" ${f.house.family} pay 🪙 ${f.reward} and hand you a hot cocoa ☕`, { warmth: 25 });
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

  private dropBubble(f: Favour): void {
    if (!f.bubble) return;
    this.scene.remove(f.bubble);
    f.bubble.material.map?.dispose();
    f.bubble.material.dispose();
    f.bubble = undefined;
  }

  private clear(f: Favour): void {
    this.dropBubble(f);
    if (f.kind === "cat" && f.objects[0] && f.stage !== "ask") this.host.collider(f.objects[0].position, 0.75, false);
    for (const o of f.objects) this.scene.remove(o);
    f.objects = [];
    for (const k of f.kids) this.kids.remove(k);
    f.kids = [];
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
