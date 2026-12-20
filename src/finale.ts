import * as THREE from "three";
import { model } from "./assets";
import type { GameAudio } from "./audio";
import { PLANET_RADIUS, basisQuat } from "./planet";
import type { Player } from "./player";
import type { House, World } from "./world";

/** Cruising height above the nominal surface. */
const ALTITUDE = 9;
/** Flying speed in world units per second at cruising height. */
const SPEED = 30;
const TAKEOFF = 3.5;
const LANDING = 3.5;
/** How long a dropped present takes to fall onto its roof. */
const DROP_TIME = 1.1;

interface Drop {
  obj: THREE.Group;
  from: THREE.Vector3;
  to: THREE.Vector3;
  t: number;
  house: House;
}

/**
 * Christmas Eve: Santa takes off from camp in the sleigh and flies a loop over every house on
 * the planet, dropping a present down each chimney, then lands back at camp. Skippable.
 */
export class Finale {
  done = false;
  delivered = 0;
  readonly total: number;
  private time = 0;
  /** Waypoints as unit directions: camp, every house (nearest first), camp. */
  private readonly route: THREE.Vector3[] = [];
  private readonly houses: House[] = [];
  /** Cumulative path angle at each waypoint. */
  private readonly at: number[] = [0];
  private readonly flight: number;
  private readonly drops: Drop[] = [];
  private nextDrop = 1;
  private readonly heading = new THREE.Vector3();
  private readonly camPos = new THREE.Vector3();
  private readonly glow: THREE.PointLight;
  private glowUntil = 0;
  private readonly caption = document.getElementById("caption")!;
  private readonly hud = document.getElementById("hud")!;
  private readonly landed: THREE.Group[] = [];

  constructor(
    private readonly player: Player,
    private readonly world: World,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly audio: GameAudio,
    private readonly scene: THREE.Scene,
  ) {
    const camp = world.bed.obj.position.clone().normalize();
    this.route.push(camp);
    const left = [...world.houses];
    let cur = camp;
    while (left.length) {
      left.sort((a, b) => cur.angleTo(a.obj.position) - cur.angleTo(b.obj.position));
      const h = left.shift()!;
      this.houses.push(h);
      cur = h.obj.position.clone().normalize();
      this.route.push(cur);
    }
    this.route.push(camp);
    for (let i = 1; i < this.route.length; i++) this.at.push(this.at[i - 1] + this.route[i - 1].angleTo(this.route[i]));
    this.total = this.houses.length;
    this.flight = (this.at[this.at.length - 1] * (PLANET_RADIUS + ALTITUDE)) / SPEED;

    this.glow = new THREE.PointLight("#ffd27a", 0, 14, 1.5);
    scene.add(this.glow);

    this.hud.style.visibility = "hidden";
    this.caption.textContent = "Christmas Eve. Ho ho… GO!";
    this.caption.classList.remove("hidden");
    this.audio.playSong("Jingle Bells");
    this.audio.voice("hohoho");
    // Opening shot: low and to the side of camp, watching the sleigh lift off.
    const up = camp.clone();
    const first = this.route[1].clone().sub(camp);
    first.addScaledVector(up, -first.dot(up)).normalize();
    const side = new THREE.Vector3().crossVectors(first, up);
    this.camPos.copy(world.bed.obj.position).addScaledVector(side, 9).addScaledVector(first, 2).addScaledVector(up, 2.2);
  }

  /** Total running time: takeoff, the loop, landing. */
  get length(): number {
    return TAKEOFF + this.flight + LANDING;
  }

  update(dt: number): void {
    if (this.done) return;
    this.time += dt;
    const t = this.time;

    // Where along the route we are (angle), and how high.
    const flyT = THREE.MathUtils.clamp(t - TAKEOFF, 0, this.flight);
    const s = (flyT / this.flight) * this.at[this.at.length - 1];
    const lift = t < TAKEOFF ? smooth(t / TAKEOFF) : t > TAKEOFF + this.flight ? 1 - smooth((t - TAKEOFF - this.flight) / LANDING) : 1;
    const dir = this.dirAt(s);
    const ahead = this.dirAt(Math.min(s + 0.08, this.at[this.at.length - 1]));
    const want = ahead.clone().sub(dir);
    want.addScaledVector(dir, -want.dot(dir));
    if (want.lengthSq() > 1e-8) {
      want.normalize();
      if (this.heading.lengthSq() === 0) this.heading.copy(want);
      this.heading.lerp(want, 1 - Math.exp(-dt * 3));
    } else if (this.heading.lengthSq() === 0) {
      this.heading.copy(this.player.fwd);
    }
    this.heading.addScaledVector(dir, -this.heading.dot(dir)).normalize();

    // Place the sleigh, banking gently into turns.
    const ground = PLANET_RADIUS + 0.2;
    const pos = dir.clone().multiplyScalar(ground + ALTITUDE * lift);
    const root = this.player.root;
    root.position.copy(pos);
    basisQuat(dir, this.heading, root.quaternion);
    const turn = this.heading.clone().cross(want).dot(dir);
    root.rotateZ(THREE.MathUtils.clamp(-turn * 4, -0.35, 0.35) * lift);
    root.rotateX(-0.15 * lift * (t < TAKEOFF ? 1 : 0.3));
    this.player.flyFrame(dt);

    // Drop a present as we pass over each house.
    while (this.nextDrop <= this.houses.length && s >= this.at[this.nextDrop] - 0.01) {
      const house = this.houses[this.nextDrop - 1];
      const obj = model("present");
      obj.scale.setScalar(0.9);
      this.scene.add(obj);
      const up = house.obj.position.clone().normalize();
      this.drops.push({ obj, from: pos.clone(), to: house.obj.position.clone().addScaledVector(up, 2.55), t: 0, house });
      this.audio.whoosh();
      this.nextDrop++;
    }
    for (const d of this.drops) {
      if (d.t >= 1) continue;
      d.t = Math.min(1, d.t + dt / DROP_TIME);
      const up = d.to.clone().normalize();
      d.obj.position.lerpVectors(d.from, d.to, d.t * d.t).addScaledVector(up, Math.sin(d.t * Math.PI) * 1.5);
      basisQuat(up, this.heading, d.obj.quaternion);
      d.obj.rotateY(d.t * 6);
      if (d.t >= 1) {
        this.delivered++;
        this.landed.push(d.obj);
        this.audio.coin();
        if (this.delivered % 6 === 0) this.audio.voice("merry", 0.8); // now and then, not on every roof
        this.glow.position.copy(d.to).addScaledVector(up, 1.5);
        this.glowUntil = t + 1.2;
        this.caption.textContent = `🎁 ${this.delivered} / ${this.total}: Merry Christmas, ${d.house.family}!`;
      }
    }
    this.glow.intensity = t < this.glowUntil ? 30 * (this.glowUntil - t) : 0;

    // Chase camera locked behind and above the sleigh (the heading is already smoothed);
    // it eases in from wherever the game camera was over the first moments.
    // Three-quarter chase view from behind and to the side, locked to the (smoothed) heading;
    // it swings in from the takeoff shot during takeoff.
    const side = this.heading.clone().cross(dir);
    const chase = pos.clone().addScaledVector(this.heading, -6).addScaledVector(side, 4.5).addScaledVector(dir, 3.2);
    this.camera.position.lerpVectors(this.camPos, chase, smooth((t - 1) / (TAKEOFF - 0.5)));
    this.camera.up.copy(dir);
    // Aim a little below the sleigh so the rooftops it's flying over stay in view.
    this.camera.lookAt(pos.clone().addScaledVector(this.heading, 1.5).addScaledVector(dir, -1.8 * lift + 0.5 * (1 - lift)));

    if (t > TAKEOFF + this.flight && this.delivered === this.total) this.caption.textContent = "Home again…";
    if (t >= this.length) this.done = true;
  }

  /** Clean up: Santa back on the ground at camp, HUD back. Presents stay on the roofs. */
  finish(): void {
    this.done = true;
    this.scene.remove(this.glow);
    this.caption.classList.add("hidden");
    this.hud.style.visibility = "";
    // Any presents still falling (if skipped) land instantly.
    for (const d of this.drops) if (d.t < 1) d.obj.position.copy(d.to);
    for (let i = this.nextDrop; i <= this.houses.length; i++) {
      const h = this.houses[i - 1];
      const obj = model("present");
      obj.scale.setScalar(0.9);
      const up = h.obj.position.clone().normalize();
      obj.position.copy(h.obj.position).addScaledVector(up, 2.55);
      basisQuat(up, this.heading.lengthSq() ? this.heading : this.player.fwd, obj.quaternion);
      this.scene.add(obj);
    }
    this.delivered = this.total;
    this.player.placeAt(this.world.spawnDir.clone().multiplyScalar(PLANET_RADIUS), this.world.depot.pos.clone().sub(this.world.bed.pos));
  }

  /** Direction at path angle `s` along the route. */
  private dirAt(s: number): THREE.Vector3 {
    let i = 1;
    while (i < this.at.length - 1 && this.at[i] < s) i++;
    const a = this.route[i - 1];
    const b = this.route[i];
    const seg = this.at[i] - this.at[i - 1];
    const f = seg > 0 ? THREE.MathUtils.clamp((s - this.at[i - 1]) / seg, 0, 1) : 1;
    const axis = new THREE.Vector3().crossVectors(a, b);
    if (axis.lengthSq() < 1e-10) return a.clone();
    return a.clone().applyAxisAngle(axis.normalize(), seg * f).normalize();
  }
}

function smooth(x: number): number {
  const t = THREE.MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
}
