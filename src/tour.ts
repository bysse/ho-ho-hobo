import * as THREE from "three";
import type { MissionCard } from "./hud";
import type { Kid, Kids } from "./kids";
import { PLANET_RADIUS } from "./planet";
import type { Player } from "./player";
import type { Village, World } from "./world";

/** Villages visited on today's grotto tour. */
export interface Tours {
  day: number;
  done: string[];
}

export interface TourHost {
  readonly player: Player;
  readonly tours: Tours;
  readonly day: number;
  /** Sleigh, reindeer and the full suit: the real Santa, ready to tour. */
  readonly ready: boolean;
  /** Daytime and no blizzard: the kids are out. */
  readonly kidsAbout: boolean;
  pay(coins: number): void;
  say(text: string, seconds?: number): void;
  toast(text: string, kind?: "info" | "good" | "bad"): void;
  bells(): void;
  kidVoice(): void;
  merry(): void;
  /** Show (or with null hide) a child's wish over their head. */
  wishBubble(kid: Kid | null, text: string): void;
  save(): void;
}

interface Action {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
  priority?: number;
}

const QUEUE = 10;
const WISH_TIME = 2.0;
const REPLY_TIME = 1.6;

const WISHES = [
  "A pony! A real one!",
  "A sledge that goes really fast!",
  "Snow that never melts!",
  "A puppy, please, please, PLEASE!",
  "A book about dragons!",
  "That Grandma comes for Christmas!",
  "A drum! Mum says no but I say yes!",
  "A rocket to the moon!",
  "Mittens that match!",
  "That you're happy too, Santa.",
  "A robot that does my homework!",
  "Lots of cocoa. LOTS.",
];

const REPLIES = [
  "Ho ho ho! I'll see what the elves can do!",
  "Have you been good? Ho ho! I thought so.",
  "Write it down and pop it up the chimney!",
  "Ho ho! What a splendid wish!",
  "I'll ask the reindeer. They're very wise.",
];

/**
 * The end-game earner: with the sleigh, the reindeer and the full suit, Santa hitches up and takes
 * his grotto on tour. Ring the sleigh bells in a village square and the kids come pouring out to
 * queue up with their wishes; grateful parents pay well. Each village once a day.
 */
export class Tour {
  /** In the sleigh, out on tour. */
  riding = false;
  private stop: {
    village: Village;
    queue: Kid[];
    homes: Map<Kid, THREE.Vector3>;
    front: Kid | null;
    stage: "waiting" | "wish" | "reply";
    until: number;
    wish: string;
    earned: number;
    served: number;
  } | null = null;
  private time = 0;
  /** Which side of the sleigh the line forms on (+1 right, -1 left): the clearer one. */
  private lineSide = 1;

  constructor(
    private readonly world: World,
    private readonly kids: Kids,
    private readonly host: TourHost,
  ) {}

  /** Holding the grotto in a village square (Santa stays put). */
  get open(): boolean {
    return !!this.stop;
  }

  private get today(): Tours {
    const t = this.host.tours;
    if (t.day !== this.host.day) {
      t.day = this.host.day;
      t.done = [];
    }
    return t;
  }

  private left(): Village[] {
    const done = this.today.done;
    return this.world.villages.filter((v) => !done.includes(v.name));
  }

  private square(v: Village): THREE.Vector3 {
    return v.center.clone().multiplyScalar(PLANET_RADIUS);
  }

  actions(): Action[] {
    const out: Action[] = [];
    const parked = this.world.sleigh.position;
    if (!this.riding) {
      if (!this.world.sleigh.visible) return out;
      if (!this.world.reindeer.visible) out.push({ pos: parked, radius: 2.2, label: "Your sleigh (it needs a reindeer to pull it)" });
      else if (!this.host.ready) out.push({ pos: parked, radius: 2.2, label: "Your sleigh (the kids want the real Santa: get the full suit back)" });
      else out.push({ pos: parked, radius: 2.4, label: "🛷 Hitch up the reindeer: take the grotto on tour", run: () => this.hitch(), priority: 3 });
      return out;
    }
    out.push({ pos: parked, radius: 2.6, label: "Park the sleigh", run: () => this.park(), priority: 3 });
    for (const v of this.left()) {
      out.push({
        pos: this.square(v),
        radius: 5.5,
        label: this.host.kidsAbout ? `🔔 Ring the sleigh bells: open the grotto in ${v.name}` : `${v.name}: the kids are all tucked up in bed`,
        run: this.host.kidsAbout ? () => this.openStop(v) : undefined,
      });
    }
    return out;
  }

  missions(): (MissionCard & { pos?: THREE.Vector3 })[] {
    if (!this.host.ready || !this.world.sleigh.visible && !this.riding) return [];
    const left = this.left();
    if (this.stop) return [{ icon: "🎅", title: `Grotto in ${this.stop.village.name}`, detail: `${this.stop.served} wishes heard · 🪙 ${this.stop.earned}`, kind: "job" }];
    if (!this.riding) {
      if (!left.length || !this.host.kidsAbout) return [];
      return [{ icon: "🛷", title: "Grotto tour", detail: `Hitch up the reindeer: the kids in ${left.length} villages want to see Santa`, kind: "job", pos: this.world.sleigh.position }];
    }
    if (!left.length) return [{ icon: "🛷", title: "Tour done for today!", detail: "Park the sleigh back at camp", kind: "job", pos: this.world.sleigh.position }];
    const near = left.map((v) => ({ v, d: this.square(v).distanceTo(this.host.player.pos) })).sort((a, b) => a.d - b.d)[0].v;
    return [{ icon: "🔔", title: `Grotto tour: ${near.name}`, detail: `Ring the bells in the square (${left.length} villages left today)`, kind: "job", pos: this.square(near) }];
  }

  /** Villages still waiting today, for the minimap. */
  marks(): { pos: THREE.Vector3; icon: string }[] {
    if (!this.riding) return [];
    return this.left().map((v) => ({ pos: this.square(v), icon: "🔔" }));
  }

  hitch(): void {
    const p = this.host.player;
    const sleigh = this.world.sleigh;
    const fwd = sleigh.localToWorld(new THREE.Vector3(0, 0, 1)).sub(sleigh.position);
    this.world.parkSleigh(false, false);
    p.setSleigh(true);
    p.setReindeer(true);
    p.placeAt(sleigh.position, fwd);
    this.riding = true;
    this.host.bells();
    this.host.say("Ho ho ho! On, my friend: to the children!", 2.4);
  }

  park(): void {
    const p = this.host.player;
    const sleigh = this.world.sleigh;
    this.close();
    p.setSleigh(false);
    p.setReindeer(false);
    this.world.parkSleigh(true, true);
    const side = sleigh.localToWorld(new THREE.Vector3(1.6, 0, -0.4));
    p.placeAt(side, this.world.bed.pos.clone().sub(side));
    this.riding = false;
  }

  /** Ring the bells: the village's kids come running and line up beside the sleigh. */
  private openStop(v: Village): void {
    const p = this.host.player;
    // Pull up in the middle of the square and stop dead, so the line forms in a tidy spot.
    p.placeAt(this.square(v), p.fwd.clone());
    p.speed = 0;
    this.lineSide = 1;
    const blocked = (sgn: number) => {
      this.lineSide = sgn;
      let n = 0;
      for (let i = 0; i < QUEUE; i++) {
        const at = this.slot(i);
        for (const c of this.world.colliders) if (c.pos.distanceTo(at) < c.radius + 0.5) n++;
      }
      return n;
    };
    this.lineSide = blocked(1) <= blocked(-1) ? 1 : -1;
    this.today.done.push(v.name);
    this.host.save();
    this.host.bells();
    this.host.say("🔔 Ho ho ho! Who's been GOOD this year?", 2.4);
    const square = this.square(v);
    const houses = this.world.houses.filter((h) => h.door.distanceTo(square) < 18);
    const queue: Kid[] = [];
    const homes = new Map<Kid, THREE.Vector3>();
    for (let i = 0; i < QUEUE; i++) {
      const home = houses.length ? houses[i % houses.length].door.clone() : square.clone().add(new THREE.Vector3().randomDirection().multiplyScalar(9));
      const kid = this.kids.spawn(home, p.pos);
      kid.speed *= 1.5; // running to see Santa!
      queue.push(kid);
      homes.set(kid, home);
    }
    this.stop = { village: v, queue, homes, front: null, stage: "waiting", until: 0, wish: "", earned: 0, served: 0 };
    this.shuffleUp();
  }

  /** Where the i-th child in line stands: beside the sleigh, the line stretching out sideways. */
  private slot(i: number): THREE.Vector3 {
    const p = this.host.player;
    const up = p.pos.clone().normalize();
    const side = new THREE.Vector3().crossVectors(p.fwd, up).normalize().multiplyScalar(this.lineSide);
    return p.pos.clone().addScaledVector(side, 1.4 + i * 0.75).addScaledVector(p.fwd, -0.2 - i * 0.12);
  }

  /** Everyone moves up a place; the child at the front is next. */
  private shuffleUp(): void {
    const st = this.stop!;
    st.queue.forEach((kid, i) => {
      this.kids.walkTo(kid, this.slot(i), () => {
        kid.lookAt = this.host.player.pos.clone();
        if (i === 0 && this.stop === st && st.queue[0] === kid && st.stage === "waiting") {
          st.front = kid;
          st.stage = "wish";
          st.wish = WISHES[Math.floor(Math.random() * WISHES.length)];
          st.until = this.time + WISH_TIME;
          this.host.kidVoice();
        } else this.kids.act(kid, Math.random() < 0.5 ? "cheer" : "wave", 1 + Math.random() * 2, this.host.player.pos);
      });
    });
  }

  update(dt: number): void {
    this.time += dt;
    const st = this.stop;
    if (!st) return;
    const p = this.host.player;
    if (st.stage === "wish" && st.front) {
      this.host.wishBubble(st.front, st.wish);
      if (this.time < st.until) return;
      this.host.wishBubble(null, "");
      st.stage = "reply";
      st.until = this.time + REPLY_TIME;
      p.waving = true;
      this.host.say(REPLIES[Math.floor(Math.random() * REPLIES.length)], REPLY_TIME);
      if (Math.random() < 0.15) this.host.merry();
    } else if (st.stage === "reply" && st.front && this.time >= st.until) {
      p.waving = false;
      const coins = 5 + Math.floor(Math.random() * 4);
      st.earned += coins;
      st.served++;
      this.host.pay(coins);
      const kid = st.front;
      st.queue.shift();
      st.front = null;
      st.stage = "waiting";
      // Step out in front of the reindeer to celebrate, clear of the line, then head home.
      const home = st.homes.get(kid)!;
      const up = p.pos.clone().normalize();
      const side = new THREE.Vector3().crossVectors(p.fwd, up).normalize().multiplyScalar(this.lineSide);
      const aside = p.pos.clone().addScaledVector(p.fwd, 2.6 + Math.random() * 0.8).addScaledVector(side, 1.6 + Math.random());
      this.kids.walkTo(kid, aside, () => {
        this.kids.act(kid, "cheer", 1.4, p.pos);
        setTimeout(() => this.kids.leave(kid, home), 1400);
      });
      if (st.queue.length) this.shuffleUp();
      else this.close();
    }
  }

  /** End the grotto stop (the line is done, or Santa drove off): everyone heads home. */
  close(): void {
    const st = this.stop;
    if (!st) return;
    this.stop = null;
    this.host.wishBubble(null, "");
    this.host.player.waving = false;
    for (const kid of st.queue) {
      this.kids.act(kid, "wave", 1, this.host.player.pos);
      this.kids.leave(kid, st.homes.get(kid)!);
    }
    if (st.served) {
      this.host.toast(`🎅 ${st.village.name} loved it! ${st.served} wishes heard, 🪙 ${st.earned} from grateful parents.`, "good");
      this.host.save();
    }
    if (!this.left().length) setTimeout(() => this.host.say("What a day! Back to camp, old friend.", 2.4), 1500);
  }
}
