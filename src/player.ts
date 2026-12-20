import * as THREE from "three";
import { model } from "./assets";
import { Planet, basisQuat, toTangent } from "./planet";

export interface Collider {
  pos: THREE.Vector3;
  radius: number;
}

/** Neck pivot height of the Head node, from blender/make_models.py. */
const NECK_Y = 1.15;

/** Santa: moves over the sphere with tank controls and animates his limbs. */
export class Player {
  readonly root = new THREE.Group();
  readonly pos = new THREE.Vector3();
  readonly up = new THREE.Vector3(0, 1, 0);
  readonly fwd = new THREE.Vector3(0, 0, 1);
  speed = 0;
  /** Called on each footfall while walking. */
  onStep?: () => void;

  private readonly santa: THREE.Group;
  private readonly legL: THREE.Object3D;
  private readonly legR: THREE.Object3D;
  private readonly armL: THREE.Object3D;
  private readonly armR: THREE.Object3D;
  private readonly head: THREE.Object3D;
  private readonly body: THREE.Object3D;
  private readonly carried: THREE.Group;
  private hat?: THREE.Object3D;
  private sleigh?: THREE.Object3D;
  private reindeer?: THREE.Object3D;
  private phase = 0;
  private lastSwing = 0;
  private time = 0;

  constructor(private readonly planet: Planet) {
    this.santa = model("santa");
    const part = (n: string) => {
      const o = this.santa.getObjectByName(n);
      if (!o) throw new Error(`santa.glb is missing ${n}`);
      return o;
    };
    this.legL = part("LegL");
    this.legR = part("LegR");
    this.armL = part("ArmL");
    this.armR = part("ArmR");
    this.head = part("Head");
    this.body = part("Body");
    this.root.add(this.santa);

    this.carried = model("present");
    this.carried.scale.setScalar(0.75);
    this.carried.position.set(0, 0.72, 0.42);
    this.carried.visible = false;
    this.santa.add(this.carried);
  }

  get riding(): boolean {
    return !!this.sleigh;
  }

  get radius(): number {
    return this.sleigh ? 0.9 : 0.45;
  }

  spawn(dir: THREE.Vector3, lookAt: THREE.Vector3): void {
    this.up.copy(dir).normalize();
    this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up));
    this.fwd.copy(lookAt).sub(this.pos);
    toTangent(this.fwd, this.up);
    this.speed = 0;
    this.syncTransform();
  }

  setCarrying(on: boolean): void {
    this.carried.visible = on;
  }

  setHat(on: boolean): void {
    if (on && !this.hat) {
      this.hat = model("santa_hat");
      this.hat.position.y = -NECK_Y; // hat mesh is in Santa space; Head's origin is the neck
      this.head.add(this.hat);
    } else if (!on && this.hat) {
      this.head.remove(this.hat);
      this.hat = undefined;
    }
  }

  setSleigh(on: boolean): void {
    if (on && !this.sleigh) {
      this.sleigh = model("sleigh");
      this.root.add(this.sleigh);
    } else if (!on && this.sleigh) {
      this.root.remove(this.sleigh);
      this.sleigh = undefined;
    }
    // Sitting on the seat at the back of the sleigh.
    this.santa.position.set(0, on ? 0.12 : 0, on ? -0.3 : 0);
  }

  setReindeer(on: boolean): void {
    if (on && !this.reindeer) {
      this.reindeer = model("reindeer");
      this.reindeer.scale.setScalar(0.9);
      this.reindeer.position.set(0, 0, 2.0);
      this.root.add(this.reindeer);
    } else if (!on && this.reindeer) {
      this.root.remove(this.reindeer);
      this.reindeer = undefined;
    }
  }

  /**
   * @param throttle -1..1 forward/back
   * @param turn -1..1 left/right
   * @param maxSpeed units per second at full throttle
   */
  update(dt: number, throttle: number, turn: number, maxSpeed: number, colliders: Collider[]): void {
    this.time += dt;
    const target = throttle * maxSpeed;
    const accel = this.sleigh ? 3 : 10;
    this.speed += THREE.MathUtils.clamp(target - this.speed, -accel * dt, accel * dt);

    const turnRate = this.sleigh ? 2.0 : 2.8;
    if (turn) this.fwd.applyAxisAngle(this.up, -turn * turnRate * dt);

    if (Math.abs(this.speed) > 1e-3) {
      this.pos.addScaledVector(this.fwd, this.speed * dt);
      this.collide(colliders);
      this.up.copy(this.pos).normalize();
      this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up));
      toTangent(this.fwd, this.up);
    }
    this.syncTransform();
    this.animate(dt);
  }

  private collide(colliders: Collider[]): void {
    const d = new THREE.Vector3();
    for (const c of colliders) {
      d.copy(this.pos).sub(c.pos);
      d.addScaledVector(this.up, -d.dot(this.up));
      const min = c.radius + this.radius;
      const len = d.length();
      if (len < min && len > 1e-4) this.pos.addScaledVector(d, (min - len) / len);
    }
  }

  private syncTransform(): void {
    this.root.position.copy(this.pos);
    basisQuat(this.up, this.fwd, this.root.quaternion);
  }

  private animate(dt: number): void {
    const moving = Math.min(Math.abs(this.speed) / 3, 1);
    this.phase += dt * (4 + Math.abs(this.speed) * 2.2) * (this.speed < 0 ? -1 : 1);

    if (this.sleigh) {
      // Sitting: legs forward, hands on knees, gentle sway with the ride.
      this.legL.rotation.x = this.legR.rotation.x = -1.35;
      this.armL.rotation.x = this.armR.rotation.x = -0.6;
      this.santa.rotation.z = Math.sin(this.time * 3) * 0.04 * moving;
      this.body.position.y = 0;
      if (this.reindeer) {
        this.reindeer.position.y = Math.abs(Math.sin(this.phase * 0.8)) * 0.18 * moving;
        this.reindeer.rotation.x = Math.sin(this.phase * 0.8) * 0.06 * moving;
      }
    } else {
      const s = Math.sin(this.phase);
      if (moving > 0.25 && Math.sign(s) !== Math.sign(this.lastSwing)) this.onStep?.();
      this.lastSwing = s;
      const swing = s * 0.7 * moving;
      this.legL.rotation.x = swing;
      this.legR.rotation.x = -swing;
      const carry = this.carried.visible;
      this.armL.rotation.x = carry ? -1.1 : -swing * 0.8;
      this.armR.rotation.x = carry ? -1.1 : swing * 0.8;
      this.santa.rotation.z = 0;
      const bob = Math.abs(Math.cos(this.phase)) * 0.06 * moving;
      this.santa.position.y = bob;
    }
    // Idle breathing and a little head wobble.
    const breathe = Math.sin(this.time * 2) * 0.015;
    this.body.scale.set(1 + breathe, 1 - breathe * 0.5, 1 + breathe);
    this.head.rotation.z = Math.sin(this.time * 1.3) * 0.05;
    this.head.rotation.x = Math.sin(this.time * 0.9) * 0.04;
  }
}
