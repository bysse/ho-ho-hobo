import * as THREE from "three";
import { model, tint } from "./assets";
import { PLANET_RADIUS, Planet } from "./planet";

const COATS = ["#4f8fd6", "#6fae5a", "#9a6fd0", "#e0884a", "#3fa3a0", "#d0607a"];
const HATS = ["#d8434e", "#2f7d5b", "#f2c14e", "#4a5fc0"];
const SCARVES = ["#f2d36b", "#f4f1ea", "#e86a8a", "#8fd1c4"];

/** One elf strolling a loop of waypoints. */
export interface Walker {
  obj: THREE.Group;
  /** Current position as a unit direction from the planet centre. */
  dir: THREE.Vector3;
  route: THREE.Vector3[];
  next: number;
  speed: number;
  /** Stands still until this time (seconds), looking at `lookAt`. */
  pauseUntil: number;
  lookAt: THREE.Vector3 | null;
  /** Holding out a coin while paused. */
  giving: boolean;
  /** Last time Santa asked this elf for a coin, so they aren't pestered on every pass. */
  askedAt: number;
  /** No comments on Santa's outfit from this elf until this time (game seconds). */
  remarkAt: number;
  /** Goes out after dark too. */
  nightOwl: boolean;
  phase: number;
  legL: THREE.Object3D;
  legR: THREE.Object3D;
  armL: THREE.Object3D;
  armR: THREE.Object3D;
  head: THREE.Object3D;
}

/** Elves out walking through town and the villages: the folk Santa begs from. */
export class Townsfolk {
  readonly walkers: Walker[] = [];
  /** Called on each footfall of a visible walker, with its position. */
  onStep?: (pos: THREE.Vector3) => void;
  private time = 0;
  private readonly target = new THREE.Vector3();
  private readonly axis = new THREE.Vector3();

  constructor(
    private readonly planet: Planet,
    scene: THREE.Scene,
    routes: { points: THREE.Vector3[]; count: number }[],
    rand: () => number,
  ) {
    let n = 0;
    for (const { points, count } of routes) {
      for (let i = 0; i < count; i++, n++) {
        // Half go round the other way, so people pass each other.
        const route = i % 2 ? [...points].reverse() : points;
        const start = Math.floor((i / count) * route.length);
        const obj = model("townsfolk");
        tint(obj, "FolkCoat", COATS[n % COATS.length]);
        tint(obj, "FolkHat", HATS[(n * 3) % HATS.length]);
        tint(obj, "FolkScarf", SCARVES[(n * 5) % SCARVES.length]);
        obj.scale.setScalar(0.95 + rand() * 0.2);
        scene.add(obj);
        const part = (name: string) => obj.getObjectByName(name)!;
        this.walkers.push({
          obj,
          dir: route[start].clone(),
          route,
          next: (start + 1) % route.length,
          speed: 1.2 + rand() * 0.5,
          pauseUntil: 0,
          lookAt: null,
          giving: false,
          askedAt: -999,
          remarkAt: 0,
          nightOwl: n === 0,
          phase: rand() * 6,
          legL: part("LegL"),
          legR: part("LegR"),
          armL: part("ArmL"),
          armR: part("ArmR"),
          head: part("Head"),
        });
      }
    }
  }

  get now(): number {
    return this.time;
  }

  /** Elves out and about near `pos`. */
  near(pos: THREE.Vector3, radius: number): Walker[] {
    return this.walkers.filter((w) => w.obj.visible && w.obj.position.distanceTo(pos) < radius);
  }

  /** Stop for a moment to face `point`; `giving` holds out a coin. */
  pause(w: Walker, seconds: number, point: THREE.Vector3, giving: boolean): void {
    w.pauseUntil = this.time + seconds;
    w.lookAt = point.clone();
    w.giving = giving;
  }

  update(dt: number, night: number): void {
    this.time += dt;
    const home = night > 0.55;
    for (const w of this.walkers) {
      w.obj.visible = !home || w.nightOwl;
      if (!w.obj.visible) continue;
      const paused = this.time < w.pauseUntil;
      if (!paused) {
        w.lookAt = null;
        w.giving = false;
        const goal = w.route[w.next];
        const angle = w.dir.angleTo(goal);
        const step = (w.speed * dt) / PLANET_RADIUS;
        if (angle <= step) {
          w.dir.copy(goal);
          w.next = (w.next + 1) % w.route.length;
        } else {
          this.axis.crossVectors(w.dir, goal).normalize();
          w.dir.applyAxisAngle(this.axis, step).normalize();
        }
        const before = Math.sin(w.phase);
        w.phase += dt * w.speed * 5;
        if (Math.sign(before) !== Math.sign(Math.sin(w.phase))) this.onStep?.(w.obj.position);
      }
      this.target.copy(w.lookAt ?? w.route[w.next].clone().multiplyScalar(PLANET_RADIUS));
      this.planet.place(w.obj, w.dir, { facing: this.target, sink: 0.02 });

      const swing = paused ? 0 : Math.sin(w.phase) * 0.6;
      w.legL.rotation.x = swing;
      w.legR.rotation.x = -swing;
      w.armL.rotation.x = -swing * 0.7;
      w.armR.rotation.x = w.giving ? -1.4 : swing * 0.7;
      w.obj.position.addScaledVector(w.dir, paused ? 0 : Math.abs(Math.cos(w.phase)) * 0.05);
      w.head.rotation.z = Math.sin(this.time * 1.7 + w.phase) * 0.08;
    }
  }
}
