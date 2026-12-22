// Cables and hoses: a low-poly tube through a list of points, with beads that travel along it
// while something flows.
import * as THREE from 'three';
import { mat } from './models';

export class LineMesh {
  mesh: THREE.Mesh;
  private beads: THREE.Mesh[] = [];
  private curve: THREE.CatmullRomCurve3 | null = null;
  private lastKey = '';
  private material: THREE.MeshStandardMaterial;
  flow = 0;

  constructor(
    private scene: THREE.Scene,
    private color: number,
    readonly radius: number,
  ) {
    this.material = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.6 });
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.material);
    this.mesh.castShadow = true;
    scene.add(this.mesh);
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(radius * 1.7, 0), mat(0xffffff, color));
      b.visible = false;
      scene.add(b);
      this.beads.push(b);
    }
  }

  setPoints(pts: THREE.Vector3[]) {
    const key = pts.map((v) => `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`).join('|');
    if (key === this.lastKey || pts.length < 2) return;
    this.lastKey = key;
    this.curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const len = this.curve.getLength();
    this.mesh.geometry.dispose();
    this.mesh.geometry = new THREE.TubeGeometry(this.curve, Math.max(8, Math.ceil(len * 4)), this.radius, 5, false);
  }

  /** 0..1: how much of the line's length is used. Tints toward red near the end. */
  setStrain(k: number) {
    const c = new THREE.Color(this.color).lerp(new THREE.Color(0xe63946), THREE.MathUtils.smoothstep(k, 0.85, 1));
    this.material.color.copy(c);
  }

  update(t: number) {
    const on = this.flow > 1e-6 && this.curve;
    this.beads.forEach((b, i) => {
      b.visible = !!on;
      if (on) b.position.copy(this.curve!.getPointAt((t * 0.12 + i / this.beads.length) % 1));
    });
  }

  dispose() {
    this.scene.remove(this.mesh);
    this.mesh.geometry.dispose();
    this.material.dispose();
    for (const b of this.beads) this.scene.remove(b);
  }
}
