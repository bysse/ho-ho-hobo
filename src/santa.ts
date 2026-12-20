import type * as THREE from "three";
import { model } from "./assets";

/** Neck pivot height of the Head node, from blender/make_models.py. */
export const NECK_Y = 1.15;

/** Which pieces of his outfit Santa is wearing. */
export interface Outfit {
  boots: boolean;
  pants: boolean;
  coat: boolean;
  hat: boolean;
  /** Junk stand-ins, shown only while the real piece is missing. */
  paper?: boolean;
  sack?: boolean;
  poncho?: boolean;
  cosy?: boolean;
}

export const FULL_OUTFIT: Outfit = { boots: true, pants: true, coat: true, hat: true };

/** Show the clothing nodes of a santa.glb instance to match `outfit`. */
export function dress(santa: THREE.Object3D, outfit: Outfit): void {
  const show = (names: string[], on: boolean) => {
    for (const n of names) {
      const o = santa.getObjectByName(n);
      if (o) o.visible = on;
    }
  };
  show(["BootL", "BootR"], outfit.boots);
  show(["PantsL", "PantsR"], outfit.pants);
  show(["Coat", "SleeveL", "SleeveR"], outfit.coat);
  show(["PaperL", "PaperR"], !outfit.boots && !!outfit.paper);
  show(["SackL", "SackR"], !outfit.pants && !!outfit.sack);
  show(["Poncho"], !outfit.coat && !!outfit.poncho);
  show(["Cosy"], !outfit.hat && !!outfit.cosy);
  // The coat or poncho covers them (and they'd poke through).
  show(["Underpants"], !outfit.coat && !outfit.poncho);

  const head = santa.getObjectByName("Head");
  if (!head) return;
  let hat = head.getObjectByName("SantaHat");
  if (outfit.hat && !hat) {
    hat = model("santa_hat");
    hat.name = "SantaHat";
    hat.position.y = -NECK_Y; // hat mesh is in Santa space; Head's origin is the neck
    head.add(hat);
  }
  if (hat) hat.visible = outfit.hat;
}
