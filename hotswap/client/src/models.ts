// Procedural low-poly machine models. Every machine is built from a few flat-shaded primitives.
import * as THREE from 'three';
import type { MachineDef, PortDef, PortRef, Defs } from './protocol';

const matCache = new Map<string, THREE.MeshStandardMaterial>();
export function mat(color: number, emissive = 0, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  const k = `${color}:${emissive}:${JSON.stringify(opts)}`;
  let m = matCache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, emissive, flatShading: true, roughness: 0.8, metalness: 0.05, ...opts });
    matCache.set(k, m);
  }
  return m;
}

function mesh(geo: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt: number, rb: number, h: number, seg = 6) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ico = (r: number) => new THREE.IcosahedronGeometry(r, 0);

export interface Puffer {
  (pos: THREE.Vector3, color: number, size?: number): void;
}

/** Local outward direction of a port: the dominant horizontal axis of its offset. */
export function portLocalDir(p: PortDef): THREE.Vector3 {
  const [ox, , oz] = p.offset;
  return Math.abs(ox) >= Math.abs(oz) ? new THREE.Vector3(Math.sign(ox), 0, 0) : new THREE.Vector3(0, 0, Math.sign(oz));
}

export class MachineView {
  group = new THREE.Group();
  /** Meshes that count as "the machine" for picking. */
  bodies: THREE.Object3D[] = [];
  /** Invisible, generous pick spheres per port. */
  portHits = new Map<string, THREE.Mesh>();
  portSockets = new Map<string, THREE.Group>();
  vis = new THREE.Vector2();
  private statusLight?: THREE.Mesh;
  private animate: (dt: number, t: number, on: boolean) => void = () => {};
  private puffTimer = 0;
  active = false;

  constructor(
    readonly id: string,
    readonly def: MachineDef,
    defs: Defs,
    fixed: boolean,
    private puff: Puffer,
  ) {
    const [w, h, d] = def.size;
    const c = def.color;
    const g = this.group;
    const add = (o: THREE.Object3D, pick = true) => {
      g.add(o);
      if (pick) this.bodies.push(o);
      return o;
    };

    // Base plate. Bolted machines get a darker plate with visible bolts.
    add(mesh(box(w, 0.2, d), mat(fixed ? 0x4a4e69 : 0x8d99ae), 0, 0.1, 0));
    if (fixed) {
      for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
        add(mesh(cyl(0.07, 0.07, 0.08, 6), mat(0x22223b), (sx * w) / 2.4, 0.22, (sz * d) / 2.4), false);
    }

    switch (def.kind) {
      case 'dynamo': {
        add(mesh(box(0.2, 1.0, 0.2), mat(0x6c757d), 0, 0.7, -0.55));
        add(mesh(box(0.2, 1.0, 0.2), mat(0x6c757d), 0, 0.7, 0.55));
        const wheel = new THREE.Group();
        wheel.position.set(0, 0.85, 0);
        const ring = mesh(new THREE.TorusGeometry(0.55, 0.07, 4, 12), mat(c));
        ring.rotation.y = Math.PI / 2;
        wheel.add(ring);
        for (let i = 0; i < 4; i++) {
          const spoke = mesh(box(0.04, 1.1, 0.04), mat(0xadb5bd));
          spoke.rotation.x = (i * Math.PI) / 4;
          wheel.add(spoke);
        }
        add(wheel);
        const hamster = new THREE.Group();
        hamster.add(mesh(ico(0.2), mat(0xc68b59)));
        hamster.add(mesh(ico(0.12), mat(0xf1dca7), 0.12, 0.05, 0));
        hamster.add(mesh(ico(0.05), mat(0xf4a6a6), 0.04, 0.17, 0.09));
        hamster.add(mesh(ico(0.05), mat(0xf4a6a6), 0.04, 0.17, -0.09));
        hamster.position.set(0, 0.5, 0);
        add(hamster);
        this.animate = (dt, t) => {
          wheel.rotation.z -= dt * 5;
          hamster.position.y = 0.5 + Math.abs(Math.sin(t * 10)) * 0.06;
        };
        break;
      }
      case 'pump': {
        add(mesh(cyl(0.5, 0.55, 1.0, 6), mat(c), 0, 0.7, 0));
        add(mesh(new THREE.SphereGeometry(0.5, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2), mat(c), 0, 1.2, 0));
        const piston = mesh(cyl(0.08, 0.08, 0.6, 5), mat(0xadb5bd), 0, 1.5, 0);
        const cap = mesh(cyl(0.2, 0.2, 0.1, 6), mat(0xe76f51), 0, 1.8, 0);
        add(piston);
        add(cap);
        let burp = 0;
        this.animate = (dt, t, on) => {
          const k = on ? Math.sin(t * 6) * 0.15 : 0;
          piston.position.y = 1.5 + k;
          cap.position.y = 1.8 + k;
          burp -= dt;
          if (on && burp <= 0) {
            burp = 2 + Math.random() * 2;
            this.puff(g.localToWorld(new THREE.Vector3(0, 1.9, 0)), 0x9ee7ff, 0.25);
          }
        };
        break;
      }
      case 'kettle': {
        add(mesh(cyl(0.7, 0.8, 1.1, 8), mat(c, 0, { metalness: 0.3 }), 0, 0.75, 0));
        add(mesh(cyl(0.2, 0.7, 0.35, 8), mat(0x6c757d), 0, 1.47, 0));
        add(mesh(ico(0.12), mat(0x22223b), 0, 1.72, 0));
        const spout = mesh(cyl(0.08, 0.15, 0.7, 5), mat(c), 0.85, 1.2, 0);
        spout.rotation.z = -Math.PI / 3;
        add(spout);
        const flame = mesh(new THREE.ConeGeometry(0.3, 0.3, 5), mat(0xff9f1c, 0xff6b00), 0, 0.2, 0);
        flame.visible = false;
        add(flame, false);
        this.animate = (_dt, t, on) => {
          flame.visible = on;
          flame.scale.y = 1 + Math.sin(t * 20) * 0.2;
          if (on && Math.random() < 0.08) this.puff(g.localToWorld(new THREE.Vector3(1.15, 1.45, 0)), 0xffffff, 0.3);
        };
        break;
      }
      case 'lamp': {
        add(mesh(cyl(0.4, 0.45, 0.15, 6), mat(0x495057), 0, 0.27, 0));
        add(mesh(cyl(0.06, 0.06, 1.4, 5), mat(0x495057), 0, 1.0, 0));
        add(mesh(new THREE.ConeGeometry(0.5, 0.5, 6, 1, true), mat(c, 0, { side: THREE.DoubleSide }), 0, 1.85, 0));
        const bulbOff = mat(0xeeeeee);
        const bulbOn = mat(0xfff3b0, 0xffd60a);
        const bulb = mesh(ico(0.17), bulbOff, 0, 1.65, 0);
        add(bulb);
        const light = new THREE.PointLight(0xffd166, 0, 7, 1.5);
        light.position.set(0, 1.5, 0);
        g.add(light);
        this.animate = (_dt, t, on) => {
          bulb.material = on ? bulbOn : bulbOff;
          light.intensity = on ? 6 + Math.sin(t * 13) * 0.5 : 0;
        };
        break;
      }
      case 'fountain': {
        add(mesh(cyl(1.0, 0.9, 0.5, 8), mat(c), 0, 0.45, 0));
        const water = mesh(cyl(0.85, 0.85, 0.06, 8), mat(0x3da5ff, 0x0b4f8a, { transparent: true, opacity: 0.85 }), 0, 0.5, 0);
        add(water, false);
        const duck = new THREE.Group();
        duck.add(mesh(ico(0.32), mat(0xffd23f)));
        duck.add(mesh(ico(0.2), mat(0xffd23f), 0.22, 0.3, 0));
        const beak = mesh(new THREE.ConeGeometry(0.08, 0.2, 4), mat(0xf77f00), 0.45, 0.28, 0);
        beak.rotation.z = -Math.PI / 2;
        duck.add(beak);
        duck.add(mesh(ico(0.04), mat(0x111111), 0.32, 0.38, 0.12));
        duck.add(mesh(ico(0.04), mat(0x111111), 0.32, 0.38, -0.12));
        duck.position.set(0, 0.95, 0);
        add(duck);
        this.animate = (_dt, t, on) => {
          water.position.y = on ? 0.68 : 0.32;
          duck.position.y = on ? 1.0 + Math.sin(t * 3) * 0.05 : 0.95;
          duck.rotation.y = on ? Math.sin(t * 1.5) * 0.5 : 0;
          if (on && Math.random() < 0.15) this.puff(g.localToWorld(new THREE.Vector3(0, 1.4, 0)), 0x7cc6fe, 0.15);
        };
        break;
      }
      case 'organ': {
        add(mesh(box(2.0, 1.2, 1.2), mat(c), 0, 0.8, 0));
        add(mesh(box(1.6, 0.12, 0.4), mat(0xf8f9fa), 0.0, 1.0, 0.6));
        const tops: THREE.Vector3[] = [];
        [1.0, 1.4, 1.8, 1.5, 1.2, 0.9].forEach((ph, i) => {
          const x = -0.75 + i * 0.3;
          add(mesh(cyl(0.11, 0.11, ph, 6), mat(0xd4a373, 0, { metalness: 0.4 }), x, 1.4 + ph / 2, -0.3));
          tops.push(new THREE.Vector3(x, 1.4 + ph, -0.3));
        });
        this.animate = (_dt, _t, on) => {
          if (on && Math.random() < 0.2) {
            const p = tops[Math.floor(Math.random() * tops.length)];
            this.puff(g.localToWorld(p.clone()), 0xe9ecef, 0.35);
          }
        };
        break;
      }
      default: {
        // Splitters and mergers: a small junction box with a stripe in the resource color.
        const res = def.ports[0].res;
        const rc = defs.resources[res].color;
        add(mesh(box(w * 0.8, 0.4, d * 0.8), mat(c), 0, 0.4, 0));
        add(mesh(box(w * 0.82, 0.08, d * 0.3), mat(rc), 0, 0.5, 0), false);
        const arrow = mesh(new THREE.ConeGeometry(0.12, 0.25, 4), mat(rc), 0.15, 0.68, 0);
        arrow.rotation.z = -Math.PI / 2;
        add(arrow, false);
        void h;
      }
    }

    if (def.behavior === 'converter' || def.behavior === 'goal') {
      this.statusLight = mesh(ico(0.08), mat(0x8b0000), 0, def.size[1] + 0.15, 0);
      if (def.kind === 'lamp') this.statusLight.position.y = 0.45;
      g.add(this.statusLight);
    }

    for (const p of def.ports) this.addPort(p, defs.resources[p.res].color);
  }

  private addPort(p: PortDef, color: number) {
    const sock = new THREE.Group();
    sock.position.set(...p.offset);
    const dir = portLocalDir(p);
    sock.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    sock.add(mesh(cyl(0.17, 0.17, 0.12, 8), mat(0x343a40), 0, -0.05, 0));
    sock.add(mesh(cyl(0.14, 0.14, 0.1, 8), mat(color), 0, 0.05, 0));
    if (p.dir === 'in') {
      sock.add(mesh(cyl(0.08, 0.08, 0.04, 6), mat(0x111111), 0, 0.1, 0));
    } else {
      sock.add(mesh(new THREE.ConeGeometry(0.09, 0.14, 4), mat(0xffffff), 0, 0.16, 0));
    }
    this.group.add(sock);
    this.portSockets.set(p.id, sock);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.33, 6, 4), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(...p.offset);
    hit.userData.port = { m: this.id, p: p.id } satisfies PortRef;
    this.group.add(hit);
    this.portHits.set(p.id, hit);
  }

  setPortHighlight(portId: string | null, mode: 'hover' | 'good' | 'bad' = 'hover') {
    for (const [id, s] of this.portSockets) {
      const on = id === portId;
      s.scale.setScalar(on ? (mode === 'bad' ? 1.0 : 1.4) : 1);
    }
  }

  update(dt: number, t: number, active: boolean) {
    this.active = active;
    if (this.statusLight) this.statusLight.material = active ? mat(0x2ecc71, 0x1e8449) : mat(0x8b0000);
    this.animate(dt, t, active);
    this.puffTimer += dt;
  }
}

/** Little floating puffs (steam, burps, fog). Pooled. */
export class Puffs {
  private pool: { m: THREE.Mesh; life: number; vel: THREE.Vector3 }[] = [];
  private geo = ico(1);
  constructor(private scene: THREE.Scene) {}

  spawn: Puffer = (pos, color, size = 0.3) => {
    let p = this.pool.find((q) => q.life <= 0);
    if (!p) {
      if (this.pool.length > 120) return;
      const m = new THREE.Mesh(this.geo, new THREE.MeshStandardMaterial({ flatShading: true, transparent: true }));
      this.scene.add(m);
      p = { m, life: 0, vel: new THREE.Vector3() };
      this.pool.push(p);
    }
    (p.m.material as THREE.MeshStandardMaterial).color.setHex(color);
    p.m.position.copy(pos);
    p.m.scale.setScalar(size * 0.5);
    p.m.visible = true;
    p.life = 1;
    p.vel.set((Math.random() - 0.5) * 0.4, 0.8 + Math.random() * 0.5, (Math.random() - 0.5) * 0.4);
  };

  update(dt: number) {
    for (const p of this.pool) {
      if (p.life <= 0) continue;
      p.life -= dt * 0.8;
      p.m.position.addScaledVector(p.vel, dt);
      p.m.scale.multiplyScalar(1 + dt * 0.9);
      p.m.rotation.x += dt;
      (p.m.material as THREE.MeshStandardMaterial).opacity = Math.max(0, p.life) * 0.8;
      if (p.life <= 0) p.m.visible = false;
    }
  }
}
