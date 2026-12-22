// Chunky low-poly tinkerer with a little walk cycle.
import * as THREE from 'three';
import { mat } from './models';

function part(geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

/** A limb that swings around a pivot at its top. */
function limb(w: number, h: number, color: number, x: number, y: number) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  pivot.add(part(new THREE.BoxGeometry(w, h, w), color, 0, -h / 2, 0));
  return pivot;
}

export class Character {
  group = new THREE.Group();
  private body = new THREE.Group();
  private armL: THREE.Group;
  private armR: THREE.Group;
  private legL: THREE.Group;
  private legR: THREE.Group;
  private phase = 0;

  constructor(color: number) {
    const overalls = new THREE.Color(color).multiplyScalar(0.55).getHex();
    const skin = 0xf1c27d;
    this.body.add(part(new THREE.CylinderGeometry(0.3, 0.34, 0.55, 6), color, 0, 0.72, 0));
    this.body.add(part(new THREE.CylinderGeometry(0.345, 0.35, 0.18, 6), overalls, 0, 0.5, 0));
    const head = new THREE.Group();
    head.position.set(0, 1.18, 0);
    head.add(part(new THREE.IcosahedronGeometry(0.27, 0), skin));
    head.add(part(new THREE.BoxGeometry(0.06, 0.08, 0.04), 0x222222, -0.09, 0.03, 0.24));
    head.add(part(new THREE.BoxGeometry(0.06, 0.08, 0.04), 0x222222, 0.09, 0.03, 0.24));
    head.add(part(new THREE.IcosahedronGeometry(0.06, 0), 0xe0a370, 0, -0.04, 0.27));
    // Cap with a brim.
    head.add(part(new THREE.CylinderGeometry(0.22, 0.27, 0.16, 6), color, 0, 0.2, 0));
    head.add(part(new THREE.BoxGeometry(0.32, 0.04, 0.22), color, 0, 0.13, 0.2));
    this.body.add(head);
    this.armL = limb(0.13, 0.45, color, -0.38, 0.95);
    this.armR = limb(0.13, 0.45, color, 0.38, 0.95);
    this.armL.children[0].add(part(new THREE.IcosahedronGeometry(0.08, 0), skin, 0, -0.25, 0));
    this.armR.children[0].add(part(new THREE.IcosahedronGeometry(0.08, 0), skin, 0, -0.25, 0));
    this.legL = limb(0.15, 0.42, overalls, -0.14, 0.44);
    this.legR = limb(0.15, 0.42, overalls, 0.14, 0.44);
    this.body.add(this.armL, this.armR, this.legL, this.legR);
    this.group.add(this.body);
  }

  /** speed: horizontal m/s. */
  animate(dt: number, speed: number, air: boolean, holding: boolean, taut: boolean) {
    this.phase += dt * (4 + speed * 2.2);
    const swing = Math.min(speed / 5, 1) * 0.8;
    const s = Math.sin(this.phase);
    if (air) {
      this.legL.rotation.x = -0.6;
      this.legR.rotation.x = 0.3;
    } else {
      this.legL.rotation.x = s * swing;
      this.legR.rotation.x = -s * swing;
    }
    if (holding) {
      // Both arms forward, gripping; leaning back when the line is taut.
      this.armL.rotation.x = this.armR.rotation.x = -1.25 + (taut ? 0.35 : Math.sin(this.phase * 2) * 0.05);
      this.armL.rotation.z = 0.25;
      this.armR.rotation.z = -0.25;
    } else {
      this.armL.rotation.x = -s * swing;
      this.armR.rotation.x = s * swing;
      this.armL.rotation.z = this.armR.rotation.z = 0;
      if (air) this.armL.rotation.z = this.armR.rotation.z = 0;
    }
    this.body.rotation.x = taut ? -0.25 : speed > 0.5 ? 0.08 : 0;
    this.body.position.y = air ? 0 : Math.abs(Math.cos(this.phase)) * 0.06 * Math.min(speed, 1);
  }

  /** Where a held plug sits, in world space. */
  handPos(out: THREE.Vector3) {
    return this.group.localToWorld(out.set(0, 0.82, 0.4));
  }
}
