import * as THREE from "three";
import { model } from "./assets";
import { Planet, basisQuat, toTangent } from "./planet";
import { Outfit, dress } from "./santa";

export interface Collider {
  pos: THREE.Vector3;
  radius: number;
}


/** Santa: moves over the sphere with tank controls and animates his limbs. */
export class Player {
  readonly root = new THREE.Group();
  readonly pos = new THREE.Vector3();
  readonly up = new THREE.Vector3(0, 1, 0);
  readonly fwd = new THREE.Vector3(0, 0, 1);
  speed = 0;
  /** Called on each footfall while walking. */
  onStep?: () => void;

  readonly santa: THREE.Group;
  readonly legL: THREE.Object3D;
  readonly legR: THREE.Object3D;
  readonly armL: THREE.Object3D;
  readonly armR: THREE.Object3D;
  readonly head: THREE.Object3D;
  readonly body: THREE.Object3D;
  private readonly carried: THREE.Group;
  /** Activity pose: sitting on a bench to beg, or singing at a door. */
  pose: "none" | "sit" | "sing" | "dig" | "grotto" | "fish" | "warm" = "none";
  /** In the sleigh: hauling on the reins to stop. */
  braking = false;
  /** Holding something out in front (soggy cardboard flaps). */
  holding = false;
  /** Stiff with cold: short shuffling steps and a shiver. */
  stiff = false;
  /** Waving one hand (answering a child on the bench). */
  waving = false;
  private readonly cup: THREE.Group;
  private girth = 1;
  /** Direction of travel (tangent); on foot it can differ briefly from where he faces. */
  private readonly heading = new THREE.Vector3(0, 0, 1);
  private readonly tmp = new THREE.Vector3();
  private readonly armBaseX: number;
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
    this.armBaseX = this.armL.position.x;
    this.root.add(this.santa);

    this.carried = model("present");
    this.carried.scale.setScalar(0.75);
    this.carried.position.set(0, 0.72, 0.42);
    this.carried.visible = false;
    this.santa.add(this.carried);

    // Begging cup in the right hand (hand sits ~0.5 below the shoulder pivot).
    this.cup = model("cup");
    this.cup.position.set(0.09, -0.55, 0.02);
    this.cup.rotation.x = 1.0; // stays upright while the arm is held out
    this.cup.visible = false;
    this.armR.add(this.cup);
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
    this.heading.copy(this.fwd);
    this.speed = 0;
    this.syncTransform();
  }

  /** Put Santa at a world point facing `facing` (any vector; it's flattened onto the ground). */
  placeAt(point: THREE.Vector3, facing: THREE.Vector3): void {
    this.up.copy(point).normalize();
    this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up));
    this.fwd.copy(facing);
    toTangent(this.fwd, this.up);
    this.heading.copy(this.fwd);
    this.speed = 0;
    this.syncTransform();
  }

  /** Animate the riding pose for a scripted flight (the finale moves `root` itself). */
  flyFrame(dt: number): void {
    this.time += dt;
    this.speed = 8;
    this.animate(dt);
  }

  setCarrying(on: boolean): void {
    this.carried.visible = on;
  }

  setOutfit(outfit: Outfit): void {
    dress(this.santa, outfit);
  }

  /** 0..100: how round Santa is. Thin Santa is narrower, with his arms tucked in. */
  setWeight(weight: number): void {
    this.girth = 0.8 + 0.3 * Math.max(0, Math.min(100, weight)) / 100;
    this.armL.position.x = this.armBaseX * this.girth;
    this.armR.position.x = -this.armBaseX * this.girth;
  }

  setSleigh(on: boolean): void {
    if (on && !this.sleigh) {
      this.sleigh = model("sleigh");
      this.root.add(this.sleigh);
    } else if (!on && this.sleigh) {
      this.root.remove(this.sleigh);
      this.sleigh = undefined;
    }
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
   * Third-person movement: Santa heads along `move` (a tangent vector whose length 0..1 is the
   * input strength) and turns to face it. On foot and in the sleigh alike he goes where the input points.
   */
  update(dt: number, move: THREE.Vector3 | null, maxSpeed: number, colliders: Collider[]): void {
    this.time += dt;
    const want = move ? Math.min(move.length(), 1) : 0;
    // The sleigh handles like walking, just faster: it goes where you point, with a short glide when you let go.
    const brake = this.sleigh && this.braking;
    const accel = brake ? 22 : this.sleigh ? (want > 0.05 ? 12 : 6) : 14;
    this.speed += THREE.MathUtils.clamp((brake ? 0 : want * maxSpeed) - this.speed, -accel * dt, accel * dt);

    if (move && want > 0.05) {
      const dir = toTangent(move.clone(), this.up);
      const angle = this.fwd.angleTo(dir);
      if (angle > 1e-4) {
        const side = Math.sign(this.up.dot(this.tmp.crossVectors(this.fwd, dir))) || 1;
        const rate = this.sleigh ? 9 : 14;
        this.fwd.applyAxisAngle(this.up, side * Math.min(angle, rate * dt));
      }
      this.heading.copy(dir);
    }

    if (this.speed > 1e-3) {
      this.pos.addScaledVector(this.heading, this.speed * dt);
      this.collide(colliders);
      this.up.copy(this.pos).normalize();
      this.pos.copy(this.up).multiplyScalar(this.planet.radiusAt(this.up));
      toTangent(this.fwd, this.up);
      toTangent(this.heading, this.up);
    }
    this.syncTransform();
    this.animate(dt);
  }

  private collide(colliders: Collider[]): void {
    // A few passes so a push out of one collider into another settles instead of jittering.
    const d = new THREE.Vector3();
    for (let pass = 0; pass < 4; pass++) {
      let pushed = false;
      for (const c of colliders) {
        d.copy(this.pos).sub(c.pos);
        const min = c.radius + this.radius;
        // Skip anything out of reach first: once flattened onto the tangent plane, a collider on
        // the far side of the planet would look like it's right under Santa's feet.
        if (d.lengthSq() > (min + 1) * (min + 1)) continue;
        d.addScaledVector(this.up, -d.dot(this.up));
        const len = d.length();
        if (len < min && len > 1e-4) {
          this.pos.addScaledVector(d, (min - len) / len);
          pushed = true;
        }
      }
      if (!pushed) break;
    }
  }

  private syncTransform(): void {
    this.root.position.copy(this.pos);
    basisQuat(this.up, this.fwd, this.root.quaternion);
  }

  private animate(dt: number): void {
    const moving = Math.min(Math.abs(this.speed) / 3, 1);
    this.phase += dt * (4 + Math.abs(this.speed) * 2.2);
    const t = this.time;
    // Holding the grotto from the sleigh keeps Santa in it; on a bench, the sleigh isn't there.
    const sitting = this.pose === "sit" || (this.pose === "grotto" && !this.sleigh) || this.pose === "fish";
    if (this.sleigh) this.sleigh.visible = !sitting;
    if (this.reindeer) this.reindeer.visible = !sitting;
    this.cup.visible = this.pose === "sit";
    this.head.rotation.y = 0;
    this.santa.rotation.x = 0;

    if (this.pose === "dig") {
      // Bent over into the bin, arms churning through the rubbish.
      this.santa.position.set(0, 0, 0);
      this.santa.rotation.set(0.55 + Math.sin(t * 7) * 0.05, 0, Math.sin(t * 5) * 0.06);
      this.legL.rotation.x = this.legR.rotation.x = -0.25;
      this.armL.rotation.set(-1.5 + Math.sin(t * 12) * 0.45, 0, 0.15);
      this.armR.rotation.set(-1.5 - Math.sin(t * 12) * 0.45, 0, -0.15);
    } else if (sitting) {
      // On a bench, cup held out, looking hopefully at passers-by.
      this.santa.position.set(0, -0.08, -0.12);
      this.santa.rotation.z = 0;
      this.legL.rotation.x = this.legR.rotation.x = -1.45;
      this.armL.rotation.set(-0.35, 0, 0);
      this.armR.rotation.set(-1.0 + Math.sin(t * 1.7) * 0.06, 0, 0);
      this.head.rotation.y = Math.sin(t * 0.5) * 0.45;
      if (this.pose === "fish") {
        // Both hands on the rod, hunched, staring at the hole.
        this.armL.rotation.set(-1.2, 0, 0.12);
        this.armR.rotation.set(-1.2, 0, -0.12);
        this.head.rotation.y = 0;
        this.santa.rotation.x = 0.12;
      }
      if (this.pose === "grotto") {
        // Hands on knees, jolly; one hand up to wave when a child has made a wish.
        this.armL.rotation.set(-0.9, 0, 0.1);
        this.armR.rotation.set(this.waving ? -2.6 : -0.9, 0, this.waving ? -0.3 + Math.sin(t * 8) * 0.35 : -0.1);
        this.head.rotation.y = Math.sin(t * 0.7) * 0.2;
        this.santa.position.y += Math.abs(Math.sin(t * 2.5)) * 0.015;
      }
    } else if (this.sleigh) {
      // Riding: legs forward, hands on knees, gentle sway with the ride (and a wave for the kids).
      this.santa.position.set(0, 0.12, -0.3);
      this.legL.rotation.x = this.legR.rotation.x = -1.35;
      this.armL.rotation.set(-0.6, 0, 0);
      this.armR.rotation.set(this.waving ? -2.6 : -0.6, 0, this.waving ? -0.3 + Math.sin(t * 8) * 0.35 : 0);
      this.santa.rotation.z = Math.sin(t * 3) * 0.04 * moving;
      if (this.reindeer) {
        this.reindeer.position.y = Math.abs(Math.sin(this.phase * 0.8)) * 0.18 * moving;
        this.reindeer.rotation.x = Math.sin(this.phase * 0.8) * 0.06 * moving;
      }
    } else if (this.pose === "warm") {
      // Leaning in, palms out over the flames, rubbing them now and then.
      this.santa.position.set(0, 0, 0);
      this.santa.rotation.set(0.12, 0, 0);
      this.legL.rotation.x = this.legR.rotation.x = 0;
      const rub = Math.sin(t * 9) * 0.12 * (Math.sin(t * 0.8) > 0.3 ? 1 : 0);
      this.armL.rotation.set(-1.35, 0, -0.25 + rub);
      this.armR.rotation.set(-1.35, 0, 0.25 - rub);
      this.santa.position.y = Math.abs(Math.sin(t * 1.5)) * 0.01;
    } else if (this.pose === "sing") {
      // Arms up, swaying along to the carol.
      this.santa.position.set(0, Math.abs(Math.sin(t * 4)) * 0.04, 0);
      this.santa.rotation.z = Math.sin(t * 3) * 0.08;
      this.legL.rotation.x = this.legR.rotation.x = 0;
      this.armL.rotation.set(-2.3 + Math.sin(t * 6) * 0.25, 0, 0.35);
      this.armR.rotation.set(-2.3 - Math.sin(t * 6) * 0.25, 0, -0.35);
    } else {
      const sw = Math.sin(this.phase);
      if (moving > 0.25 && Math.sign(sw) !== Math.sign(this.lastSwing)) this.onStep?.();
      this.lastSwing = sw;
      const swing = sw * (this.stiff ? 0.25 : 0.7) * moving;
      this.legL.rotation.x = swing;
      this.legR.rotation.x = -swing;
      const carry = this.carried.visible || this.holding;
      this.armL.rotation.set(carry ? -1.1 : -swing * 0.8, 0, 0);
      this.armR.rotation.set(carry ? -1.1 : swing * 0.8, 0, 0);
      this.santa.rotation.z = this.stiff ? Math.sin(t * 38) * 0.025 : 0; // shivering
      this.santa.position.set(0, Math.abs(Math.cos(this.phase)) * 0.06 * moving, 0);
    }
    // Idle breathing and a little head wobble.
    const breathe = Math.sin(t * 2) * 0.015;
    this.body.scale.set(this.girth + breathe, 1 - breathe * 0.5, this.girth + breathe);
    this.head.rotation.z = Math.sin(t * (this.pose === "sing" ? 3 : 1.3)) * (this.pose === "sing" ? 0.15 : 0.05);
    this.head.rotation.x = Math.sin(t * 0.9) * 0.04;
  }
}
