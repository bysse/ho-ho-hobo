import * as THREE from "three";
import { PLANET_RADIUS } from "./planet";
import { JOB_ICONS } from "./oddjobs";
import type { World } from "./world";

/** How far (surface units) from Santa the map reaches to its rim. */
const RANGE = 42;

interface Landmark {
  pos: THREE.Vector3;
  icon: string;
  size: number;
}

/**
 * A round map of the ground around Santa, turned so the camera's view points up. Landmarks are
 * drawn as emoji; the current mission's place gets a pulsing ring, or a pointer on the rim when
 * it is further away.
 */
export class Minimap {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly landmarks: Landmark[] = [];
  private readonly size: number;
  private readonly tmp = new THREE.Vector3();
  private readonly right = new THREE.Vector3();
  private time = 0;

  constructor(
    canvas: HTMLCanvasElement,
    private readonly world: World,
  ) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.size = canvas.clientWidth || 160;
    canvas.width = this.size * dpr;
    canvas.height = this.size * dpr;
    this.ctx = canvas.getContext("2d")!;
    this.ctx.scale(dpr, dpr);

    const add = (pos: THREE.Vector3, icon: string, size = 15) => this.landmarks.push({ pos, icon, size });
    for (const h of world.houses) add(h.obj.position, "🏠", 14);
    add(world.depot.obj.position, "📦", 17);
    add(world.shop.obj.position, "💰", 17);
    add(world.food.obj.position, "☕", 17);
    add(world.recycler.obj.position, "♻️", 15);
    for (const b of world.benches) add(b.obj.position, "🪑", 12);
    add(world.bed.obj.position, "🛏️", 13);
    for (const v of world.villages) add(v.sign.obj.position, JOB_ICONS[v.job], 15);
  }

  /** `cold` (0..1) makes the campfire glow and grow on the map, so the way home is easy to find. */
  draw(dt: number, pos: THREE.Vector3, up: THREE.Vector3, forward: THREE.Vector3, target: THREE.Vector3 | null, cold = 0, extras: { pos: THREE.Vector3; color: string }[] = [], marks: { pos: THREE.Vector3; icon: string }[] = []): void {
    this.time += dt;
    const ctx = this.ctx;
    const s = this.size;
    const c = s / 2;
    const r = c - 3;
    const scale = r / RANGE;
    this.right.crossVectors(forward, up).normalize();

    ctx.clearRect(0, 0, s, s);
    ctx.save();
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(236, 244, 250, 0.88)";
    ctx.fill();
    ctx.clip();

    /** Map coordinates of a world point, and its surface distance from Santa. */
    const project = (q: THREE.Vector3): [number, number, number] => {
      const dist = up.angleTo(this.tmp.copy(q).normalize()) * PLANET_RADIUS;
      this.tmp.copy(q).sub(pos);
      this.tmp.addScaledVector(up, -this.tmp.dot(up));
      const len = this.tmp.length() || 1;
      const x = (this.tmp.dot(this.right) / len) * dist;
      const y = (this.tmp.dot(forward) / len) * dist;
      return [c + x * scale, c - y * scale, dist];
    };

    // The camp clearing and its woods, as a soft green ring.
    const [wx, wy, wd] = project(this.world.bed.obj.position);
    if (wd < RANGE + 25) {
      ctx.beginPath();
      ctx.arc(wx, wy, 21 * scale, 0, Math.PI * 2);
      ctx.arc(wx, wy, 7 * scale, 0, Math.PI * 2, true);
      ctx.fillStyle = "rgba(76, 140, 92, 0.28)";
      ctx.fill();
    }

    // Small things: firewood, cans, strolling elves.
    const dot = (q: THREE.Vector3, color: string, rad: number) => {
      const [x, y, d] = project(q);
      if (d > RANGE) return;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };
    for (const p of this.world.sticks) if (p.obj.visible) dot(p.pos, "#8a5a2b", 2.4);
    for (const p of this.world.cans) if (p.obj.visible) dot(p.pos, "#d8434e", 2.2);
    for (const b of this.world.bins) dot(b.pos, "#6b7685", 2.6);
    for (const w of this.world.folk.walkers) if (w.obj.visible) dot(w.obj.position, "#3f6fb5", 2.4);
    for (const e of extras) dot(e.pos, e.color, 3.2); // odd-job spots: litter, bare lampposts

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fire = this.world.fire;
    const icons: Landmark[] = [...this.landmarks];
    if (this.world.cabin.obj.visible) icons.push({ pos: this.world.cabin.obj.position, icon: "🏡", size: 17 });
    for (const m of marks) icons.push({ pos: m.pos, icon: m.icon, size: 14 }); // favours waiting
    for (const l of icons) {
      const [x, y, d] = project(l.pos);
      if (d > RANGE + 2) continue;
      ctx.font = `${l.size}px sans-serif`;
      ctx.fillText(l.icon, x, y);
    }

    // The campfire is always on the map: pinned to the rim when it's out of range, glowing when Santa is cold.
    {
      const [fx, fy, fd] = project(fire.pos);
      const out = fd > RANGE - 6;
      const a = Math.atan2(fy - c, fx - c);
      const x = out ? c + Math.cos(a) * (r - 11) : fx;
      const y = out ? c + Math.sin(a) * (r - 11) : fy;
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
      if (cold > 0) {
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 10 + cold * (8 + pulse * 6));
        glow.addColorStop(0, `rgba(255, 150, 40, ${0.35 + cold * 0.45})`);
        glow.addColorStop(1, "rgba(255, 150, 40, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = `${Math.round(14 + cold * 6)}px sans-serif`;
      ctx.fillText(fire.flame.visible ? "🔥" : "🪵", x, y);
    }

    // The mission target: a pulsing ring, or a pointer on the rim.
    if (target) {
      const [x, y, d] = project(target);
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 5);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#e8a400";
      if (d < RANGE - 4) {
        ctx.beginPath();
        ctx.arc(x, y, 7 + pulse * 4, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const a = Math.atan2(y - c, x - c);
        ctx.save();
        ctx.translate(c + Math.cos(a) * (r - 9), c + Math.sin(a) * (r - 9));
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-5, -7);
        ctx.lineTo(-5, 7);
        ctx.closePath();
        ctx.fillStyle = `rgba(232, 164, 0, ${0.75 + pulse * 0.25})`;
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();

    // Santa in the middle, looking up the map (the camera's view).
    ctx.font = "16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🎅", c, c);
    ctx.beginPath();
    ctx.moveTo(c, c - 15);
    ctx.lineTo(c - 4, c - 10);
    ctx.lineTo(c + 4, c - 10);
    ctx.closePath();
    ctx.fillStyle = "#d62f3a";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255, 248, 239, 0.95)";
    ctx.stroke();
  }
}
