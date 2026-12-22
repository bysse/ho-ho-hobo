import * as THREE from 'three';
import { CSS2DObject, CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { sfx } from './audio';
import { Character } from './character';
import { LineMesh } from './lines';
import { MachineView, Puffs, mat } from './models';
import { Net } from './net';
import {
  CableView,
  Defs,
  Machine,
  PlayerView,
  PortRef,
  REACH,
  Resource,
  ServerMsg,
  SimResult,
  World,
  portWorldPos,
} from './protocol';

const ICON: Record<Resource, string> = { power: '⚡', water: '💧', steam: '♨️' };
const hex = (c: number) => `#${c.toString(16).padStart(6, '0')}`;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

// Movement tuning.
const RADIUS = 0.38;
const WALK = 5;
const RUN = 7.5;
const CARRY = 4.2;
const GRAVITY = 24;
const JUMP = 8;
const STEP = 0.35;

type Target =
  | { kind: 'grab'; cable: string; end: number; text: string }
  | { kind: 'plug'; socket: PortRef; text: string; ok: boolean }
  | { kind: 'drop'; text: string }
  | null;

/** A solid thing to bump into: an axis-aligned box or a cylinder, with a top you can stand on. */
type Solid =
  | { box: true; x: number; z: number; hw: number; hd: number; top: number }
  | { box: false; x: number; z: number; r: number; top: number };

interface Remote {
  view: PlayerView;
  char: Character;
  target: THREE.Vector3;
  speed: number;
}

export class Game {
  private renderer = new THREE.WebGLRenderer({ antialias: true });
  private labels = new CSS2DRenderer();
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(60, 1, 0.1, 300);
  private clock = new THREE.Clock();
  private puffs: Puffs;

  private machines = new Map<string, MachineView>();
  private goalTags = new Map<string, HTMLDivElement>();
  private solids: Solid[] = [];
  /** Meshes the camera shouldn't pass through. */
  private camBlockers: THREE.Object3D[] = [];
  private camRay = new THREE.Raycaster();
  private lines = new Map<string, LineMesh>();
  private plugs = new Map<string, THREE.Group>();
  private remotes = new Map<string, Remote>();

  // Local player.
  private me: Character;
  private pos = new THREE.Vector3();
  private vel = new THREE.Vector3();
  private grounded = true;
  private facing = Math.PI;
  private camYaw = 0;
  private camPitch = 0.45;
  private camDist = 7;
  private keys = new Set<string>();
  private jumpQueued = false;
  private taut = false;
  private lastPose = 0;
  private target: Target = null;
  private wasHolding = false;

  private players: PlayerView[];
  private cables: CableView[];

  constructor(
    private net: Net,
    private you: string,
    private room: string,
    private defs: Defs,
    private world: World,
    players: PlayerView[],
    cables: CableView[],
    private sim: SimResult,
  ) {
    this.players = players;
    this.cables = cables;
    const app = $('app');
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    app.appendChild(this.renderer.domElement);
    this.labels.domElement.className = 'label-layer';
    app.appendChild(this.labels.domElement);
    this.scene.background = new THREE.Color(0xbfd7ea);
    this.scene.fog = new THREE.Fog(0xbfd7ea, 45, 110);
    this.puffs = new Puffs(this.scene);

    const mine = players.find((p) => p.id === you)!;
    this.me = new Character(mine.color);
    this.pos.set(...mine.p);
    this.facing = mine.yaw;
    this.camYaw = mine.yaw + Math.PI;
    this.scene.add(this.me.group);

    this.buildWorld();
    this.bindInput();
    this.bindHud();
    addEventListener('resize', () => this.resize());
    this.resize();

    net.onMessage = (m) => this.onMessage(m);
    net.onClose = () => this.toast('Disconnected. Reload to rejoin.', 'error', 60000);
    this.syncRemotes();
    this.syncCables();
    this.updateHud();
    this.renderer.setAnimationLoop(() => this.frame());
    // Debug/test handle.
    (window as unknown as { hotswap: unknown }).hotswap = this;
  }

  // ---------- world ----------

  private buildWorld() {
    this.scene.add(new THREE.HemisphereLight(0xfdf6e9, 0x6b8f71, 1.5));
    const sun = new THREE.DirectionalLight(0xfff4e0, 2.4);
    sun.position.set(14, 26, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 80 });
    sun.shadow.bias = -0.0006;
    this.scene.add(sun);

    const [hx, hz] = this.world.half;
    // Grassy low-poly ground with gentle bumps outside the yard.
    const g = new THREE.PlaneGeometry(220, 220, 44, 44);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const rnd = mulberry(3);
    for (let i = 0; i < p.count; i++) {
      const out = Math.max(Math.abs(p.getX(i)) - hx - 2, Math.abs(p.getZ(i)) - hz - 2, 0);
      p.setY(i, -0.02 + Math.min(out * 0.15, 3) * rnd());
    }
    g.computeVertexNormals();
    const ground = new THREE.Mesh(g, mat(0x8fbf7f));
    ground.receiveShadow = true;
    this.scene.add(ground);
    const yard = new THREE.Mesh(new THREE.BoxGeometry(hx * 2, 0.04, hz * 2), mat(0xd9c9a3));
    yard.receiveShadow = true;
    this.scene.add(yard);

    const add = (m: THREE.Mesh) => {
      m.castShadow = m.receiveShadow = true;
      this.scene.add(m);
      this.camBlockers.push(m);
      return m;
    };
    for (const o of this.world.obstacles) {
      if (o.kind === 'post') {
        add(new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r * 1.1, o.h, 6), mat(0x6c584c))).position.set(o.x, o.h / 2, o.z);
        add(new THREE.Mesh(new THREE.CylinderGeometry(o.r * 1.4, o.r * 1.4, 0.12, 6), mat(0x463f3a))).position.set(o.x, o.h, o.z);
        this.solids.push({ box: false, x: o.x, z: o.z, r: o.r, top: o.h });
        continue;
      }
      const colors = { fence: 0xb08968, wall: 0x9aa5b1, shed: 0xd4a373, crate: 0xc08552 };
      add(new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.d), mat(colors[o.look]))).position.set(o.x, o.h / 2, o.z);
      if (o.look === 'shed') {
        const diag = Math.hypot(o.w, o.d);
        const roof = add(new THREE.Mesh(new THREE.ConeGeometry(diag / 2 + 0.3, 1.4, 4), mat(0xb23a48)));
        roof.position.set(o.x, o.h + 0.7, o.z);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set((o.w / diag) * 1.41, 1, (o.d / diag) * 1.41);
        add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.6, 1.0), mat(0x6f4e37))).position.set(o.x - o.w / 2 - 0.02, 0.8, o.z);
      } else if (o.look === 'crate') {
        add(new THREE.Mesh(new THREE.BoxGeometry(o.w * 1.02, 0.12, o.d * 1.02), mat(0x8b5e34))).position.set(o.x, o.h - 0.06, o.z);
      } else if (o.look === 'wall') {
        add(new THREE.Mesh(new THREE.BoxGeometry(o.w + 0.1, 0.15, o.d + 0.1), mat(0x6c757d))).position.set(o.x, o.h, o.z);
      } else {
        add(new THREE.Mesh(new THREE.BoxGeometry(o.w + 0.05, 0.1, o.d + 0.05), mat(0x7f5539))).position.set(o.x, o.h, o.z);
      }
      this.solids.push({ box: true, x: o.x, z: o.z, hw: o.w / 2, hd: o.d / 2, top: o.h });
    }

    for (const m of this.world.machines) {
      const def = this.defs.machines[m.kind];
      const v = new MachineView(m.id, def, this.defs, false, this.puffs.spawn);
      v.group.position.set(m.x, 0, m.z);
      v.group.rotation.y = (m.rot * Math.PI) / 2;
      this.scene.add(v.group);
      this.camBlockers.push(...v.bodies);
      this.machines.set(m.id, v);
      const [w, h, d] = def.size;
      const [ww, dd] = m.rot % 2 ? [d, w] : [w, d];
      this.solids.push({ box: true, x: m.x, z: m.z, hw: ww / 2, hd: dd / 2, top: h });
      if (def.behavior === 'goal') {
        const el = document.createElement('div');
        el.className = 'goaltag';
        const obj = new CSS2DObject(el);
        obj.position.set(0, h + 0.8, 0);
        v.group.add(obj);
        this.goalTags.set(m.id, el);
      }
    }

    // Scenery beyond the fence.
    for (let i = 0; i < 60; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 24 + rnd() * 40;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = Math.min(Math.max(Math.abs(x) - hx - 2, Math.abs(z) - hz - 2, 0) * 0.15, 3) * 0.5;
      const h = 2.5 + rnd() * 3;
      const tree = new THREE.Group();
      tree.add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 1, 5), mat(0x6f4e37)).translateY(0.5));
      tree.add(new THREE.Mesh(new THREE.ConeGeometry(1 + rnd() * 0.6, h, 6), mat(rnd() < 0.5 ? 0x52b788 : 0x40916c)).translateY(1 + h / 2));
      tree.position.set(x, y, z);
      tree.traverse((o) => (o.castShadow = true));
      this.scene.add(tree);
    }
  }

  private resize() {
    this.renderer.setSize(innerWidth, innerHeight);
    this.labels.setSize(innerWidth, innerHeight);
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  // ---------- network ----------

  private onMessage(m: ServerMsg) {
    switch (m.t) {
      case 'snap': {
        const plugged = (cs: CableView[]) => cs.flatMap((c) => c.ends).filter((e) => e.state === 'plugged').length;
        const before = plugged(this.cables);
        const playersBefore = this.players.length;
        this.players = m.players;
        this.cables = m.cables;
        if (m.sim) this.sim = m.sim;
        const after = plugged(this.cables);
        if (after > before) sfx.plug();
        else if (after < before) sfx.unplug();
        this.syncRemotes();
        this.syncCables();
        if (m.sim || before !== after || playersBefore !== this.players.length) this.updateHud();
        break;
      }
      case 'event':
        if (m.kind === 'pop') sfx.snap();
        if (m.kind === 'solved') sfx.solved();
        this.toast(m.text, m.kind === 'solved' ? 'good' : m.kind === 'pop' ? 'error' : '');
        break;
      case 'error':
        sfx.error();
        this.toast(m.text, 'error');
        break;
      case 'welcome':
        break;
    }
  }

  private holding(): { cable: CableView; end: number } | null {
    const h = this.players.find((p) => p.id === this.you)?.holding;
    const cable = h && this.cables.find((c) => c.id === h.cable);
    return h && cable ? { cable, end: h.end } : null;
  }

  // ---------- state -> scene ----------

  private syncRemotes() {
    for (const [id, r] of this.remotes)
      if (!this.players.some((p) => p.id === id)) {
        this.scene.remove(r.char.group);
        r.char.group.traverse((o) => o instanceof CSS2DObject && o.removeFromParent());
        this.remotes.delete(id);
      }
    for (const p of this.players) {
      if (p.id === this.you) continue;
      let r = this.remotes.get(p.id);
      if (!r) {
        const char = new Character(p.color);
        char.group.position.set(...p.p);
        const el = document.createElement('div');
        el.className = 'nametag';
        el.textContent = p.name;
        el.style.background = hex(p.color);
        const tag = new CSS2DObject(el);
        tag.position.y = 1.9;
        char.group.add(tag);
        this.scene.add(char.group);
        r = { view: p, char, target: new THREE.Vector3(...p.p), speed: 0 };
        this.remotes.set(p.id, r);
      }
      r.view = p;
      r.target.set(...p.p);
    }
  }

  private syncCables() {
    for (const c of this.cables) {
      if (!this.lines.has(c.id)) {
        const info = this.defs.resources[c.res];
        this.lines.set(c.id, new LineMesh(this.scene, info.color, info.radius));
        for (const e of [0, 1]) {
          const plug = makePlug(info.color, info.line === 'hose');
          this.scene.add(plug);
          this.plugs.set(`${c.id}:${e}`, plug);
        }
      }
      // Something flows only when the line connects an output to an input.
      const outEnd = c.ends.find((e) => e.state === 'plugged' && this.portDir(e) === 'out');
      const inEnd = c.ends.find((e) => e.state === 'plugged' && this.portDir(e) === 'in');
      this.lines.get(c.id)!.flow = outEnd && inEnd ? this.sim.flow[`${outEnd.m}:${outEnd.p}`] ?? 0 : 0;
    }
  }

  private portDir(e: { m?: string; p?: string }) {
    const m = this.world.machines.find((mm) => mm.id === e.m);
    return m && this.defs.machines[m.kind].ports.find((p) => p.id === e.p)?.dir;
  }

  /** Where an end is drawn: in the holder's hands (smooth, local), else where the server says. */
  private endPos(c: CableView, e: number, out = new THREE.Vector3()): THREE.Vector3 {
    const end = c.ends[e];
    if (end.state === 'held') {
      const ch = end.by === this.you ? this.me : this.remotes.get(end.by!)?.char;
      if (ch) return ch.handPos(out);
    }
    return out.set(...end.pos);
  }

  // ---------- input ----------

  private bindInput() {
    const el = this.renderer.domElement;
    el.addEventListener('click', () => {
      if (document.pointerLockElement !== el) el.requestPointerLock();
      else this.act();
    });
    document.addEventListener('pointerlockchange', () => {
      $('lockhint').hidden = document.pointerLockElement === el;
    });
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== el) return;
      this.camYaw -= e.movementX * 0.0025;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch + e.movementY * 0.0025, -0.1, 1.25);
    });
    el.addEventListener('wheel', (e) => {
      this.camDist = THREE.MathUtils.clamp(this.camDist + Math.sign(e.deltaY) * 0.8, 3, 14);
    });
    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return;
      this.keys.add(e.code);
      if (e.code === 'Space') {
        this.jumpQueued = true;
        e.preventDefault();
      }
      if (e.code === 'KeyE' && !e.repeat) this.act();
      if (e.code === 'KeyQ' && !e.repeat && this.holding()) this.net.send({ t: 'drop' });
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
  }

  private act() {
    const t = this.target;
    if (!t) return;
    if (t.kind === 'grab') this.net.send({ t: 'grab', cable: t.cable, end: t.end });
    else if (t.kind === 'plug' && t.ok) this.net.send({ t: 'plug', m: t.socket.m, p: t.socket.p });
    else if (t.kind === 'plug') {
      sfx.error();
      this.toast(t.text, 'error');
    } else if (t.kind === 'drop') this.net.send({ t: 'drop' });
  }

  /** Picks what E would do right now. */
  private findTarget(): Target {
    const me = new THREE.Vector2(this.pos.x, this.pos.z);
    const held = this.holding();
    if (held) {
      const res = held.cable.res;
      const other = held.cable.ends[1 - held.end];
      const otherDir = other.state === 'plugged' ? this.portDir(other) : undefined;
      let best: { d: number; m: Machine; port: string; dir: 'in' | 'out' } | null = null;
      for (const m of this.world.machines) {
        for (const p of this.defs.machines[m.kind].ports) {
          if (p.res !== res) continue;
          const [x, , z] = portWorldPos(this.defs, m, p.id);
          const d = me.distanceTo(new THREE.Vector2(x, z));
          const taken = this.cables.some((c) => c.ends.some((e) => e.state === 'plugged' && e.m === m.id && e.p === p.id));
          if (d < REACH && !taken && (!best || d < best.d)) best = { d, m, port: p.id, dir: p.dir };
        }
      }
      if (best) {
        const name = this.defs.machines[best.m.kind].name;
        let why = '';
        if (other.state === 'plugged' && other.m === best.m.id) why = "can't plug a machine into itself";
        else if (otherDir === best.dir) why = `the other end is already in an ${best.dir}put`;
        const label = `${ICON[res]} ${this.defs.resources[res].label} ${best.dir === 'in' ? 'in' : 'out'}`;
        const socket = { m: best.m.id, p: best.port };
        return why
          ? { kind: 'plug', socket, ok: false, text: `${name} ${label}: ${why}` }
          : { kind: 'plug', socket, ok: true, text: `Plug into ${name} (${label})` };
      }
      return { kind: 'drop', text: `Drop the ${this.defs.resources[res].line}` };
    }
    let best: { d: number; c: CableView; e: number } | null = null;
    for (const c of this.cables)
      for (const e of [0, 1]) {
        const end = c.ends[e];
        if (end.state === 'held') continue;
        const d = me.distanceTo(new THREE.Vector2(end.pos[0], end.pos[2]));
        if (d < REACH && (!best || d < best.d)) best = { d, c, e };
      }
    if (!best) return null;
    const info = this.defs.resources[best.c.res];
    const verb = best.c.ends[best.e].state === 'plugged' ? 'Unplug' : 'Pick up';
    return { kind: 'grab', cable: best.c.id, end: best.e, text: `${verb} the ${info.label.toLowerCase()} ${info.line} (${best.c.length} m)` };
  }

  // ---------- per frame ----------

  private frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    this.move(dt);
    this.updateCamera();

    const holding = !!this.holding();
    if (holding !== this.wasHolding) {
      this.wasHolding = holding;
      if (holding) sfx.grab();
    }

    this.target = this.findTarget();
    this.updatePrompt();

    for (const [id, v] of this.machines) {
      v.update(dt, t, !!this.sim.active[id]);
      const hl = this.target?.kind === 'plug' && this.target.socket.m === id ? this.target.socket.p : null;
      v.setPortHighlight(hl);
    }

    for (const r of this.remotes.values()) {
      const before = r.char.group.position.clone();
      r.char.group.position.lerp(r.target, 1 - Math.exp(-dt * 14));
      const moved = before.distanceTo(r.char.group.position) / Math.max(dt, 1e-3);
      r.speed += (moved - r.speed) * Math.min(1, dt * 8);
      r.char.group.rotation.y = lerpAngle(r.char.group.rotation.y, r.view.yaw, 1 - Math.exp(-dt * 12));
      r.char.animate(dt, r.view.moving ? Math.min(r.speed, RUN) : 0, r.view.air, !!r.view.holding, false);
    }

    this.drawCables(t);
    this.puffs.update(dt);
    this.renderer.render(this.scene, this.camera);
    this.labels.render(this.scene, this.camera);

    if (t - this.lastPose > 0.05) {
      this.lastPose = t;
      const r2 = (v: number) => Math.round(v * 100) / 100;
      this.net.send({
        t: 'pose',
        p: [r2(this.pos.x), r2(this.pos.y), r2(this.pos.z)],
        yaw: r2(this.facing),
        moving: Math.hypot(this.vel.x, this.vel.z) > 0.4,
        air: !this.grounded,
      });
    }
  }

  private move(dt: number) {
    const k = this.keys;
    const ax = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    const az = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    // Camera-relative: forward is where the camera looks, flattened.
    const fwd = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const wish = fwd.multiplyScalar(az).add(right.multiplyScalar(ax));
    if (wish.lengthSq() > 1) wish.normalize();
    const held = this.holding();
    const running = k.has('ShiftLeft') || k.has('ShiftRight');
    const speed = held ? (held.cable.res === 'power' ? CARRY : CARRY * 0.85) : running ? RUN : WALK;
    const accel = this.grounded ? 14 : 4;
    this.vel.x += (wish.x * speed - this.vel.x) * (1 - Math.exp(-dt * accel));
    this.vel.z += (wish.z * speed - this.vel.z) * (1 - Math.exp(-dt * accel));
    if (wish.lengthSq() > 0.01) this.facing = lerpAngle(this.facing, Math.atan2(wish.x, wish.z), 1 - Math.exp(-dt * 14));

    if (this.jumpQueued && this.grounded) {
      this.vel.y = JUMP;
      this.grounded = false;
      sfx.jump();
    }
    this.jumpQueued = false;
    this.vel.y -= GRAVITY * dt;

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.collide();
    this.constrainToCable(held);

    // Vertical: land on the ground or on top of something.
    const floor = this.floorHeight();
    this.pos.y += this.vel.y * dt;
    if (this.pos.y <= floor) {
      if (!this.grounded && this.vel.y < -6) sfx.land();
      this.pos.y = floor;
      this.vel.y = 0;
      this.grounded = true;
    } else if (this.pos.y > floor + 0.05) {
      this.grounded = false;
    }

    this.me.group.position.copy(this.pos);
    this.me.group.rotation.y = this.facing;
    this.me.animate(dt, Math.hypot(this.vel.x, this.vel.z), !this.grounded, !!held, this.taut);
  }

  /** Pushes the player out of anything they're inside, unless they're on top of it. */
  private collide() {
    for (let iter = 0; iter < 2; iter++)
      for (const s of this.solids) {
        if (this.pos.y >= s.top - STEP) continue;
        if (s.box) {
          const cx = THREE.MathUtils.clamp(this.pos.x, s.x - s.hw, s.x + s.hw);
          const cz = THREE.MathUtils.clamp(this.pos.z, s.z - s.hd, s.z + s.hd);
          const dx = this.pos.x - cx;
          const dz = this.pos.z - cz;
          const d = Math.hypot(dx, dz);
          if (d >= RADIUS) continue;
          if (d < 1e-6) {
            // Center inside the box: push out along the shallowest axis.
            const px = s.hw - Math.abs(this.pos.x - s.x);
            const pz = s.hd - Math.abs(this.pos.z - s.z);
            if (px < pz) this.pos.x = s.x + Math.sign(this.pos.x - s.x || 1) * (s.hw + RADIUS);
            else this.pos.z = s.z + Math.sign(this.pos.z - s.z || 1) * (s.hd + RADIUS);
          } else {
            this.pos.x = cx + (dx / d) * RADIUS;
            this.pos.z = cz + (dz / d) * RADIUS;
          }
        } else {
          const dx = this.pos.x - s.x;
          const dz = this.pos.z - s.z;
          const d = Math.hypot(dx, dz);
          const min = RADIUS + s.r;
          if (d < min && d > 1e-6) {
            this.pos.x = s.x + (dx / d) * min;
            this.pos.z = s.z + (dz / d) * min;
          }
        }
      }
    // Don't walk through other players.
    for (const r of this.remotes.values()) {
      const o = r.char.group.position;
      const dx = this.pos.x - o.x;
      const dz = this.pos.z - o.z;
      const d = Math.hypot(dx, dz);
      if (d < RADIUS * 2 && d > 1e-6 && Math.abs(this.pos.y - o.y) < 1.2) {
        this.pos.x = o.x + (dx / d) * RADIUS * 2;
        this.pos.z = o.z + (dz / d) * RADIUS * 2;
      }
    }
  }

  private floorHeight(): number {
    let f = 0;
    for (const s of this.solids) {
      if (this.pos.y < s.top - STEP) continue;
      const over = s.box
        ? Math.abs(this.pos.x - s.x) < s.hw + RADIUS * 0.5 && Math.abs(this.pos.z - s.z) < s.hd + RADIUS * 0.5
        : Math.hypot(this.pos.x - s.x, this.pos.z - s.z) < s.r + RADIUS * 0.5;
      if (over) f = Math.max(f, s.top);
    }
    return f;
  }

  /** The line in your hands has a fixed length: past it, you can't walk any further. */
  private constrainToCable(held: { cable: CableView; end: number } | null) {
    const wasTaut = this.taut;
    this.taut = false;
    if (!held) return;
    const c = held.cable;
    const e = held.end;
    const pivot = c.anchors.length
      ? new THREE.Vector2(...(e === 0 ? c.anchors[0] : c.anchors[c.anchors.length - 1]))
      : new THREE.Vector2(c.ends[1 - e].pos[0], c.ends[1 - e].pos[2]);
    const serverEnd = new THREE.Vector2(c.ends[e].pos[0], c.ends[e].pos[2]);
    const fixed = c.used - serverEnd.distanceTo(pivot);
    const allowed = Math.max(0.5, c.length - fixed);
    const me = new THREE.Vector2(this.pos.x, this.pos.z);
    const d = me.distanceTo(pivot);
    if (d > allowed) {
      const dir = me.clone().sub(pivot).normalize();
      this.pos.x = pivot.x + dir.x * allowed;
      this.pos.z = pivot.y + dir.y * allowed;
    }
    this.taut = d > allowed - 0.2;
    if (this.taut && !wasTaut) sfx.taut();
    const used = fixed + Math.min(d, allowed);
    const info = this.defs.resources[c.res];
    $('meter').hidden = false;
    $('meterlabel').textContent = `${ICON[c.res]} ${info.label} ${info.line}: ${used.toFixed(1)} / ${c.length} m`;
    const fill = $('meterfill');
    fill.style.width = `${Math.min(100, (used / c.length) * 100)}%`;
    fill.style.background = used / c.length > 0.9 ? '#e63946' : hex(info.color);
  }

  private updateCamera() {
    const target = this.pos.clone().add(new THREE.Vector3(0, 1.5, 0));
    const cp = Math.cos(this.camPitch);
    const off = new THREE.Vector3(Math.sin(this.camYaw) * cp, Math.sin(this.camPitch), Math.cos(this.camYaw) * cp);
    // Pull the camera in front of anything between it and the player.
    let dist = this.camDist;
    this.camRay.set(target, off.clone().normalize());
    this.camRay.far = this.camDist;
    const hit = this.camRay.intersectObjects(this.camBlockers, true)[0];
    if (hit) dist = Math.max(1.2, hit.distance - 0.3);
    const cam = target.clone().addScaledVector(off, dist);
    cam.y = Math.max(cam.y, 0.4);
    this.camera.position.lerp(cam, 0.5);
    this.camera.lookAt(target);
  }

  private drawCables(t: number) {
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    for (const c of this.cables) {
      const line = this.lines.get(c.id);
      if (!line) continue;
      this.endPos(c, 0, a);
      this.endPos(c, 1, b);
      const ground = line.radius + 0.03;
      const mid = c.anchors.map(([x, z]) => new THREE.Vector3(x, ground, z));
      // Ends above the ground droop down to it a little way along the line.
      const droop = (from: THREE.Vector3, toward: THREE.Vector3) => {
        if (from.y < 0.3) return [];
        const dir = toward.clone().sub(from).setY(0);
        const len = dir.length();
        if (len < 0.4) return [];
        return [from.clone().addScaledVector(dir.normalize(), Math.min(0.9, len * 0.4)).setY(ground + 0.05)];
      };
      const nextA = mid[0] ?? b;
      const prevB = mid[mid.length - 1] ?? a;
      line.setPoints([a.clone(), ...droop(a, nextA), ...mid, ...droop(b, prevB).reverse(), b.clone()]);
      line.setStrain(c.ends.some((e) => e.state === 'held') ? c.used / c.length : 0);
      line.update(t);
      for (const e of [0, 1]) {
        const plug = this.plugs.get(`${c.id}:${e}`)!;
        const end = c.ends[e];
        plug.visible = end.state !== 'plugged';
        if (!plug.visible) continue;
        plug.position.copy(e === 0 ? a : b);
        const toward = e === 0 ? nextA : prevB;
        plug.lookAt(toward.x, plug.position.y, toward.z);
        plug.rotateY(Math.PI);
        // Loose plugs glint so they're easy to spot.
        const ring = plug.children[plug.children.length - 1];
        ring.visible = end.state === 'loose';
        ring.rotation.z = t * 2;
      }
    }
  }

  // ---------- HUD ----------

  private bindHud() {
    $('hud').hidden = false;
    $('roomcode').textContent = this.room;
    $('copy').onclick = async () => {
      const url = `${location.origin}${location.pathname}?room=${encodeURIComponent(this.room)}`;
      try {
        await navigator.clipboard.writeText(url);
        this.toast('Invite link copied.', 'good');
      } catch {
        this.toast(url);
      }
    };
    $('reset').onclick = () => this.net.send({ t: 'reset' });
    $('area').textContent = this.world.name;
  }

  private updatePrompt() {
    const el = $('prompt');
    const t = this.target;
    el.hidden = !t;
    if (t) {
      el.innerHTML = `<kbd>E</kbd> ${escapeHtml(t.text)}`;
      el.classList.toggle('bad', t.kind === 'plug' && !t.ok);
    }
    if (!this.holding()) $('meter').hidden = true;
  }

  private updateHud() {
    $('goals').innerHTML = this.world.machines
      .filter((m) => this.defs.machines[m.kind].behavior === 'goal')
      .map((m) => {
        const ok = !!this.sim.active[m.id];
        return `<li class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${this.defs.machines[m.kind].name}</li>`;
      })
      .join('');
    $('players').innerHTML = this.players
      .map((p) => `<li><span class="dot" style="background:${hex(p.color)}"></span>${escapeHtml(p.name)}${p.id === this.you ? ' (you)' : ''}</li>`)
      .join('');
    for (const [id, el] of this.goalTags) {
      const m = this.world.machines.find((mm) => mm.id === id)!;
      const def = this.defs.machines[m.kind];
      const met = !!this.sim.active[id];
      el.className = `goaltag${met ? ' met' : ''}`;
      el.textContent =
        (met ? '✓ ' : '') +
        def.ports
          .filter((p) => p.dir === 'in')
          .map((p) => `${ICON[p.res]} ${fmt(this.sim.flow[`${id}:${p.id}`] ?? 0)}/${p.amount}`)
          .join('  ');
    }
  }

  toast(text: string, kind: '' | 'error' | 'good' = '', ms = 3000) {
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = text;
    el.style.animationDuration = `${ms}ms`;
    $('toasts').appendChild(el);
    setTimeout(() => el.remove(), ms);
  }
}

function makePlug(color: number, hose: boolean): THREE.Group {
  const g = new THREE.Group();
  const r = hose ? 0.14 : 0.1;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.2, 0.28, 6), mat(0x343a40));
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r * 0.9, 0.1, 6), mat(color));
  tip.rotation.x = Math.PI / 2;
  tip.position.z = 0.17;
  g.add(tip);
  if (!hose)
    for (const x of [-0.035, 0.035]) {
      const prong = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.1), mat(0xdddddd));
      prong.position.set(x, 0, 0.26);
      g.add(prong);
    }
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.03, 4, 10),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }),
  );
  ring.rotation.x = Math.PI / 2;
  g.add(ring);
  g.traverse((o) => (o.castShadow = true));
  return g;
}

function lerpAngle(a: number, b: number, k: number) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * k;
}

function fmt(n: number) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
