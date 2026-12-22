import * as THREE from "three";
import type { GameAudio } from "./audio";
import { basisQuat, toTangent } from "./planet";
import type { Player } from "./player";
import type { World } from "./world";

/**
 * Opening cutscene: Santa wakes up in his cardboard box, wriggles out, stands up
 * and slowly realises what happened. Everything is posed in the box's local frame.
 */

const LINES: [number, number, string][] = [
  [1.0, 2.6, "Zzz…"],
  [2.8, 4.0, "Hm…? Huh?"],
  [5.8, 7.2, "Ugh… my head."],
  [7.3, 9.0, "Brrr! Where are my CLOTHES?!"],
  [9.1, 10.9, "Oh no… I bet everything…"],
  [11.0, 12.4, "Ho ho… hobo."],
];
export const INTRO_LENGTH = 12.8;

// Lying on his back in the box, head toward the opening (box +Z), face up.
const LYING = new THREE.Quaternion().setFromRotationMatrix(
  new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)),
);
const LYING_POS = new THREE.Vector3(0, 0.3, -0.8);
const OUT_POS = new THREE.Vector3(0, 0.3, 1.0);
/** Where he ends up standing, in box space. Exported so the game can spawn him there. */
export const STAND_POS = new THREE.Vector3(0, 0, 1.75);

const CAM_CLOSE = { pos: new THREE.Vector3(-2.0, 1.0, 2.4), look: new THREE.Vector3(0, 0.4, 0.8) };
const CAM_WIDE = { pos: new THREE.Vector3(2.4, 2.0, 5.4), look: new THREE.Vector3(0, 1.1, 1.75) };

/** 0..1 ease between times a and b. */
function k(t: number, a: number, b: number): number {
  return THREE.MathUtils.smoothstep(t, a, b);
}

export class Intro {
  private t = 0;
  private snoreAt = 0.6;
  private readonly bubble = document.getElementById("bubble")!;
  private readonly skip = document.getElementById("skip")!;
  private readonly box: THREE.Object3D;
  private readonly boxQuat = new THREE.Quaternion();
  private readonly boxUp = new THREE.Vector3();
  /** Facing the depot once he's up, in world space. */
  private readonly endQuat = new THREE.Quaternion();
  private lastLine = "";
  done = false;

  constructor(
    private readonly player: Player,
    world: World,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly audio: GameAudio,
  ) {
    this.box = world.bed.obj;
    this.box.updateMatrixWorld(true);
    this.box.getWorldQuaternion(this.boxQuat);
    this.boxUp.set(0, 1, 0).applyQuaternion(this.boxQuat);

    const standWorld = this.box.localToWorld(STAND_POS.clone());
    const up = standWorld.clone().normalize();
    basisQuat(up, toTangent(world.depot.pos.clone().sub(standWorld), up), this.endQuat);

    // Start from black and fade in.
    const fade = document.getElementById("fade")!;
    document.getElementById("fade-text")!.textContent = "";
    fade.style.transition = "none";
    fade.classList.add("on");
    void fade.offsetWidth;
    fade.style.transition = "";
    setTimeout(() => fade.classList.remove("on"), 60);

    this.skip.classList.remove("hidden");
    this.update(0);
  }

  /** World position where Santa stands at the end. */
  get standWorld(): THREE.Vector3 {
    return this.box.localToWorld(STAND_POS.clone());
  }

  finish(): void {
    if (this.done) return;
    this.done = true;
    this.bubble.classList.add("hidden");
    this.skip.classList.add("hidden");
    const p = this.player;
    p.santa.rotation.set(0, 0, 0);
    p.head.rotation.set(0, 0, 0);
    p.armR.rotation.set(0, 0, 0);
    p.armL.rotation.set(0, 0, 0);
  }

  update(dt: number): void {
    if (this.done) return;
    this.t += dt;
    const t = this.t;
    const p = this.player;

    // --- body: lie, wriggle out, rise, then turn toward the depot
    const pos = LYING_POS.clone().lerp(OUT_POS, k(t, 4.0, 4.9)).lerp(STAND_POS, k(t, 4.9, 5.7));
    const local = LYING.clone().slerp(new THREE.Quaternion(), k(t, 4.9, 5.7));
    p.root.position.copy(this.box.localToWorld(pos));
    p.root.quaternion.copy(this.boxQuat).multiply(local);
    if (t > 11.0) p.root.quaternion.slerp(this.endQuat, k(t, 11.0, 12.4));

    // Breathing while asleep, a wriggle while sliding out, a dizzy wobble once up.
    const asleep = 1 - k(t, 2.6, 2.9);
    p.santa.position.set(0, Math.sin(t * 2.2) * 0.02 * asleep, 0);
    const wriggle = k(t, 4.0, 4.2) * (1 - k(t, 4.8, 5.0));
    const dizzy = k(t, 5.7, 6.0) * (1 - k(t, 7.0, 7.4));
    p.santa.rotation.set(0, Math.sin(t * 16) * 0.18 * wriggle, Math.sin(t * 3.2) * 0.1 * dizzy);

    // Legs bend a little as he gets up.
    const rise = k(t, 4.9, 5.3) * (1 - k(t, 5.3, 5.8));
    p.legL.rotation.x = -0.9 * rise;
    p.legR.rotation.x = -0.7 * rise;

    // --- head: startled jolt, look around, droop, then perk up
    const jolt = Math.exp(-((t - 2.85) ** 2) / 0.01);
    const look1 = Math.sin((t - 3.0) * 3.5) * 0.6 * k(t, 3.0, 3.2) * (1 - k(t, 3.8, 4.0));
    const look2 = Math.sin((t - 7.3) * 2.4) * 0.7 * k(t, 7.3, 7.6) * (1 - k(t, 8.6, 9.0));
    const droop = k(t, 9.1, 9.6) * (1 - k(t, 10.9, 11.3));
    p.head.rotation.set(-0.35 * jolt + 0.45 * droop, look1 + look2, Math.sin(t * 3.2) * 0.12 * dizzy);

    // --- arms: rub head when dizzy, hug himself and shiver when he notices the underpants
    const hug = k(t, 7.3, 7.6) * (1 - k(t, 10.8, 11.2));
    const rub = k(t, 5.8, 6.1) * (1 - k(t, 7.0, 7.3));
    const shiver = Math.sin(t * 40) * 0.06 * hug;
    p.armR.rotation.set(-1.25 * hug, 0, -0.55 * hug + shiver);
    p.armL.rotation.set(-2.5 * rub - 1.25 * hug, 0, Math.sin(t * 9) * 0.1 * rub + 0.55 * hug - shiver);
    p.santa.rotation.z += Math.sin(t * 37) * 0.025 * hug;

    // --- camera: close on the box, then pull out to show him standing
    const blend = k(t, 4.0, 6.0);
    const camPos = CAM_CLOSE.pos.clone().lerp(CAM_WIDE.pos, blend);
    const look = CAM_CLOSE.look.clone().lerp(CAM_WIDE.look, blend);
    this.camera.position.copy(this.box.localToWorld(camPos));
    this.camera.up.copy(this.boxUp);
    this.camera.lookAt(this.box.localToWorld(look));

    // --- sound and speech
    if (t > this.snoreAt && t < 2.6) {
      this.audio.snore();
      this.snoreAt = t + 1.6;
    }
    const line = LINES.find(([a, b]) => t >= a && t < b)?.[2] ?? "";
    if (line !== this.lastLine) {
      this.lastLine = line;
      this.bubble.textContent = line;
      this.bubble.classList.toggle("hidden", !line);
      if (line.startsWith("Oh no")) this.audio.bad();
    }
    if (line) this.placeBubble();

    if (t >= INTRO_LENGTH) this.finish();
  }

  private placeBubble(): void {
    this.player.root.updateMatrixWorld(true);
    const head = this.player.head.localToWorld(new THREE.Vector3(0, 0.75, 0)).project(this.camera);
    const x = (head.x * 0.5 + 0.5) * innerWidth;
    const y = (-head.y * 0.5 + 0.5) * innerHeight;
    this.bubble.style.left = `${x}px`;
    this.bubble.style.top = `${y}px`;
  }
}
