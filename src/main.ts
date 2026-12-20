import * as THREE from "three";
import { loadModels, model } from "./assets";
import { Game, hasSave } from "./game";
import { Planet } from "./planet";
import { Player } from "./player";
import { World } from "./world";

const $ = (id: string) => document.getElementById(id)!;

async function boot(): Promise<void> {
  const canvas = $("game") as HTMLCanvasElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 600);
  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  await loadModels((f) => ($("loading-pct").textContent = `${Math.round(f * 100)}%`));

  const planet = new Planet(model("planet"));
  const world = new World(planet, scene);
  const player = new Player(planet);
  const game = new Game(scene, camera, planet, world, player);
  // Handy from the browser console while developing.
  Object.assign(window, { game, renderer });

  // Title screen: the world idles behind it.
  $("loading").classList.add("hidden");
  $("title-buttons").classList.remove("hidden");
  if (hasSave()) $("btn-continue").classList.remove("hidden");
  const begin = (load: boolean) => {
    $("title").classList.add("hidden");
    game.start(load);
  };
  $("btn-continue").addEventListener("click", () => begin(true));
  $("btn-new").addEventListener("click", () => begin(false));

  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    game.update(dt);
    const view = game.view;
    renderer.render(view.scene, view.camera);
  });
}

boot().catch((err) => {
  console.error(err);
  $("loading").textContent = `Failed to load: ${err}`;
});
