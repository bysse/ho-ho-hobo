import * as THREE from "three";

/** Must match PLANET_RADIUS in blender/make_models.py. */
export const PLANET_RADIUS = 24;

const WORLD_UP = new THREE.Vector3(0, 1, 0);
const tmpM = new THREE.Matrix4();
const tmpX = new THREE.Vector3();

/** Unit direction from latitude/longitude in degrees. */
export function dirFromLatLon(lat: number, lon: number): THREE.Vector3 {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo));
}

/** Project v onto the tangent plane at `up` and normalise (in place). */
export function toTangent(v: THREE.Vector3, up: THREE.Vector3): THREE.Vector3 {
  v.addScaledVector(up, -v.dot(up));
  if (v.lengthSq() < 1e-8) v.copy(anyTangent(up));
  return v.normalize();
}

/** A stable tangent ("east") for any surface normal. */
export function anyTangent(up: THREE.Vector3): THREE.Vector3 {
  const ref = Math.abs(up.y) < 0.95 ? WORLD_UP : new THREE.Vector3(1, 0, 0);
  return new THREE.Vector3().crossVectors(ref, up).normalize();
}

/** Orientation whose +Y is `up` and +Z is `forward` (forward must be tangent). */
export function basisQuat(up: THREE.Vector3, forward: THREE.Vector3, out = new THREE.Quaternion()): THREE.Quaternion {
  tmpX.crossVectors(up, forward).normalize();
  tmpM.makeBasis(tmpX, up, forward);
  return out.setFromRotationMatrix(tmpM);
}

/** Great-circle distance in world units between two points near the surface. */
export function surfaceDistance(a: THREE.Vector3, b: THREE.Vector3): number {
  return a.angleTo(b) * PLANET_RADIUS;
}

export class Planet {
  readonly root: THREE.Object3D;
  private readonly ray = new THREE.Raycaster();
  private readonly hits: THREE.Intersection[] = [];
  private readonly origin = new THREE.Vector3();
  private readonly down = new THREE.Vector3();

  constructor(root: THREE.Object3D) {
    this.root = root;
    root.updateMatrixWorld(true);
    this.ray.far = 20;
  }

  /** Distance from the centre to the ground along `dir` (unit vector). */
  radiusAt(dir: THREE.Vector3): number {
    this.origin.copy(dir).multiplyScalar(PLANET_RADIUS + 5);
    this.down.copy(dir).negate();
    this.ray.set(this.origin, this.down);
    this.hits.length = 0;
    this.ray.intersectObject(this.root, true, this.hits);
    return this.hits.length ? this.hits[0].point.length() : PLANET_RADIUS;
  }

  /**
   * Stand `obj` on the ground at `dir`, its front (+Z) facing `facing` (any vector, projected
   * to the tangent plane) or rotated `yaw` radians from a stable tangent.
   */
  place(obj: THREE.Object3D, dir: THREE.Vector3, opts: { facing?: THREE.Vector3; yaw?: number; sink?: number } = {}): void {
    const up = dir.clone().normalize();
    const fwd = opts.facing
      ? toTangent(opts.facing.clone().sub(up.clone().multiplyScalar(PLANET_RADIUS)), up)
      : anyTangent(up).applyAxisAngle(up, opts.yaw ?? 0);
    obj.position.copy(up).multiplyScalar(this.radiusAt(up) - (opts.sink ?? 0.08));
    basisQuat(up, fwd, obj.quaternion);
  }
}
