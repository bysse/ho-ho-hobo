import * as THREE from "three";
import { PLANET_RADIUS, anyTangent } from "./planet";

const STORM = new THREE.Color("#d4dce6");
const DAY = new THREE.Color("#8fd0f2");
const DUSK = new THREE.Color("#f4a58a");
const NIGHT = new THREE.Color("#141a3a");
const SUN = new THREE.Color("#fff1dc");
const MOON = new THREE.Color("#9fb4ff");

const SNOW_COUNT = 900;
const SNOW_RANGE = 22;

/** Lighting, sky colour, stars and snowfall, all driven by the clock and Santa's position. */
export class Sky {
  /** 0 in full daylight, 1 at night. */
  night = 0;
  /** 0 on a calm day, 1 in a full blizzard (set by the game from the weather). */
  storm = 0;

  private readonly sun = new THREE.DirectionalLight(SUN, 2);
  private readonly hemi = new THREE.HemisphereLight("#dff2ff", "#6d7aa8", 1);
  private readonly stars: THREE.Points;
  private readonly snow: THREE.Points;
  private readonly snowPos: Float32Array;
  private readonly color = new THREE.Color();
  private readonly fog: THREE.Fog;

  constructor(private readonly scene: THREE.Scene) {
    this.fog = new THREE.Fog(DAY.clone(), 35, 95);
    scene.fog = this.fog;
    scene.background = new THREE.Color();

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const cam = this.sun.shadow.camera;
    cam.left = cam.bottom = -18;
    cam.right = cam.top = 18;
    cam.near = 1;
    cam.far = 70;
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.03;
    scene.add(this.sun, this.sun.target, this.hemi);

    // Stars on a big shell that follows the camera.
    const starPos = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(260);
      starPos.set([v.x, v.y, v.z], i * 3);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: "#fff6d8", size: 1.6, sizeAttenuation: true, transparent: true, fog: false, depthWrite: false }),
    );
    this.stars.frustumCulled = false;
    scene.add(this.stars);

    this.snowPos = new Float32Array(SNOW_COUNT * 3);
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(this.snowPos, 3));
    this.snow = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({ color: "#ffffff", size: 0.16, map: flakeTexture(), transparent: true, opacity: 0.9, depthWrite: false }),
    );
    this.snow.frustumCulled = false;
    scene.add(this.snow);
    this.snowSeeded = false;
  }

  private snowSeeded: boolean;

  /** @param hours time of day, 0..24 */
  update(dt: number, hours: number, playerPos: THREE.Vector3, camera: THREE.Camera): void {
    const up = playerPos.clone().normalize();
    const east = anyTangent(up);
    const a = ((hours - 6) / 12) * Math.PI; // 0 at sunrise, PI at sunset
    const elev = Math.sin(a);
    const daylight = THREE.MathUtils.smoothstep(elev, -0.12, 0.3);
    this.night = 1 - daylight;

    // Sky colour: night -> day, with a warm band around sunrise and sunset.
    const dusk = Math.exp(-((elev / 0.22) ** 2)) * 0.75;
    this.color.copy(NIGHT).lerp(DAY, daylight).lerp(DUSK, dusk);
    // A blizzard washes everything out to a grey-white wall.
    const st = this.storm;
    this.color.lerp(STORM.clone().multiplyScalar(0.35 + 0.65 * daylight), st * 0.8);
    (this.scene.background as THREE.Color).copy(this.color);
    this.fog.color.copy(this.color);
    this.fog.near = THREE.MathUtils.lerp(35, 4, st);
    this.fog.far = THREE.MathUtils.lerp(95, 28, st);

    // Sun by day, moon by night: one shadow-casting light near Santa.
    const lightDir = new THREE.Vector3();
    if (daylight > 0.05) {
      lightDir.copy(up).multiplyScalar(Math.max(elev, 0.2)).addScaledVector(east, Math.cos(a)).normalize();
      this.sun.color.copy(SUN).lerp(DUSK, dusk * 0.6);
      this.sun.intensity = 2.4 * daylight * (1 - 0.65 * st);
    } else {
      lightDir.copy(up).multiplyScalar(0.8).addScaledVector(east, -0.4).normalize();
      this.sun.color.copy(MOON);
      this.sun.intensity = 0.45;
    }
    this.sun.position.copy(playerPos).addScaledVector(lightDir, 30);
    this.sun.target.position.copy(playerPos);
    this.sun.target.updateMatrixWorld();

    this.hemi.position.copy(up);
    this.hemi.intensity = 0.55 + 1.0 * daylight;
    this.hemi.color.set(daylight > 0.5 ? "#dff2ff" : "#6f7fc4");

    this.stars.position.copy(camera.position);
    (this.stars.material as THREE.PointsMaterial).opacity = this.night;

    this.updateSnow(dt, playerPos);
  }

  private respawnFlake(i: number, center: THREE.Vector3, anyHeight: boolean): void {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(Math.random() * SNOW_RANGE).add(center);
    const up = v.clone().normalize();
    const h = anyHeight ? Math.random() * 14 : 10 + Math.random() * 6;
    v.copy(up).multiplyScalar(PLANET_RADIUS + h);
    this.snowPos.set([v.x, v.y, v.z], i * 3);
  }

  private readonly gust = new THREE.Vector3();

  private updateSnow(dt: number, center: THREE.Vector3): void {
    this.gust.copy(anyTangent(center.clone().normalize()));
    (this.snow.material as THREE.PointsMaterial).size = 0.16 + 0.08 * this.storm;
    if (!this.snowSeeded) {
      for (let i = 0; i < SNOW_COUNT; i++) this.respawnFlake(i, center, true);
      this.snowSeeded = true;
    }
    const p = this.snowPos;
    const v = new THREE.Vector3();
    for (let i = 0; i < SNOW_COUNT; i++) {
      v.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
      const r = v.length();
      // Fall toward the planet with a little wobble; in a blizzard, faster and blown sideways.
      v.multiplyScalar((r - (1.4 + 4 * this.storm) * dt) / r);
      v.x += Math.sin(i * 12.9 + r) * 0.25 * dt;
      v.z += Math.cos(i * 7.3 + r) * 0.25 * dt;
      if (this.storm > 0) v.addScaledVector(this.gust, this.storm * 9 * dt);
      if (r < PLANET_RADIUS - 0.5 || v.distanceToSquared(center) > SNOW_RANGE * SNOW_RANGE * 1.3) {
        // Landed: start again at the top. Left behind: refill anywhere so running keeps it snowing.
        this.respawnFlake(i, center, r >= PLANET_RADIUS - 0.5);
      } else {
        p.set([v.x, v.y, v.z], i * 3);
      }
    }
    this.snow.geometry.attributes.position.needsUpdate = true;
  }
}

/** A soft round dot so snowflakes aren't squares. */
function flakeTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.9)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
