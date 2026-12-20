import * as THREE from "three";
import { model, tint } from "./assets";
import { PLANET_RADIUS, Planet } from "./planet";

const COATS = ["#ff7a59", "#ffc23d", "#59c3ff", "#b07cff", "#5fd08a", "#ff8fc1"];
const HATS = ["#d8434e", "#3f6fb5", "#2f7d5b", "#f2c14e", "#e86a8a"];
const SCARVES = ["#f4f1ea", "#8fd1c4", "#f2d36b", "#d8434e"];

/** idle: stand and fidget; walk: head for `goal`; cheer: hop with arms up; wave: wave at `lookAt`. */
type Mood = "idle" | "walk" | "cheer" | "wave";

export interface Kid {
  obj: THREE.Group;
  dir: THREE.Vector3;
  goal: THREE.Vector3 | null;
  lookAt: THREE.Vector3 | null;
  mood: Mood;
  /** Mood lasts until this time, then back to idle. */
  moodUntil: number;
  speed: number;
  phase: number;
  /** Called once when a walk reaches its goal. */
  onArrive?: () => void;
  /** Vanish on arrival (walking home). */
  leaving: boolean;
  limbs: { legL: THREE.Object3D; legR: THREE.Object3D; armL: THREE.Object3D; armR: THREE.Object3D; head: THREE.Object3D };
}

/**
 * Children: small, brightly bundled-up elves who come out for the real Santa. They walk up,
 * hop, cheer and wave, then go home.
 */
export class Kids {
  readonly list: Kid[] = [];
  private time = 0;
  private n = 0;
  private readonly axis = new THREE.Vector3();

  constructor(
    private readonly planet: Planet,
    private readonly scene: THREE.Scene,
  ) {}

  /** A child at `pos` (any point above the spot), facing `lookAt`. */
  spawn(pos: THREE.Vector3, lookAt?: THREE.Vector3): Kid {
    const obj = model("townsfolk");
    const n = this.n++;
    tint(obj, "FolkCoat", COATS[n % COATS.length]);
    tint(obj, "FolkHat", HATS[(n * 3) % HATS.length]);
    tint(obj, "FolkScarf", SCARVES[(n * 5) % SCARVES.length]);
    obj.scale.setScalar(0.58 + Math.random() * 0.1);
    const head = obj.getObjectByName("Head")!;
    head.scale.setScalar(1.25); // kids: big heads
    this.scene.add(obj);
    const kid: Kid = {
      obj,
      dir: pos.clone().normalize(),
      goal: null,
      lookAt: lookAt?.clone() ?? null,
      mood: "idle",
      moodUntil: 0,
      speed: 1.9 + Math.random() * 0.6,
      phase: Math.random() * 6,
      leaving: false,
      limbs: { legL: obj.getObjectByName("LegL")!, legR: obj.getObjectByName("LegR")!, armL: obj.getObjectByName("ArmL")!, armR: obj.getObjectByName("ArmR")!, head },
    };
    this.list.push(kid);
    this.place(kid);
    return kid;
  }

  walkTo(kid: Kid, pos: THREE.Vector3, onArrive?: () => void): void {
    kid.goal = pos.clone().normalize();
    kid.mood = "walk";
    kid.onArrive = onArrive;
    kid.leaving = false;
  }

  /** Walk to `pos` and disappear there (home through the door). */
  leave(kid: Kid, pos: THREE.Vector3): void {
    this.walkTo(kid, pos);
    kid.leaving = true;
  }

  act(kid: Kid, mood: "cheer" | "wave" | "idle", seconds: number, lookAt?: THREE.Vector3): void {
    if (kid.mood === "walk") return;
    kid.mood = mood;
    kid.moodUntil = this.time + seconds;
    if (lookAt) kid.lookAt = lookAt.clone();
  }

  remove(kid: Kid): void {
    this.scene.remove(kid.obj);
    const i = this.list.indexOf(kid);
    if (i >= 0) this.list.splice(i, 1);
  }

  update(dt: number): void {
    this.time += dt;
    for (const kid of [...this.list]) {
      const { legL, legR, armL, armR, head } = kid.limbs;
      let hop = 0;
      if (kid.mood === "walk" && kid.goal) {
        const angle = kid.dir.angleTo(kid.goal);
        const step = (kid.speed * dt) / PLANET_RADIUS;
        if (angle <= step) {
          kid.dir.copy(kid.goal);
          kid.goal = null;
          kid.mood = "idle";
          if (kid.leaving) {
            this.remove(kid);
            continue;
          }
          const done = kid.onArrive;
          kid.onArrive = undefined;
          done?.();
        } else {
          this.axis.crossVectors(kid.dir, kid.goal).normalize();
          kid.dir.applyAxisAngle(this.axis, step).normalize();
        }
        kid.phase += dt * kid.speed * 6;
        const swing = Math.sin(kid.phase) * 0.7;
        legL.rotation.x = swing;
        legR.rotation.x = -swing;
        armL.rotation.set(-swing * 0.8, 0, 0);
        armR.rotation.set(swing * 0.8, 0, 0);
        hop = Math.abs(Math.cos(kid.phase)) * 0.06;
      } else {
        if (kid.mood !== "idle" && this.time > kid.moodUntil) kid.mood = "idle";
        kid.phase += dt * 9;
        legL.rotation.x = legR.rotation.x = 0;
        if (kid.mood === "cheer") {
          hop = Math.abs(Math.sin(kid.phase)) * 0.25;
          armL.rotation.set(-2.6 + Math.sin(kid.phase) * 0.3, 0, 0.3);
          armR.rotation.set(-2.6 - Math.sin(kid.phase) * 0.3, 0, -0.3);
        } else if (kid.mood === "wave") {
          armL.rotation.set(0, 0, 0);
          armR.rotation.set(-2.7, 0, -0.3 + Math.sin(kid.phase * 0.8) * 0.45);
          hop = Math.abs(Math.sin(kid.phase * 0.5)) * 0.05;
        } else {
          armL.rotation.set(0, 0, 0.1);
          armR.rotation.set(0, 0, -0.1);
          hop = Math.abs(Math.sin(this.time * 2 + kid.phase)) * 0.02;
        }
      }
      head.rotation.z = Math.sin(this.time * 2.3 + kid.phase) * 0.12;
      this.place(kid, hop);
    }
  }

  private place(kid: Kid, hop = 0): void {
    let facing = kid.mood === "walk" && kid.goal ? kid.goal.clone().multiplyScalar(PLANET_RADIUS) : kid.lookAt ?? undefined;
    if (facing && facing.distanceTo(kid.obj.position) < 0.05) facing = undefined;
    this.planet.place(kid.obj, kid.dir, { facing, sink: 0.02 });
    kid.obj.position.addScaledVector(kid.dir, hop);
  }
}
