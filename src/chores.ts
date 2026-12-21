import * as THREE from "three";
import { model } from "./assets";
import type { MissionCard } from "./hud";
import type { Kid, Kids } from "./kids";
import type { Player } from "./player";
import type { World } from "./world";

/** What last night left for Santa to deal with. Each shelter upgrade takes one of these away. */
export interface ChoreState {
  /** Stuck inside a snowed-in box: shoves left to push out. */
  buried: number;
  /** Shovelfuls of snow left on the box (no sleeping or fixing it up until it's clear). */
  snow: number;
  /** 0 dry; 1 soggy flaps in the box; 2 carrying them; 3 dry, to put back. */
  soggy: number;
  /** Stiff as a board until warmed at the fire. */
  stiff: boolean;
}

export const NO_CHORES: ChoreState = { buried: 0, snow: 0, soggy: 0, stiff: false };

/** From the first blizzard on, a bare box gets damp and cold enough to matter. */
const HARSH_FROM = 5;
/** Energy a soggy box costs until the flaps are dried. */
const SOGGY_ENERGY = 40;

export interface ChoreHost {
  readonly player: Player;
  readonly chores: ChoreState;
  owns(id: "lining" | "quilt" | "tarp" | "bag"): boolean;
  readonly fireLit: boolean;
  /** Looking like Santa again: the neighbours' kids dig him out, and the chores stop. */
  readonly fullSuit: boolean;
  gainEnergy(n: number): void;
  passTime(hours: number): void;
  say(text: string, seconds?: number): void;
  toast(text: string, kind?: "info" | "good" | "bad"): void;
  sound(name: "pickup" | "whoosh" | "clank" | "click" | "coin"): void;
  /** Busy with his hands for a moment, facing `facing`. */
  perform(seconds: number, text: string, facing: THREE.Vector3, pose: "dig" | "warm", then: () => void): void;
}

interface Action {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
  priority?: number;
}

/**
 * Morning chores: the night's mess, sized by how well the box is fixed up. No tarp, and Santa digs
 * himself out of a snow drift; no lining, and the soggy flaps need drying at the fire; no quilt,
 * and he wakes stiff as a board. Upgrades take the chores away, and the box shows it.
 */
export class Chores {
  private readonly drift: THREE.Object3D;
  private readonly flaps: THREE.Object3D;
  /** Seconds spent warming hands at the fire while stiff. */
  private warmedFor = 0;
  private lastShove = -10;
  private time = 0;

  /** Kids digging Santa out of the drift, and when they're done. */
  private helpers: { kids: Kid[]; until: number } | null = null;

  constructor(
    private readonly world: World,
    private readonly kids: Kids,
    private readonly host: ChoreHost,
  ) {
    this.drift = model("snow_drift");
    this.drift.visible = false;
    world.bed.obj.add(this.drift);
    this.flaps = model("soggy_flaps");
    this.flaps.visible = false;
  }

  private get c(): ChoreState {
    return this.host.chores;
  }

  /** Santa is stuck in the box under the snow. */
  get buried(): boolean {
    return this.c.buried > 0;
  }

  /** The box can't be used while it's under snow. */
  get boxBlocked(): boolean {
    return this.c.snow > 0 || this.c.buried > 0;
  }

  /** Walking speed while stiff with cold. */
  get speedFactor(): number {
    return this.c.stiff ? 0.55 : 1;
  }

  /**
   * After a night in the box (or sitting out a blizzard in it): set the morning's chores and say
   * which ones the shelter spared. `day` is the day Santa wakes up on.
   */
  morning(day: number, blizzard: boolean): void {
    const c = this.c;
    // Sitting out a blizzard in the afternoon only brings the snow, not a damp, stiff night.
    const harsh = day >= HARSH_FROM && !blizzard;
    const spared: string[] = [];
    if (this.host.fullSuit) return this.helpedOut(!this.host.owns("tarp"));
    if (!this.host.owns("tarp")) {
      c.buried = 3;
      c.snow = blizzard ? 8 : 4;
    } else spared.push("the tarp kept the snow off");
    if (harsh && !this.host.owns("lining")) {
      c.soggy = 1;
      this.host.gainEnergy(-SOGGY_ENERGY);
    } else if (harsh) spared.push("the bubble wrap kept the box dry");
    if (harsh && !this.host.owns("quilt") && !this.host.owns("bag")) c.stiff = true;
    else if (harsh) spared.push("the quilt kept you snug");
    if (spared.length) setTimeout(() => this.host.toast(`🏕️ Good night's sleep: ${spared.join(", ")}.`, "good"), 2600);
    if (c.buried) {
      this.host.player.root.visible = false;
      this.host.say("Mmmf! MMMF! …snowed in!", 2.5);
    } else this.wakeLines();
    this.sync();
  }

  /** The chores' prompts, at the box and at the fire. */
  actions(): Action[] {
    const c = this.c;
    const out: Action[] = [];
    const bed = this.world.bed.pos;
    const fire = this.world.fire.pos;
    if (c.buried) return out; // handled by buriedAction()
    if (c.snow > 0) out.push({ pos: bed, radius: 2.4, label: `Shovel the snow off your box (${c.snow} left)`, run: () => this.shovel(), priority: 4 });
    if (c.soggy === 1 && !c.snow) out.push({ pos: bed, radius: 2.0, label: "Pull out the soggy cardboard flaps", run: () => this.takeFlaps(), priority: 4 });
    if (c.soggy === 2) {
      const lit = this.host.fireLit;
      out.push({ pos: fire, radius: 2.4, label: lit ? "Hold the soggy flaps up to the fire to dry" : "The fire's out: light it before drying the flaps", run: lit ? () => this.dryFlaps() : undefined, priority: 12 });
    }
    if (c.soggy === 3) out.push({ pos: bed, radius: 2.2, label: "Put the dry flaps back in the box", run: () => this.returnFlaps(), priority: 12 });
    return out;
  }

  /** The prompt while stuck inside the drift. */
  buriedAction(): Action | null {
    if (!this.buried) return null;
    return { pos: this.host.player.pos, radius: 1, label: `Shove your way out of the snow! (${this.c.buried})`, run: () => this.shoveOut() };
  }

  missions(): (MissionCard & { pos?: THREE.Vector3 })[] {
    const c = this.c;
    const bed = this.world.bed.pos;
    const out: (MissionCard & { pos?: THREE.Vector3 })[] = [];
    if (c.buried) out.push({ icon: "❄️", title: "Snowed in!", detail: "Mash E to shove your way out. A tarp roof would keep the snow off", kind: "warn" });
    else if (c.snow) out.push({ icon: "🧹", title: "Dig out your box", detail: `${c.snow} shovelfuls to go. A tarp roof would keep the snow off`, kind: "warn", pos: bed });
    if (c.soggy === 1) out.push({ icon: "💧", title: "Soggy box", detail: `Dry the flaps at the fire to get your energy back. Bubble-wrap lining keeps it dry`, kind: "warn", pos: bed });
    if (c.soggy === 2) out.push({ icon: "💧", title: "Dry the flaps", detail: "Hold them up to the campfire", kind: "warn", pos: this.world.fire.pos });
    if (c.soggy === 3) out.push({ icon: "💧", title: "Put the flaps back", detail: "Back into the box with them", kind: "warn", pos: bed });
    if (c.stiff) out.push({ icon: "🥶", title: "Stiff as a board", detail: "Warm your hands at the fire, or have a hot cocoa. A quilt would keep you snug", kind: "warn", pos: this.world.fire.pos });
    return out;
  }

  update(dt: number, warmingAtFire: boolean): void {
    this.time += dt;
    const c = this.c;
    this.updateHelpers();
    if (c.stiff && warmingAtFire) {
      this.warmedFor += dt;
      if (this.warmedFor > 2.5) this.thaw();
    }
    this.host.player.stiff = c.stiff;
    // The drift trembles as Santa shoves from inside.
    if (this.drift.visible && c.buried) {
      const wobble = Math.max(0, 1 - (this.time - this.lastShove) * 4);
      this.drift.rotation.z = Math.sin(this.time * 40) * 0.04 * wobble;
    }
  }

  /**
   * The real Santa doesn't dig himself out: the kids come round with spades, the neighbours bring
   * a dry blanket and a cocoa. No chores, just a nice morning.
   */
  private helpedOut(snowed: boolean): void {
    const c = this.c;
    Object.assign(c, { buried: 0, snow: 0, soggy: 0, stiff: false });
    if (!snowed) {
      setTimeout(() => this.host.toast("🏕️ The neighbours dropped off a dry blanket and a cocoa. What a morning!", "good"), 2400);
      return this.sync();
    }
    this.drift.visible = true;
    this.drift.scale.setScalar(1);
    this.host.player.root.visible = false;
    this.host.say("Mmmf! …is someone digging?", 2.2);
    const box = this.world.bed.obj;
    const kids: Kid[] = [];
    for (let i = 0; i < 3; i++) {
      const at = box.localToWorld(new THREE.Vector3([-1.3, 1.3, 0][i], 0, [0.4, -0.2, 1.9][i]));
      const kid = this.kids.spawn(at, box.position);
      this.kids.act(kid, "cheer", 5, box.position);
      kids.push(kid);
    }
    this.helpers = { kids, until: this.time + 4.5 };
    this.host.toast("\"Santa's stuck! Dig, everyone, dig!\"");
  }

  private updateHelpers(): void {
    const h = this.helpers;
    if (!h) return;
    const left = (h.until - this.time) / 4.5;
    this.drift.scale.setScalar(Math.max(0.05, left));
    if (left > 0) return;
    this.helpers = null;
    this.drift.visible = false;
    this.host.player.root.visible = true;
    this.host.say("Ho ho ho! Thank you, little ones!", 2.4);
    this.host.toast("🏕️ The kids dug you out, and the neighbours brought a dry blanket and a cocoa.", "good");
    this.host.sound("pickup");
    const home = this.world.bed.obj.localToWorld(new THREE.Vector3(0, 0, 9));
    for (const k of h.kids) {
      this.kids.act(k, "wave", 1.5, this.host.player.pos);
      setTimeout(() => this.kids.leave(k, home), 1500 + Math.random() * 800);
    }
  }

  /** Santa can't move while the kids are still digging. */
  get beingDugOut(): boolean {
    return !!this.helpers;
  }

  /** Warmed through (by the fire or a hot drink): no longer stiff. */
  thaw(): void {
    if (!this.c.stiff) return;
    this.c.stiff = false;
    this.warmedFor = 0;
    this.host.say("Ahh… I can feel my toes again!", 2);
    this.host.sound("pickup");
  }

  private shoveOut(): void {
    const c = this.c;
    c.buried--;
    this.lastShove = this.time;
    this.host.sound("whoosh");
    this.host.say(["Mmmf!", "*shove*", "Hnngh!", "Out of my WAY, snow!"][Math.floor(Math.random() * 4)], 0.8);
    if (c.buried > 0) return;
    this.host.player.root.visible = true;
    this.host.say("Ugh. Snow in my beard. Again.", 2.2);
    this.sync();
  }

  private shovel(): void {
    this.host.perform(0.45, "*scoop*", this.world.bed.obj.position, "dig", () => {
      const c = this.c;
      c.snow = Math.max(0, c.snow - 1);
      this.host.passTime(0.05);
      this.host.sound("whoosh");
      if (!c.snow) {
        this.host.say("There. Home sweet box.", 1.8);
        this.wakeLines();
      }
      this.sync();
    });
  }

  private takeFlaps(): void {
    this.c.soggy = 2;
    this.host.sound("click");
    this.host.say("Ew. Squelchy.", 1.5);
    this.sync();
  }

  private dryFlaps(): void {
    this.host.perform(2, "*steam* Drying nicely…", this.world.fire.pos, "warm", () => {
      this.c.soggy = 3;
      this.host.say("Crispy! Well, crispy-ish.", 1.6);
      this.sync();
    });
  }

  private returnFlaps(): void {
    this.c.soggy = 0;
    this.host.gainEnergy(SOGGY_ENERGY);
    this.host.sound("pickup");
    this.host.toast("A dry box again! Santa feels like himself. (+energy)", "good");
    this.sync();
  }

  /** What Santa grumbles about once he's out and about. */
  private wakeLines(): void {
    const c = this.c;
    if (c.stiff) setTimeout(() => this.host.say("Ooh, my back… stiff as a board. Need the fire.", 2.4), 2500);
    else if (c.soggy === 1) setTimeout(() => this.host.say("Everything's soggy. Even the box.", 2.2), 2500);
  }

  /** Show the drift and the carried flaps to match the state. */
  sync(): void {
    const c = this.c;
    this.drift.visible = c.buried > 0 || c.snow > 0;
    this.drift.scale.setScalar(c.buried > 0 ? 1 : Math.max(0.35, Math.min(1, c.snow / 8)));
    const p = this.host.player;
    if (c.soggy === 2 || c.soggy === 3) {
      if (!this.flaps.parent) p.root.add(this.flaps);
      this.flaps.visible = true;
      this.flaps.position.set(0, 0.75, 0.35);
      this.flaps.scale.setScalar(0.8);
    } else {
      this.flaps.removeFromParent();
    }
    p.holding = c.soggy === 2 || c.soggy === 3;
    p.root.visible = !c.buried;
  }
}
