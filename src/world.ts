import * as THREE from "three";
import { ModelName, model, tint } from "./assets";
import { PLANET_RADIUS, Planet, dirFromLatLon } from "./planet";
import type { Collider } from "./player";

export interface Spot {
  obj: THREE.Object3D;
  /** Where Santa stands to interact. */
  pos: THREE.Vector3;
}

export interface House extends Spot {
  family: string;
}

export interface Bin extends Spot {
  readyAt: number;
}

export interface StickPile extends Spot {
  respawnAt: number;
}

export interface Campfire {
  pos: THREE.Vector3;
  flame: THREE.Object3D;
  light: THREE.PointLight;
}

const FAMILIES = [
  "the Frostbottoms", "the Puddingtons", "Granny Mittens", "the Snowcones", "the Gingersnaps",
  "Old Man Icicle", "the Tinselworths", "the Cocoa twins", "the Muffletons", "little Pip",
];
const WALLS = ["#e8a87c", "#9fc6e8", "#f2d37c", "#c3a6e0", "#a8d8a0", "#f0a3b5", "#e8c9a8", "#8fd1c4", "#f4b183", "#b8c4f0"];
const ROOFS = ["#b5485d", "#3f6fb5", "#5b8f4a", "#8e4f9e", "#c46a3a"];

function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Builds and holds everything placed on the planet. */
export class World {
  readonly colliders: Collider[] = [];
  readonly houses: House[] = [];
  readonly bins: Bin[] = [];
  readonly sticks: StickPile[] = [];
  readonly bed: Spot;
  readonly fire: Campfire;
  readonly depot: Spot;
  readonly shop: Spot;
  readonly food: Spot;
  readonly cabin: Spot;
  readonly sleepingBag: THREE.Object3D;
  readonly spawnDir: THREE.Vector3;

  /** Occupied places (unit direction + angular radius) so scattered props keep clear. */
  private readonly reserved: { dir: THREE.Vector3; angle: number }[] = [];
  private readonly rand = mulberry32(1225);

  constructor(private readonly planet: Planet, private readonly scene: THREE.Scene) {
    scene.add(planet.root);

    // Camp: the cardboard box, a fire, and room for the cabin once it's bought back.
    const campDir = dirFromLatLon(62, 0);
    const fireDir = dirFromLatLon(58.5, 4);
    this.spawnDir = dirFromLatLon(59, -1.5);
    const firePoint = fireDir.clone().multiplyScalar(PLANET_RADIUS);

    this.bed = this.building("box_bed", campDir, 1.0, { facing: firePoint, interactAt: 1.6 });
    this.sleepingBag = model("sleeping_bag");
    this.sleepingBag.position.set(0, 0.06, 0.05);
    this.sleepingBag.scale.setScalar(0.62);
    this.sleepingBag.visible = false;
    this.bed.obj.add(this.sleepingBag);

    const fireObj = this.add("campfire", fireDir, { yaw: 0.3 });
    this.colliders.push({ pos: fireObj.position.clone(), radius: 0.6 });
    this.reserve(fireDir, 2);
    const light = new THREE.PointLight("#ff9a3c", 12, 12, 1.6);
    light.position.set(0, 1.0, 0);
    fireObj.add(light);
    this.fire = { pos: fireObj.position.clone(), flame: fireObj.getObjectByName("Flame")!, light };

    this.cabin = this.building("cabin", dirFromLatLon(66, 16), 2.0, { facing: firePoint, interactAt: 2.2 });
    this.cabin.obj.visible = false;
    this.colliders.pop(); // the cabin only collides once it exists; see showCabin()

    // Town.
    this.depot = this.building("depot", dirFromLatLon(42, -28), 2.0, { facing: firePoint, interactAt: 2.2 });
    this.shop = this.building("pawn_shop", dirFromLatLon(30, 22), 2.0, { facing: firePoint, interactAt: 2.2 });
    this.food = this.building("food_stand", dirFromLatLon(50, 32), 1.3, { facing: firePoint, interactAt: 1.4 });

    const houseSpots: [number, number][] = [
      [12, 78], [-18, 38], [-42, -62], [6, 148], [-12, -122], [-58, 172], [26, -98], [-74, 30], [46, 112], [78, -150],
    ];
    houseSpots.forEach(([lat, lon], i) => {
      const dir = dirFromLatLon(lat, lon);
      const facing = dir.clone().add(dirFromLatLon(lat + 20, lon).sub(dir)).multiplyScalar(PLANET_RADIUS);
      const h = this.building("house", dir, 1.8, { facing });
      tint(h.obj, "Wall", WALLS[i % WALLS.length]);
      tint(h.obj, "Roof", ROOFS[i % ROOFS.length]);
      // The mailbox stands at local (1.0, 0, 1.6); deliver from just in front of it.
      const mailbox = h.obj.localToWorld(new THREE.Vector3(1.0, 0, 2.3));
      this.houses.push({ obj: h.obj, pos: mailbox, family: FAMILIES[i % FAMILIES.length] });
    });

    // Bins to rummage in, next to places where people throw things away.
    for (const [lat, lon] of [[47, 38], [27, 28], [39, -21], [14, 72], [-39, -56], [-15, 44]] as const) {
      const dir = dirFromLatLon(lat, lon);
      const obj = this.add("bin", dir, { yaw: this.rand() * 6 });
      this.colliders.push({ pos: obj.position.clone(), radius: 0.35 });
      this.reserve(dir, 0.8);
      this.bins.push({ obj, pos: obj.position.clone(), readyAt: 0 });
    }

    for (const [lat, lon] of [[70, -40], [-30, 100], [2, -168], [-80, -40]] as const) {
      const dir = dirFromLatLon(lat, lon);
      const obj = this.add("snowman", dir, { facing: firePoint });
      this.colliders.push({ pos: obj.position.clone(), radius: 0.45 });
      this.reserve(dir, 1);
    }

    this.scatter("tree", 110, 0.55, 1.6, (o) => o.scale.setScalar(0.8 + this.rand() * 0.7));
    this.scatter("rock", 26, 0.7, 1.2, (o) => o.scale.setScalar(0.6 + this.rand() * 0.9));
    this.scatter("bush", 30, 0, 1.0, (o) => o.scale.setScalar(0.7 + this.rand() * 0.5));

    // Stick piles: firewood. Some close to camp so the first night is survivable.
    const stickDirs = [dirFromLatLon(64, -10), dirFromLatLon(55, 12), dirFromLatLon(68, 5)];
    for (let i = 0; i < 11; i++) stickDirs.push(this.freeDir(0.8));
    for (const dir of stickDirs) {
      const obj = this.add("sticks", dir, { yaw: this.rand() * 6, sink: 0.02 });
      this.reserve(dir, 0.8);
      this.sticks.push({ obj, pos: obj.position.clone(), respawnAt: 0 });
    }
  }

  showCabin(): void {
    if (this.cabin.obj.visible) return;
    this.cabin.obj.visible = true;
    this.colliders.push({ pos: this.cabin.obj.position.clone(), radius: 2.0 });
  }

  private add(name: ModelName, dir: THREE.Vector3, opts: { facing?: THREE.Vector3; yaw?: number; sink?: number }): THREE.Group {
    const obj = model(name);
    this.planet.place(obj, dir, opts);
    this.scene.add(obj);
    return obj;
  }

  /** A solid building with a collider and an interaction point in front of its door. */
  private building(
    name: ModelName,
    dir: THREE.Vector3,
    radius: number,
    opts: { facing: THREE.Vector3; interactAt?: number },
  ): Spot {
    const obj = this.add(name, dir, { facing: opts.facing, sink: 0.15 });
    obj.updateMatrixWorld(true);
    this.colliders.push({ pos: obj.position.clone(), radius });
    this.reserve(dir, radius + 2.5);
    const pos = obj.localToWorld(new THREE.Vector3(0, 0, opts.interactAt ?? radius + 0.6));
    return { obj, pos };
  }

  private reserve(dir: THREE.Vector3, units: number): void {
    this.reserved.push({ dir: dir.clone().normalize(), angle: units / PLANET_RADIUS });
  }

  private isFree(dir: THREE.Vector3, units: number): boolean {
    const a = units / PLANET_RADIUS;
    return this.reserved.every((r) => dir.angleTo(r.dir) > r.angle + a);
  }

  private freeDir(units: number): THREE.Vector3 {
    for (let tries = 0; tries < 200; tries++) {
      const d = new THREE.Vector3(this.rand() * 2 - 1, this.rand() * 2 - 1, this.rand() * 2 - 1);
      if (d.lengthSq() > 1 || d.lengthSq() < 0.01) continue;
      d.normalize();
      if (this.isFree(d, units)) return d;
    }
    return new THREE.Vector3(0, -1, 0);
  }

  private scatter(name: ModelName, count: number, collide: number, spacing: number, vary: (o: THREE.Object3D) => void): void {
    for (let i = 0; i < count; i++) {
      const dir = this.freeDir(spacing);
      const obj = this.add(name, dir, { yaw: this.rand() * Math.PI * 2, sink: 0.12 });
      vary(obj);
      this.reserve(dir, spacing);
      if (collide) this.colliders.push({ pos: obj.position.clone(), radius: collide * obj.scale.x });
    }
  }
}
