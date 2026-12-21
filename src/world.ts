import * as THREE from "three";
import { ModelName, model, tint } from "./assets";
import { PLANET_RADIUS, Planet, anyTangent, dirFromLatLon } from "./planet";
import type { Collider } from "./player";
import { Townsfolk } from "./townsfolk";

export interface Spot {
  obj: THREE.Object3D;
  /** Where Santa stands to interact. */
  pos: THREE.Vector3;
}

export interface House extends Spot {
  family: string;
  /** In front of the door, where Santa sings carols. */
  door: THREE.Vector3;
  /** Game day on which Santa last sang here (once a day per house). */
  sungDay: number;
}

export interface Bin extends Spot {
  readyAt: number;
}

/** Something lying around to pick up that comes back later: firewood, cans. */
export interface Pickup extends Spot {
  respawnAt: number;
}

/** A village and the odd job it offers. */
export interface Village {
  name: string;
  /** The middle of the little square (unit direction). */
  center: THREE.Vector3;
  job: "posters" | "fishing" | "wrapping" | "litter";
  /** The job's sign or workplace, and where to stand to take the job. */
  sign: Spot;
}

/** Odd-job props that the jobs need to find. */
export interface JobSites {
  /** Lampposts in the poster village: where each poster goes and which way it faces. */
  posts: { obj: THREE.Object3D; pos: THREE.Vector3; mount: THREE.Vector3; facing: THREE.Vector3 }[];
  pond: { obj: THREE.Object3D; seat: THREE.Vector3; hole: THREE.Vector3 };
}

export interface Campfire {
  pos: THREE.Vector3;
  flame: THREE.Object3D;
  light: THREE.PointLight;
  reflector: THREE.Object3D;
}

const FAMILIES = [
  "the Frostbottoms", "the Puddingtons", "Granny Mittens", "the Snowcones", "the Gingersnaps",
  "Old Man Icicle", "the Tinselworths", "the Cocoa twins", "the Muffletons", "little Pip",
  "the Marzipans", "Auntie Sleet", "the Nutcrackers", "the Hollyhocks", "Professor Flurry",
  "the Crumpets", "the Yuletons", "Baby Noelle", "the Peppermints", "Mr. Mistletoe",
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
  readonly sticks: Pickup[] = [];
  readonly cans: Pickup[] = [];
  /** Benches to sit and beg on. */
  readonly benches: Spot[] = [];
  readonly bed: Spot;
  readonly fire: Campfire;
  readonly depot: Spot;
  readonly shop: Spot;
  readonly food: Spot;
  readonly recycler: Spot;
  readonly cabin: Spot;
  readonly sleepingBag: THREE.Object3D;
  /** Santa's sleigh, parked at camp once it's bought back (and the reindeer, harnessed up). */
  readonly sleigh: THREE.Object3D;
  readonly reindeer: THREE.Object3D;
  readonly folk: Townsfolk;
  readonly villages: Village[] = [];
  readonly jobs: JobSites = { posts: [], pond: null! };
  readonly spawnDir: THREE.Vector3;

  /** Occupied places (unit direction + angular radius) so scattered props keep clear. */
  private readonly reserved: { dir: THREE.Vector3; angle: number }[] = [];
  private readonly rand = mulberry32(1225);

  constructor(private readonly planet: Planet, private readonly scene: THREE.Scene) {
    scene.add(planet.root);

    // Camp: the cardboard box, a fire, and room for the cabin once it's bought back.
    const camp = dirFromLatLon(60, 0);
    const fireDir = near(camp, 0.6, -3);
    const spawnHint = near(camp, -1.6, -2.6);
    this.reserve(spawnHint, 1.5);
    const firePoint = point(fireDir);

    this.bed = this.building("box_bed", camp, 1.0, { facing: firePoint, interactAt: 1.6 });
    this.sleepingBag = model("sleeping_bag");
    this.sleepingBag.position.set(0, 0.06, 0.05);
    this.sleepingBag.scale.setScalar(0.62);
    this.sleepingBag.visible = false;
    this.bed.obj.add(this.sleepingBag);

    const sleighDir = near(camp, -3.4, 0.8);
    this.sleigh = this.add("sleigh", sleighDir, { facing: point(near(camp, -3.6, 4)) });
    this.reindeer = model("reindeer");
    this.reindeer.scale.setScalar(0.9);
    this.reindeer.position.set(0, 0, 2.0);
    this.sleigh.add(this.reindeer);
    this.sleigh.visible = this.reindeer.visible = false;
    this.reserve(sleighDir, 2.2);

    const fireObj = this.add("campfire", fireDir, { yaw: 0.3 });
    this.colliders.push({ pos: fireObj.position.clone(), radius: 0.6 });
    this.reserve(fireDir, 2);
    const light = new THREE.PointLight("#ff9a3c", 12, 12, 1.6);
    light.position.set(0, 1.0, 0);
    fireObj.add(light);
    // The (not yet bought) reflector stands on the far side of the fire from the box.
    const reflector = fireObj.getObjectByName("Reflector")!;
    const box = fireObj.worldToLocal(this.bed.obj.position.clone());
    reflector.rotation.y = Math.atan2(box.x, box.z);
    reflector.visible = false;
    this.fire = { pos: fireObj.position.clone(), flame: fireObj.getObjectByName("Flame")!, light, reflector };

    this.cabin = this.building("cabin", near(camp, 5, 2), 2.0, { facing: firePoint, interactAt: 2.2 });
    this.cabin.obj.visible = false;
    this.colliders.pop(); // the cabin only collides once it exists; see showCabin()

    // Town, a walk down a woodland trail from camp. Keep the clearing and the trail free.
    const TOWN_AT = [4, -35] as const;
    const town = near(camp, ...TOWN_AT);
    this.reserve(camp, 6);
    for (let t = 0.2; t < 0.85; t += 0.08) this.reserve(near(camp, TOWN_AT[0] * t, TOWN_AT[1] * t), 2.2);
    /** Distance (in east/north units around camp) from the trail. */
    const offTrail = (e: number, n: number) => {
      const [te, tn] = TOWN_AT;
      const t = THREE.MathUtils.clamp((e * te + n * tn) / (te * te + tn * tn), 0, 1);
      return Math.hypot(e - te * t, n - tn * t);
    };
    /** A free spot in the woods ringing the camp clearing, off the trail. */
    const woods = (spacing: number) => (): THREE.Vector3 => {
      for (let tries = 0; tries < 300; tries++) {
        const a = this.rand() * Math.PI * 2;
        const r = 7.5 + Math.sqrt(this.rand()) * 14;
        const e = Math.cos(a) * r;
        const n = Math.sin(a) * r;
        if (offTrail(e, n) < 2.6) continue;
        const d = near(camp, e, n);
        if (this.isFree(d, spacing)) return d;
      }
      return this.freeDir(spacing);
    };
    const square = point(town);
    this.depot = this.building("depot", near(town, -7, 0), 2.0, { facing: square, interactAt: 2.2 });
    this.shop = this.building("pawn_shop", near(town, 7, 1), 2.0, { facing: square, interactAt: 2.2 });
    this.food = this.building("food_stand", near(town, 2, 6), 1.3, { facing: square, interactAt: 1.4 });
    this.recycler = this.building("recycler", near(town, 0, -5), 0.8, { facing: square, interactAt: 1.2 });
    this.bench(near(town, -2.5, 3.5), square);
    this.bench(near(town, 4, -4), square);
    for (const [e, n] of [[-4, -3], [4, 3.5], [-3.5, 4], [0.5, 9]] as const) this.prop("lamp_post", near(town, e, n), 0.15);
    for (const [e, n] of [[3.8, 6.8], [-4.5, 1.8], [2.2, -4.6]] as const) this.bin(near(town, e, n));
    // Strolling elves: a loop round the square that passes both benches.
    const routes: { points: THREE.Vector3[]; count: number }[] = [];
    routes.push({ points: ([[-3, -1], [-1, 2], [2, 3], [4.5, 0], [2, -2.5], [-1, -3]] as const).map(([e, n]) => near(town, e, n)), count: 5 });
    this.reserve(town, 6);
    // A couple of houses on the edge of town for short jobs.
    this.house(near(town, -11, -7), square);
    this.house(near(town, 11, -8), square);

    // Villages scattered around the planet, each a ring of houses around a little square.
    // Each village has one odd job: a reason to make the trip.
    const villages: [number, number, number, string, Village["job"]][] = [
      [8, 72, 5, "Tinsel Hollow", "posters"],
      [-32, -118, 4, "Frostmere", "fishing"],
      [-12, 168, 5, "Ribbon Row", "wrapping"],
      [-68, 25, 4, "Puddle-on-Slush", "litter"],
    ];
    for (const [lat, lon, count, name, job] of villages) {
      const center = dirFromLatLon(lat, lon);
      const middle = point(center);
      const offset = this.rand() * Math.PI * 2;
      for (let i = 0; i < count; i++) {
        const a = offset + (i / count) * Math.PI * 2;
        this.house(near(center, Math.cos(a) * 8, Math.sin(a) * 8), middle);
      }
      // Between two houses, just outside the ring: room for a shed or a pond.
      const gap = offset + (0.5 / count) * Math.PI * 2;
      const outside = near(center, Math.cos(gap) * 13.5, Math.sin(gap) * 13.5);
      let sign: Spot;
      if (job === "wrapping") {
        const shed = this.add("wrap_shed", outside, { facing: middle, sink: 0.05 });
        for (const x of [-1.1, 0, 1.1]) this.colliders.push({ pos: shed.localToWorld(new THREE.Vector3(x, 0, -0.45)), radius: 0.75 });
        this.reserve(outside, 3.2);
        sign = { obj: shed, pos: shed.localToWorld(new THREE.Vector3(0, 0, 1.3)) };
      } else if (job === "fishing") {
        const pond = this.add("ice_pond", outside, { facing: middle, sink: 0.04 });
        this.reserve(outside, 3.6);
        this.jobs.pond = { obj: pond, seat: pond.localToWorld(new THREE.Vector3(0, 0, -1.55)), hole: pond.localToWorld(new THREE.Vector3(0, 0, 0.2)) };
        sign = { obj: pond, pos: this.jobs.pond.seat.clone() };
      } else {
        const at = near(center, -2.8, 2.4);
        const board = this.add("job_sign", at, { facing: middle, sink: 0.05 });
        tint(board, "SignBoard", job === "posters" ? "#f7d9a8" : "#cfe8c4");
        this.colliders.push({ pos: board.position.clone(), radius: 0.35 });
        this.reserve(at, 1);
        sign = { obj: board, pos: board.localToWorld(new THREE.Vector3(0, 0, 1.0)) };
      }
      if (job === "posters") {
        // Lampposts between the houses, to staple LOST CAT posters on.
        for (let i = 0; i < count; i++) {
          const a = gap + (i / count) * Math.PI * 2;
          const dir = near(center, Math.cos(a) * 5.6, Math.sin(a) * 5.6);
          const post = this.add("lamp_post", dir, { facing: middle, sink: 0.05 });
          this.colliders.push({ pos: post.position.clone(), radius: 0.18 });
          this.reserve(dir, 0.6);
          this.jobs.posts.push({
            obj: post,
            pos: post.localToWorld(new THREE.Vector3(0, 0, 0.8)),
            mount: post.localToWorld(new THREE.Vector3(0, 1.45, 0.075)),
            facing: post.localToWorld(new THREE.Vector3(0, 1.45, 2)),
          });
        }
      }
      this.villages.push({ name, center, job, sign });
      this.bench(near(center, 1.5, 1.5), point(near(center, 6, 6)));
      this.prop("lamp_post", near(center, -1.2, 0.8), 0.15);
      this.bin(near(center, 0.2, -2.2));
      const loop: THREE.Vector3[] = [];
      for (let k = 0; k < 8; k++) loop.push(near(center, Math.cos((k / 8) * Math.PI * 2) * 4, Math.sin((k / 8) * Math.PI * 2) * 4));
      routes.push({ points: loop, count: 2 });
      this.reserve(center, 5.5);
    }

    for (let i = 0; i < 7; i++) {
      const dir = i === 0 ? near(camp, -6, -4) : this.freeDir(1.5);
      const obj = this.add("snowman", dir, { facing: firePoint });
      this.colliders.push({ pos: obj.position.clone(), radius: 0.45 });
      this.reserve(dir, 1);
    }

    this.spawnDir = this.clearDir(spawnHint, 0.6);

    // Firewood, some close to camp so the first night is survivable.
    const stickDirs = [near(camp, -3, 2), near(camp, 4, -1), near(camp, 1, 4)];
    const inWoods = woods(0.8);
    for (let i = 0; i < 8; i++) stickDirs.push(inWoods());
    for (let i = 0; i < 22; i++) stickDirs.push(this.freeDir(0.8));
    for (const dir of stickDirs) this.sticks.push(this.pickup("sticks", dir));

    // Cans to recycle: a few around town, the rest anywhere on the planet.
    const canDirs = [near(town, -5, 5), near(town, 6, 4), near(town, -1, -9), near(camp, -5, -7), near(town, 9, -2)];
    for (let i = 0; i < 40; i++) canDirs.push(this.freeDir(0.6));
    for (const dir of canDirs) this.cans.push(this.pickup("can", dir));

    this.folk = new Townsfolk(planet, scene, routes, this.rand);

    // An old bin where the trail leaves the woods: Santa's first pair of "boots".
    this.bin(near(camp, 3.4, -13));

    // Nature, drawn with instancing so a big planet stays fast. The camp sits in dense woods.
    this.scatter("tree", 120, 0.55, 1.25, () => 0.9 + this.rand() * 0.8, woods(1.25));
    this.scatter("bush", 25, 0, 0.9, () => 0.7 + this.rand() * 0.5, woods(0.9));
    this.scatter("tree", 260, 0.55, 1.6, () => 0.8 + this.rand() * 0.7);
    this.scatter("rock", 70, 0.7, 1.2, () => 0.6 + this.rand() * 0.9);
    this.scatter("bush", 80, 0, 1.0, () => 0.7 + this.rand() * 0.5);
  }

  /** Park the sleigh (and the reindeer) at camp, solid once it's there. */
  parkSleigh(sleigh: boolean, reindeer: boolean): void {
    if (sleigh && !this.sleigh.visible) {
      for (const z of [-0.6, 0.6]) this.colliders.push({ pos: this.sleigh.localToWorld(new THREE.Vector3(0, 0, z)), radius: 0.75 });
    }
    if (reindeer && !this.reindeer.visible) this.colliders.push({ pos: this.sleigh.localToWorld(new THREE.Vector3(0, 0, 2.1)), radius: 0.55 });
    this.sleigh.visible = sleigh;
    this.reindeer.visible = sleigh && reindeer;
  }

  showCabin(): void {
    if (this.cabin.obj.visible) return;
    this.cabin.obj.visible = true;
    this.colliders.push({ pos: this.cabin.obj.position.clone(), radius: 2.0 });
  }

  /** `dir`, or the nearest direction around it where a body of `radius` overlaps no collider. */
  private clearDir(dir: THREE.Vector3, radius: number): THREE.Vector3 {
    const fits = (d: THREE.Vector3) => {
      const p = point(d);
      return this.colliders.every((c) => p.distanceTo(c.pos) > c.radius + radius + 0.2);
    };
    if (fits(dir)) return dir.clone();
    for (let ring = 1; ring <= 12; ring++) {
      for (let k = 0; k < 8; k++) {
        const t = (k / 8) * Math.PI * 2;
        const d = near(dir, Math.cos(t) * ring * 0.5, Math.sin(t) * ring * 0.5);
        if (fits(d)) return d;
      }
    }
    return dir.clone();
  }

  private add(name: ModelName, dir: THREE.Vector3, opts: { facing?: THREE.Vector3; yaw?: number; sink?: number }): THREE.Group {
    const obj = model(name);
    this.planet.place(obj, dir, opts);
    this.scene.add(obj);
    obj.updateMatrixWorld(true);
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
    this.colliders.push({ pos: obj.position.clone(), radius });
    this.reserve(dir, radius + 2.5);
    const pos = obj.localToWorld(new THREE.Vector3(0, 0, opts.interactAt ?? radius + 0.6));
    return { obj, pos };
  }

  private house(dir: THREE.Vector3, facing: THREE.Vector3): void {
    const i = this.houses.length;
    const h = this.building("house", dir, 1.8, { facing });
    tint(h.obj, "Wall", WALLS[i % WALLS.length]);
    tint(h.obj, "Roof", ROOFS[(i * 3) % ROOFS.length]);
    this.houses.push({
      obj: h.obj,
      // The mailbox stands at local (1.0, 0, 1.6); deliver from just in front of it.
      pos: h.obj.localToWorld(new THREE.Vector3(1.0, 0, 2.3)),
      door: h.obj.localToWorld(new THREE.Vector3(0, 0, 1.9)),
      family: FAMILIES[i % FAMILIES.length],
      sungDay: 0,
    });
  }

  private bench(dir: THREE.Vector3, facing: THREE.Vector3): void {
    const obj = this.add("bench", dir, { facing, sink: 0.05 });
    this.colliders.push({ pos: obj.localToWorld(new THREE.Vector3(0, 0, -0.1)), radius: 0.4 });
    this.reserve(dir, 1.5);
    this.benches.push({ obj, pos: obj.localToWorld(new THREE.Vector3(0, 0, 1.0)) });
  }

  private bin(dir: THREE.Vector3): void {
    const obj = this.add("bin", dir, { yaw: this.rand() * 6 });
    this.colliders.push({ pos: obj.position.clone(), radius: 0.35 });
    this.reserve(dir, 0.8);
    this.bins.push({ obj, pos: obj.position.clone(), readyAt: 0 });
  }

  private prop(name: ModelName, dir: THREE.Vector3, radius: number): void {
    const obj = this.add(name, dir, { yaw: this.rand() * 6, sink: 0.05 });
    this.colliders.push({ pos: obj.position.clone(), radius });
    this.reserve(dir, 0.6);
  }

  private pickup(name: ModelName, dir: THREE.Vector3): Pickup {
    const obj = this.add(name, dir, { yaw: this.rand() * 6, sink: 0.02 });
    this.reserve(dir, 0.6);
    return { obj, pos: obj.position.clone(), respawnAt: 0 };
  }

  private reserve(dir: THREE.Vector3, units: number): void {
    this.reserved.push({ dir: dir.clone().normalize(), angle: units / PLANET_RADIUS });
  }

  private isFree(dir: THREE.Vector3, units: number): boolean {
    const a = units / PLANET_RADIUS;
    return this.reserved.every((r) => dir.angleTo(r.dir) > r.angle + a);
  }

  private freeDir(units: number): THREE.Vector3 {
    for (let tries = 0; tries < 300; tries++) {
      const d = new THREE.Vector3(this.rand() * 2 - 1, this.rand() * 2 - 1, this.rand() * 2 - 1);
      if (d.lengthSq() > 1 || d.lengthSq() < 0.01) continue;
      d.normalize();
      if (this.isFree(d, units)) return d;
    }
    return new THREE.Vector3(0, -1, 0);
  }

  /** Scatter many copies of a model as GPU instances (one draw call per part). */
  private scatter(
    name: ModelName,
    count: number,
    collide: number,
    spacing: number,
    scale: () => number,
    pick: () => THREE.Vector3 = () => this.freeDir(spacing),
  ): void {
    const placements: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const dir = pick();
      this.planet.place(dummy, dir, { yaw: this.rand() * Math.PI * 2, sink: 0.12 });
      const s = scale();
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      placements.push(dummy.matrix.clone());
      this.reserve(dir, spacing);
      if (collide) this.colliders.push({ pos: dummy.position.clone(), radius: collide * s });
    }
    const template = model(name);
    template.updateMatrixWorld(true);
    const m = new THREE.Matrix4();
    template.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const inst = new THREE.InstancedMesh(mesh.geometry, mesh.material, placements.length);
      placements.forEach((p, i) => inst.setMatrixAt(i, m.multiplyMatrices(p, mesh.matrixWorld)));
      inst.castShadow = true;
      inst.receiveShadow = true;
      inst.computeBoundingSphere();
      this.scene.add(inst);
    });
  }
}

/** World point on the nominal surface for a direction. */
function point(dir: THREE.Vector3): THREE.Vector3 {
  return dir.clone().normalize().multiplyScalar(PLANET_RADIUS);
}

/** The direction `east`/`north` world units away from `dir` along the surface. */
export function near(dir: THREE.Vector3, east: number, north: number): THREE.Vector3 {
  const up = dir.clone().normalize();
  const e = anyTangent(up);
  const n = new THREE.Vector3().crossVectors(up, e).normalize();
  return up
    .addScaledVector(e, east / PLANET_RADIUS)
    .addScaledVector(n, north / PLANET_RADIUS)
    .normalize();
}
