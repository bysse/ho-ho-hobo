import * as THREE from "three";
import { model } from "./assets";
import type { GameAudio } from "./audio";
import { FULL_OUTFIT, dress } from "./santa";

/**
 * "Last night…": a sepia flashback of the poker game where Santa lost everything to the elves.
 * It has its own little scene and camera; the game renders it instead of the planet while it runs.
 */

type Speaker = "santa" | 0 | 1 | 2;

const LINES: [Speaker, number, number, string][] = [
  [0, 0.9, 2.6, "Your bet, Santa."],
  ["santa", 2.8, 4.6, "All in! My sleigh!"],
  [1, 4.8, 6.3, "…and the reindeer?"],
  ["santa", 6.4, 8.0, "And the reindeer!"],
  [2, 8.1, 9.6, "Your clothes too?"],
  ["santa", 9.7, 11.5, "Ho ho ho! EVERYTHING! I can't lose!"],
  [1, 11.7, 13.1, "Royal flush."],
  ["santa", 13.3, 15.0, "…Ho. Ho. No."],
];
export const FLASHBACK_LENGTH = 15.8;

const k = (t: number, a: number, b: number) => THREE.MathUtils.smoothstep(t, a, b);
/** Overshooting pop from 0 to 1 starting at time a. */
function pop(t: number, a: number): number {
  const x = Math.min(Math.max((t - a) / 0.4, 0), 1);
  const c = 2.2;
  return x === 0 ? 0 : 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
}

interface Elf {
  root: THREE.Object3D;
  head: THREE.Object3D;
  armR: THREE.Object3D;
  armL: THREE.Object3D;
}

interface PotItem {
  obj: THREE.Object3D;
  scale: number;
  at: number;
  clinked: boolean;
}

export class Flashback {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 50);
  done = false;

  private t = 0;
  private readonly santa: THREE.Group;
  private readonly elves: Elf[] = [];
  private readonly pot: PotItem[] = [];
  private readonly bubble = document.getElementById("bubble")!;
  private readonly caption = document.getElementById("caption")!;
  private readonly canvas = document.getElementById("game")!;
  private lastLine = "";
  private hatGone = false;
  private sadPlayed = false;
  private cheered = false;

  constructor(private readonly audio: GameAudio) {
    const s = this.scene;
    s.background = new THREE.Color("#1e130d");
    s.add(new THREE.HemisphereLight("#ffe1b0", "#3a2416", 0.7));
    const lamp = new THREE.PointLight("#ffcf8a", 30, 9, 1.4);
    lamp.position.set(0, 2.2, 0);
    s.add(lamp);
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 0.35, 10, 1, true),
      new THREE.MeshStandardMaterial({ color: "#2e5a3a", side: THREE.DoubleSide, flatShading: true }),
    );
    shade.position.set(0, 2.45, 0);
    const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 0), new THREE.MeshBasicMaterial({ color: "#fff2c4" }));
    bulb.position.set(0, 2.3, 0);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 2), new THREE.MeshBasicMaterial({ color: "#111" }));
    cord.position.set(0, 3.6, 0);
    s.add(shade, bulb, cord);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(7, 24), new THREE.MeshStandardMaterial({ color: "#5a3a26", flatShading: true }));
    floor.rotation.x = -Math.PI / 2;
    s.add(floor);

    s.add(model("poker_table"));

    this.santa = model("santa");
    dress(this.santa, FULL_OUTFIT);
    // Seats around the table, leaving the side toward the camera (+Z) open.
    const seat = (deg: number, r: number) => new THREE.Vector3(Math.cos((deg * Math.PI) / 180) * r, 0, Math.sin((deg * Math.PI) / 180) * r);
    const santaSpot = seat(165, 1.25);
    this.santa.position.copy(santaSpot);
    this.santa.rotation.y = Math.atan2(-santaSpot.x, -santaSpot.z);
    s.add(this.santa);

    // Three elves on stools across the table.
    const spots = [seat(-125, 1.2), seat(-65, 1.2), seat(-5, 1.2)];
    for (const p of spots) {
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.4, 8), new THREE.MeshStandardMaterial({ color: "#7a4a2e", flatShading: true }));
      stool.position.set(p.x, 0.2, p.z);
      s.add(stool);
      const root = model("elf");
      root.position.set(p.x, 0.4, p.z);
      root.rotation.y = Math.atan2(-p.x, -p.z);
      s.add(root);
      this.elves.push({
        root,
        head: root.getObjectByName("Head")!,
        armR: root.getObjectByName("ArmR")!,
        armL: root.getObjectByName("ArmL")!,
      });
    }

    // What Santa throws into the pot, popping in as he bets it.
    const add = (name: Parameters<typeof model>[0], at: number, scale: number, x: number, z: number, yaw: number, lift = 0) => {
      const obj = model(name);
      obj.position.set(x, 0.77 + lift, z);
      obj.rotation.y = yaw;
      obj.scale.setScalar(0);
      s.add(obj);
      this.pot.push({ obj, scale, at, clinked: false });
    };
    add("sleigh", 3.3, 0.24, -0.15, 0.05, 0.6);
    add("reindeer", 6.9, 0.2, 0.25, -0.05, -0.9);
    add("clothes_pile", 10.1, 0.5, 0.05, 0.35, 0.2);
    add("santa_hat", 10.4, 0.75, 0.3, 0.3, 0.4, -1.55 * 0.75);

    this.canvas.style.filter = "sepia(0.8) contrast(1.05) brightness(1.08)";
    document.getElementById("vignette")!.classList.remove("hidden");
    this.caption.textContent = "Last night, at the North Pole Poker Club…";
    this.caption.classList.remove("hidden");
    document.getElementById("skip")!.classList.remove("hidden");
    const fade = document.getElementById("fade")!;
    document.getElementById("fade-text")!.textContent = "";
    fade.style.transition = "none";
    fade.classList.add("on");
    void fade.offsetWidth;
    fade.style.transition = "";
    setTimeout(() => fade.classList.remove("on"), 60);
    this.update(0);
  }

  finish(): void {
    if (this.done) return;
    this.done = true;
    this.canvas.style.filter = "";
    document.getElementById("vignette")!.classList.add("hidden");
    this.caption.classList.add("hidden");
    this.bubble.classList.add("hidden");
  }

  update(dt: number): void {
    if (this.done) return;
    this.t += dt;
    const t = this.t;
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();

    // Slow push-in from the open side of the table.
    const push = k(t, 0, FLASHBACK_LENGTH);
    this.camera.position.set(0.15, 2.5 - 0.3 * push, 4.2 - 0.9 * push);
    this.camera.lookAt(0, 0.9, -0.3);
    if (t > 3.2) this.caption.classList.add("hidden");

    const line = LINES.find(([, a, b]) => t >= a && t < b);
    const speaker = line?.[0];

    // Santa: confident, betting with a shove of the arm, arms up for EVERYTHING, then slumps.
    const santa = this.santa;
    const head = santa.getObjectByName("Head")!;
    const armL = santa.getObjectByName("ArmL")!;
    const armR = santa.getObjectByName("ArmR")!;
    const shove = Math.max(k(t, 3.0, 3.3) * (1 - k(t, 3.8, 4.2)), k(t, 6.6, 6.9) * (1 - k(t, 7.4, 7.8)));
    const cheer = k(t, 9.8, 10.1) * (1 - k(t, 11.3, 11.7));
    const slump = k(t, 12.0, 13.6);
    armR.rotation.x = -1.3 * shove - 2.8 * cheer;
    armL.rotation.x = -2.8 * cheer;
    head.rotation.x = 0.45 * slump - 0.2 * cheer + (speaker === "santa" ? Math.sin(t * 9) * 0.05 : 0);
    santa.position.y = Math.abs(Math.sin(t * 8)) * 0.05 * cheer;
    santa.rotation.x = 0.12 * slump;
    if (!this.hatGone && t >= 10.4) {
      this.hatGone = true;
      dress(santa, { ...FULL_OUTFIT, hat: false });
    }

    // Elves: smug sway, cards held close, then the big reveal.
    const reveal = k(t, 11.4, 11.8);
    this.elves.forEach((e, i) => {
      e.root.position.y = 0.4 + Math.abs(Math.sin(t * 2 + i)) * 0.02;
      e.head.rotation.z = Math.sin(t * 1.5 + i * 2) * 0.08;
      e.head.rotation.x = speaker === i ? Math.sin(t * 10) * 0.08 : 0;
      e.armR.rotation.x = -1.1 - 1.0 * reveal;
      e.armL.rotation.x = -0.4 + Math.sin(t * 2 + i) * 0.05;
      e.root.position.y += Math.abs(Math.sin(t * 9 + i)) * 0.06 * k(t, 13.2, 13.5);
    });

    for (const p of this.pot) {
      p.obj.scale.setScalar(p.scale * pop(t, p.at));
      if (!p.clinked && t >= p.at) {
        p.clinked = true;
        this.audio.coin();
      }
    }
    if (!this.cheered && t >= 11.7) {
      this.cheered = true;
      this.audio.buy();
    }
    if (!this.sadPlayed && t >= 13.3) {
      this.sadPlayed = true;
      this.audio.bad();
    }

    const text = line?.[3] ?? "";
    if (text !== this.lastLine) {
      this.lastLine = text;
      this.bubble.textContent = text;
      this.bubble.classList.toggle("hidden", !text);
    }
    if (line) {
      const who = line[0] === "santa" ? head : this.elves[line[0]].head;
      who.updateWorldMatrix(true, false);
      const p = who.localToWorld(new THREE.Vector3(0, line[0] === "santa" ? 0.75 : 0.85, 0)).project(this.camera);
      this.bubble.style.left = `${(p.x * 0.5 + 0.5) * innerWidth}px`;
      this.bubble.style.top = `${(-p.y * 0.5 + 0.5) * innerHeight}px`;
    }

    if (t >= FLASHBACK_LENGTH - 0.8) document.getElementById("fade")!.classList.add("on");
    if (t >= FLASHBACK_LENGTH) this.finish();
  }
}
