import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/** Every GLB produced by blender/make_models.py. */
export const MODEL_NAMES = [
  "planet", "santa", "santa_hat", "reindeer", "sleigh", "sleeping_bag", "box_bed", "campfire",
  "sticks", "present", "bin", "tree", "rock", "bush", "snowman", "house", "cabin", "pawn_shop",
  "depot", "food_stand", "elf", "poker_table", "clothes_pile",
  "can", "townsfolk", "mitten", "cat", "recycler", "bench", "lamp_post", "cup",
  "job_sign", "wrap_shed", "ice_pond", "fishing_rod", "poster", "litter_paper", "litter_peel", "litter_wrapper",
  "snow_drift", "soggy_flaps",
] as const;
export type ModelName = (typeof MODEL_NAMES)[number];

const cache = new Map<ModelName, THREE.Group>();

export async function loadModels(onProgress: (fraction: number) => void): Promise<void> {
  const loader = new GLTFLoader();
  let done = 0;
  await Promise.all(
    MODEL_NAMES.map(async (name) => {
      const gltf = await loader.loadAsync(`${import.meta.env.BASE_URL}models/${name}.glb`);
      gltf.scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.castShadow = name !== "planet";
          mesh.receiveShadow = true;
        }
      });
      cache.set(name, gltf.scene);
      onProgress(++done / MODEL_NAMES.length);
    }),
  );
}

/** A fresh instance sharing geometry and materials with the loaded original. */
export function model(name: ModelName): THREE.Group {
  const src = cache.get(name);
  if (!src) throw new Error(`model ${name} not loaded`);
  return src.clone(true);
}

/** Give one instance its own copy of a named material, recoloured. */
export function tint(root: THREE.Object3D, materialName: string, color: THREE.ColorRepresentation): void {
  const copies = new Map<THREE.Material, THREE.MeshStandardMaterial>();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material as THREE.MeshStandardMaterial;
    if (mat.name !== materialName) return;
    let copy = copies.get(mat);
    if (!copy) {
      copy = mat.clone();
      copy.color.set(color);
      copies.set(mat, copy);
    }
    mesh.material = copy;
  });
}
