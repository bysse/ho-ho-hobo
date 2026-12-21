import * as THREE from "three";
import { GameAudio } from "./audio";
import { countdown, showCountdown } from "./calendar";
import { Hud, MissionCard, ShopEntry, ShopMenu } from "./hud";
import { Flashback } from "./flashback";
import { Favours } from "./favours";
import { Kids, type Kid } from "./kids";
import type { Walker } from "./townsfolk";
import { OddJobs, type Shifts } from "./oddjobs";
import { Chores, NO_CHORES, type ChoreState } from "./chores";
import { Tour, type Tours } from "./tour";
import { Finale } from "./finale";
import { Minimap } from "./minimap";
import { Intro, STAND_POS } from "./intro";
import { Planet, PLANET_RADIUS, surfaceDistance, toTangent } from "./planet";
import { Player } from "./player";
import { Sky } from "./sky";
import { TouchControls } from "./touch";
import { House, Spot, World } from "./world";

/** Real seconds in one game day. */
const DAY_SECONDS = 360;
const HOURS_PER_SECOND = 24 / DAY_SECONDS;
const MAX_STICKS = 5;
const STICK_FUEL = 30;
const MAX_CANS = 12;
const SAVE_KEY = "hohohobo.save.v2";

type ItemId =
  | "paper" | "sack" | "poncho" | "cosy"
  | "lining" | "quilt" | "tarp" | "reflector"
  | "boots" | "pants" | "coat" | "hat" | "bag" | "sleigh" | "reindeer" | "cabin";

interface PawnItem {
  id: ItemId;
  name: string;
  price: number;
  desc: string;
  needs?: ItemId;
  /** A junk item that this real item replaces; the junk leaves the shop once you own this. */
  replaces?: ItemId;
}

/**
 * The buy-back ladder, in the order the goal card suggests it. Balance: about 1,250 coins in
 * all, which at the daily parcel limit (see parcelsFor) plus odd jobs lands near Christmas Eve.
 */
const PAWN_ITEMS: PawnItem[] = [
  { id: "paper", name: "🧻 Paper-Bag Boots", price: 3, desc: "Two grocery bags and some twine. Toes slightly less frozen." },
  { id: "sack", name: "🧻 Potato-Sack Trousers", price: 8, desc: "Itchy, but they count as trousers. Barely." },
  { id: "poncho", name: "🧻 Bin-Bag Poncho", price: 12, desc: "Keeps the wind off. Counts as a coat… if nobody looks closely." },
  { id: "cosy", name: "🧻 Tea-Cosy Hat", price: 5, desc: "Knitted, stripy, has a spout hole. Warm ears!" },
  { id: "boots", name: "Boots", price: 20, desc: "Your real boots. Warm, dry toes.", replaces: "paper" },
  { id: "pants", name: "Trousers", price: 30, desc: "The red ones. Much less breezy.", replaces: "sack" },
  { id: "coat", name: "Red Coat", price: 60, desc: "The famous coat (patched). Much warmer, and people tip a proper Santa.", replaces: "poncho" },
  { id: "hat", name: "Santa Hat", price: 40, desc: "Your iconic hat. Warm, and carols pay more.", replaces: "cosy" },
  { id: "bag", name: "Sleeping Bag", price: 80, desc: "Sleep snug even if the campfire dies overnight." },
  { id: "sleigh", name: "Sleigh", price: 150, desc: "Parked at camp, ready for Christmas Eve. Its magic puts a spring in your step: you walk faster." },
  { id: "reindeer", name: "Reindeer", price: 260, desc: "Your old friend, back at camp: you walk faster still, and deliveries pay 50% more.", needs: "sleigh" },
  { id: "cabin", name: "Cozy Cabin", price: 500, desc: "Home sweet home. No more cold nights, and once everything's back you can sleep right through to Christmas Eve." },
];

/**
 * Fixing up the camp, from its own screen at the box. Every coin here is a coin not spent
 * buying things back, but each one makes the cold nights cheaper.
 */
const SHELTER_ITEMS: PawnItem[] = [
  { id: "lining", name: "Bubble-Wrap Lining", price: 5, desc: "No more soggy box (and lost energy) in the morning. Cold nights cost less belly." },
  { id: "reflector", name: "Tin-Foil Fire Reflector", price: 8, desc: "The fire burns a third slower, and its embers survive the night." },
  { id: "quilt", name: "Patchwork Quilt", price: 12, desc: "Wake up snug, not stiff as a board. Even less belly lost at night." },
  { id: "tarp", name: "Tarp Roof", price: 20, desc: "No more digging yourself out of the snow every morning. Blizzards too." },
];

/** Junk stand-ins (paper bags, sacks…) are not Santa's own things. */
function isJunk(it: PawnItem): boolean {
  return PAWN_ITEMS.some((r) => r.replaces === it.id);
}

/** Parcels the Gift Depot has each day: few at first, a rush near Christmas. */
function parcelsFor(day: number): number {
  return Math.min(14, 3 + Math.floor(day / 2));
}

/** Blizzard days, and the hours the storm blows (ramping up and down over an hour each side). */
const BLIZZARD_DAYS = [5, 9, 13, 17, 21];
const BLIZZARD_FROM = 11;
const BLIZZARD_TO = 19;

/** Blizzard strength 0..1 at a given day and hour. */
function stormAt(day: number, hours: number): number {
  if (!BLIZZARD_DAYS.includes(day)) return 0;
  const up = THREE.MathUtils.smoothstep(hours, BLIZZARD_FROM - 1, BLIZZARD_FROM);
  const down = 1 - THREE.MathUtils.smoothstep(hours, BLIZZARD_TO, BLIZZARD_TO + 1);
  return Math.min(up, down);
}

/** The food stand's Christmas menu opens on this day, for fattening up. */
const FEAST_DAY = 15;
/** Belly Santa needs on Christmas Eve to fill out the suit. */
const ROUND_ENOUGH = 90;

const FOOD_ITEMS = [
  { name: "Gingerbread Cookie", price: 3, desc: "+30 food", hunger: 30, warmth: 0, energy: 0 },
  { name: "Hot Cocoa", price: 4, desc: "+15 food, +35 warmth", hunger: 15, warmth: 35, energy: 0 },
  { name: "Elf Espresso", price: 5, desc: "+35 energy", hunger: 0, warmth: 5, energy: 35 },
  { name: "Turnip Soup", price: 8, desc: "+60 food, +20 warmth, +10 energy", hunger: 60, warmth: 20, energy: 10 },
  { name: "Christmas Pudding", price: 10, desc: "+40 food, +10 warmth, and a rounder belly", hunger: 40, warmth: 10, energy: 0, weight: 6 },
  { name: "🎄 Gingerbread House", price: 18, desc: "Eat the whole thing. +50 food, much rounder belly", hunger: 50, warmth: 0, energy: 10, weight: 9, feast: true },
  { name: "🎄 Roast Goose", price: 30, desc: "With all the trimmings. +80 food, +25 warmth, MUCH rounder", hunger: 80, warmth: 25, energy: 10, weight: 15, feast: true },
];

/** Something Santa digs out of a bin: shown first, then he decides. */
export interface Find {
  icon: string;
  text: string;
  take: string;
  leave: string;
  onTake: () => void;
  onLeave?: () => void;
  /** Runs after the choice (fishing casts again). */
  after?: () => void;
  /** What Santa mutters afterwards. */
  tookLine: string;
  leftLine: string;
}

/** The light column over the delivery house, tall enough to see from most of the planet. */
const BEACON_HEIGHT = 60;

const BIN_FOOD: Array<{ icon: string; text: string; line: string }> = [
  { icon: "🍬", text: "Half a candy cane. Only slightly licked.", line: "Minty. Mostly." },
  { icon: "🍰", text: "A cold fruitcake. It's always fruitcake.", line: "Indestructible. Like me." },
  { icon: "🥬", text: "Someone's leftover sprouts.", line: "Why do I do this to myself?" },
  { icon: "🍞", text: "A crust of stollen. Festive!", line: "Tastes like Christmas. And bin." },
  { icon: "🥒", text: "Three soggy chips and a pickle.", line: "The pickle was the good part." },
  { icon: "🍕", text: "A slice of pizza, frozen solid.", line: "Pizza-sicle! Crunchy." },
];

const BIN_JUNK: Array<{ icon: string; text: string; take: string; line: string }> = [
  { icon: "🧦", text: "A single stripy sock.", take: "Sniff it", line: "…I regret everything." },
  { icon: "🐟", text: "A fish skeleton, grinning at you.", take: "Grin back", line: "We understand each other." },
  { icon: "💌", text: 'A letter to Santa: "Please get your life together."', take: "Read it again", line: "Fair point, little one." },
  { icon: "🃏", text: "A playing card. The ace of spades.", take: "Stare at it", line: "If only I'd had you that night…" },
];


interface SaveState {
  coins: number;
  owned: ItemId[];
  warmth: number;
  hunger: number;
  energy: number;
  hours: number;
  day: number;
  sticks: number;
  fuel: number;
  won: boolean;
  /** Cans carried, worth a coin each at the recycler. */
  cans: number;
  /** 0..100: how round Santa is. Cold nights thin him out; eating past full fattens him up. */
  weight: number;
  /** Christmas morning has been celebrated (the calendar runs Dec 1 to 24). */
  christmas: boolean;
  /** Parcels delivered on `jobsDay` (the depot has parcelsFor(day) a day). */
  jobsDone: number;
  jobsDay: number;
  /** The first rummage always turns up paper bags. */
  foundBags: boolean;
  /** Santa delivered Christmas on Christmas Eve. */
  eve: boolean;
  /** Village odd jobs done today. */
  shifts: Shifts;
  /** What last night left to deal with (snow, soggy flaps, stiffness). */
  chores: ChoreState;
  /** Villages visited on today's grotto tour. */
  tours: Tours;
}

interface Mission extends MissionCard {
  /** Where the guide arrow points for this mission, if anywhere. */
  pos?: THREE.Vector3;
}

interface Delivery {
  house: House;
  pay: number;
  /** Seconds left for the speedy-delivery tip. */
  timeLeft: number;
}

/** Something Santa is busy doing in place: singing at a door or begging on a bench. */
type Activity =
  | { kind: "sing"; house: House; until: number; title: string }
  | { kind: "beg"; bench: Spot; nextRoll: number; earned: number }
  | { kind: "rummage"; until: number; find: Find; choosing: boolean }
  /** Full suit only: children queue up at the bench to tell Santa their wishes. */
  | { kind: "wishes"; bench: Spot; nextKid: number; earned: number; kid: Kid | null; from: THREE.Vector3; stage: "coming" | "wish" | "reply"; stageUntil: number; wish: string }
  /** Hands out over the flames, warming up much faster than just standing near. */
  | { kind: "warm" }
  /** Busy with his hands for a moment (building a snowman). */
  | { kind: "perform"; until: number; text: string; then?: () => void };

const SING_LINES: Record<string, string> = {
  "Jingle Bells": "♪ Jingle bells, jingle bells… ♪",
  "Deck the Halls": "♪ Deck the halls with boughs of holly… ♪",
  "We Wish You a Merry Christmas": "♪ We wish you a merry Christmas… ♪",
  "Joy to the World": "♪ Joy to the world… ♪",
};

const BEG_LINES = [
  "A kind elf drops a coin in your cup.",
  "\"Merry Christmas, mister!\"",
  "Someone tosses you a coin. Bless them!",
  "A little girl gives you a coin and a pat on the head.",
  "\"Here you go, old timer.\"",
  "A snowman-shaped coin! Still counts.",
];
const WISHES = [
  "A pony! A real one!",
  "A sled that goes REALLY fast.",
  "Can my brother be a cat?",
  "A dinosaur. Just a small one.",
  "Snow that tastes like ice cream!",
  "A telescope, to see your workshop!",
  "A drum kit. Mum said ask you.",
  "That you get your sleigh back!",
  "A puppy that never grows up.",
  "Socks. …Just kidding! A robot!",
];

const SANTA_REPLIES = ["Ho ho ho! I'll see what I can do.", "Have you been good this year?", "Ho ho! Write it down for the elves!", "Ooh, a fine wish!"];

/** What passers-by say about Santa's outfit, now and then. */
const REMARKS = {
  underpants: [
    "Sir! It's minus twenty!",
    "Mummy, why is that man in his pants?",
    "Nice knees, grandpa!",
    "I'm calling someone. I don't know who.",
    "Put. It. Away.",
    "Is this an art thing?",
  ],
  barefoot: ["No shoes? In THIS snow?", "Your toes are blue, mister.", "Hope you like frostbite!"],
  paper: [
    "Are those… shopping bags? On your feet?",
    "Lovely shoes. Very… crinkly.",
    "Rustle rustle, here comes Mr. Bags.",
    "Paper boots? Bold choice in a blizzard.",
    "My groceries came in those!",
  ],
  sack: ["Is he wearing a potato sack?", "Itchy trousers, mate?", "Nice sack. Very… roomy."],
  poncho: ["Is that a bin bag?!", "Taking yourself out with the rubbish?", "Rubbish day is Tuesday, pal."],
  cosy: ["Is that a TEA COSY on his head?", "Someone's missing their teapot.", "Cosy hat! …is that a tea cosy?"],
  suit: ["Is that… SANTA?!", "Looking sharp, Mr. Claus!", "Ooh, someone's back on his feet!", "Love the suit, Santa!"],
} as const;

const BEG_SNARKS = ["An elf walks by: \"Get a job, Claus!\"", "A reindeer stares at you. Awkward.", "\"Aren't you… no, can't be.\""];

interface Action {
  pos: THREE.Vector3;
  radius: number;
  label: string;
  run?: () => void;
  /** Counts as this much closer when actions overlap (the fire beats the box next to it). */
  priority?: number;
}

function freshState(): SaveState {
  return { coins: 0, owned: [], warmth: 80, hunger: 70, energy: 90, hours: 8, day: 1, sticks: 0, fuel: 60, won: false, christmas: false, weight: 75, cans: 0, jobsDone: 0, jobsDay: 1, foundBags: false, eve: false, shifts: { day: 0, done: [], fish: 0 }, chores: { ...NO_CHORES }, tours: { day: 0, done: [] } };
}

export function hasSave(): boolean {
  return !!localStorage.getItem(SAVE_KEY);
}

export class Game {
  private s: SaveState = freshState();
  private delivery: Delivery | null = null;
  private busy = false;
  private started = false;
  private readonly keys = new Set<string>();
  private readonly hud = new Hud();
  private readonly shopMenu = new ShopMenu();
  readonly audio = new GameAudio();
  private readonly touch = new TouchControls(() => this.interact());
  private readonly sky: Sky;
  private readonly minimap: Minimap;
  private readonly favours: Favours;
  private readonly beacon: THREE.Mesh;
  private camDistance = 8;
  private readonly camUp = new THREE.Vector3(0, 1, 0);
  /** Horizontal look direction of the orbit camera (tangent at Santa); mouse yaw turns it. */
  private readonly camFwd = new THREE.Vector3(0, 0, 1);
  private camPitch = 0.42;
  private readonly canvas = document.getElementById("game") as HTMLCanvasElement;
  private elapsed = 0;
  private current: Action | null = null;
  private intro: Intro | null = null;
  private finale: Finale | null = null;
  private activity: Activity | null = null;
  private sayUntil = 0;
  private readonly findCard = document.getElementById("find")!;
  private readonly bubble = document.getElementById("bubble")!;
  private readonly kidBubble = document.getElementById("kid-bubble")!;
  private readonly folkBubble = document.getElementById("folk-bubble")!;
  /** An elf passing remark on Santa's outfit, and when the next one may come. */
  private remark: { walker: Walker; until: number } | null = null;
  private nextRemark = 20;
  private readonly kids: Kids;
  private readonly jobs: OddJobs;
  private readonly chores: Chores;
  private readonly tour: Tour;
  /** Kids who ran out to dance to a carol, sent home when the song ends. */
  private carolKids: Kid[] = [];
  private flashback: Flashback | null = null;
  private readonly mainScene: THREE.Scene;

  constructor(
    scene: THREE.Scene,
    private readonly camera: THREE.PerspectiveCamera,
    private readonly planet: Planet,
    private readonly world: World,
    private readonly player: Player,
  ) {
    this.mainScene = scene;
    this.sky = new Sky(scene);
    scene.add(player.root);

    this.minimap = new Minimap(document.getElementById("minimap") as HTMLCanvasElement, world);
    this.kids = new Kids(planet, scene);
    this.favours = new Favours(world, planet, scene, {
      pay: (coins, text, extra) => {
        this.s.coins += coins;
        if (extra?.hunger) this.s.hunger = clamp(this.s.hunger + extra.hunger);
        if (extra?.warmth) this.s.warmth = clamp(this.s.warmth + extra.warmth);
        this.audio.coin();
        this.audio.elfVoice(true);
        this.hud.toast(text, "good");
        this.save();
      },
      say: (text) => this.hud.toast(text),
      perform: (seconds, text, facing) => this.perform(seconds, text, facing, "dig"),
      collider: (pos, radius, add) => {
        if (add) this.world.colliders.push({ pos: pos.clone(), radius });
        else {
          const i = this.world.colliders.findIndex((c) => c.pos.distanceTo(pos) < 0.01);
          if (i >= 0) this.world.colliders.splice(i, 1);
        }
      },
    }, this.kids);
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const game = this;
    this.jobs = new OddJobs(world, planet, scene, {
      get player() {
        return game.player;
      },
      get day() {
        return game.s.day;
      },
      get shifts() {
        return game.s.shifts;
      },
      get hasTrousers() {
        return game.owns("pants") || game.owns("sack");
      },
      gain: (g) => {
        if (g.coins) {
          this.s.coins += g.coins;
          this.hud.bump("coins");
        }
        if (g.hunger) this.s.hunger = clamp(this.s.hunger + g.hunger);
        if (g.cans) this.s.cans = Math.min(MAX_CANS, this.s.cans + g.cans);
        this.save();
      },
      toast: (text, kind) => this.hud.toast(text, kind),
      say: (text, seconds) => this.say(text, seconds),
      offer: (find) => {
        this.activity = { kind: "rummage", until: this.elapsed, find, choosing: false };
      },
      releaseMouse: () => this.releaseMouse(),
      sound: (name) => this.audio[name](),
    });
    this.tour = new Tour(world, this.kids, {
      get player() {
        return game.player;
      },
      get tours() {
        return game.s.tours;
      },
      get day() {
        return game.s.day;
      },
      get ready() {
        return game.owns("sleigh") && game.owns("reindeer") && game.fullSuit && !game.christmasEve;
      },
      get kidsAbout() {
        return game.kidsAbout;
      },
      pay: (c) => {
        this.s.coins += c;
        this.audio.coin();
        this.hud.bump("coins");
      },
      say: (text, seconds) => this.say(text, seconds),
      toast: (text, kind) => this.hud.toast(text, kind),
      bells: () => this.audio.bells(),
      kidVoice: () => this.audio.elfVoice(true),
      merry: () => this.audio.voice("merry", 0.8),
      wishBubble: (kid, text) => {
        if (!kid) return this.kidBubble.classList.add("hidden");
        this.kidBubble.textContent = `"${text}"`;
        this.kidBubble.classList.remove("hidden");
        this.placeOver(this.kidBubble, kid.limbs.head, 0.6);
      },
      save: () => this.save(),
    });
    this.chores = new Chores(world, this.kids, {
      get player() {
        return game.player;
      },
      get chores() {
        return game.s.chores;
      },
      owns: (id) => this.owns(id),
      get fireLit() {
        return game.s.fuel > 0;
      },
      get fullSuit() {
        return game.fullSuit;
      },
      gainEnergy: (n) => (this.s.energy = clamp(this.s.energy + n)),
      passTime: (h) => (this.s.hours += h),
      say: (text, seconds) => this.say(text, seconds),
      toast: (text, kind) => this.hud.toast(text, kind),
      sound: (name) => this.audio[name](),
      perform: (seconds, text, facing, pose, then) => this.perform(seconds, text, facing, pose, then),
    });
    world.folk.onStep = (pos) => this.audio.folkStep(1 - this.player.pos.distanceTo(pos) / 12);

    this.beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, BEACON_HEIGHT, 8, 1, true), // tall enough to peek over the horizon
      new THREE.MeshBasicMaterial({ color: "#ffd34e", transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide, fog: false }),
    );
    this.beacon.visible = false;
    scene.add(this.beacon);

    this.bindInput();
    this.findCard.addEventListener("pointerdown", () => this.chooseFind(true));
    this.player.onStep = () => this.audio.step();
    const mute = document.getElementById("btn-mute")!;
    const showMute = () => (mute.textContent = this.audio.muted ? "🔇" : "🔊");
    showMute();
    mute.addEventListener("click", () => {
      this.audio.toggleMute();
      showMute();
    });
    this.toggleMute = () => {
      this.audio.toggleMute();
      showMute();
    };
    this.player.spawn(world.spawnDir, world.depot.pos);
    this.applyOwned();
    this.resetCamera();
  }

  // ------------------------------------------------------------------ lifecycle

  private toggleMute: () => void = () => {};

  start(loadSave: boolean): void {
    this.audio.unlock();
    this.s = freshState();
    if (loadSave) {
      try {
        Object.assign(this.s, JSON.parse(localStorage.getItem(SAVE_KEY) ?? "{}"));
      } catch {
        /* corrupt save: start fresh */
      }
    }
    this.delivery = null;
    this.player.setCarrying(false);
    this.player.spawn(this.world.spawnDir, this.world.depot.pos);
    this.applyOwned();
    if (loadSave) {
      this.resetCamera();
      this.begin(true);
    } else {
      // New game: flashback to the poker game, then wake up in the box at dawn.
      this.s.hours = 7.4;
      this.s.fuel = 12; // the fire burned down overnight: keeping it alive is the first job
      this.flashback = new Flashback(this.audio);
    }
  }

  /** Hand control to the player. */
  private begin(loaded: boolean): void {
    this.started = true;
    this.hud.show();
    this.touch.show(true);
    this.chores.sync();
    if (loaded) {
      this.hud.toast(`Welcome back! ${countdown(this.s.day)}.`);
    } else {
      this.hud.toast("Rock bottom. Time to earn it all back before Christmas.");
    }
  }

  /** What to draw this frame: the flashback has its own little scene. */
  get view(): { scene: THREE.Scene; camera: THREE.Camera } {
    return this.flashback ? { scene: this.flashback.scene, camera: this.flashback.camera } : { scene: this.mainScene, camera: this.camera };
  }

  /** End (or skip) the opening: flashback and wake-up scene. */
  private endIntro(): void {
    if (!this.intro && !this.flashback) return;
    this.flashback?.finish();
    this.flashback = null;
    this.intro?.finish();
    this.intro = null;
    document.getElementById("fade")!.classList.remove("on");
    document.getElementById("skip")!.classList.add("hidden");
    const stand = this.world.bed.obj.localToWorld(STAND_POS.clone());
    this.player.spawn(stand.normalize(), this.world.depot.pos);
    this.resetCamera();
    this.begin(false);
  }

  private save(): void {
    localStorage.setItem(SAVE_KEY, JSON.stringify(this.s));
  }

  /** Wearing something on the legs and something on the body: decent enough to work. */
  private get dressed(): boolean {
    return (this.owns("pants") || this.owns("sack")) && (this.owns("coat") || this.owns("poncho"));
  }

  /** Boots, trousers, coat and hat: he looks like Santa again, and the kids notice. */
  private get fullSuit(): boolean {
    return (["boots", "pants", "coat", "hat"] as const).every((id) => this.owns(id));
  }

  /** Children are out in daylight, and not in a blizzard. */
  private get kidsAbout(): boolean {
    return this.sky.night < 0.55 && this.storm < 0.4;
  }

  private get covered(): boolean {
    return this.owns("coat") || this.owns("poncho");
  }

  /** What Santa still lacks to deliver Christmas (empty when ready). */
  private christmasMissing(): string[] {
    const missing: string[] = [];
    if (!(["boots", "pants", "coat", "hat"] as const).every((id) => this.owns(id))) missing.push("the full suit");
    if (!this.owns("sleigh")) missing.push("the sleigh");
    if (!this.owns("reindeer")) missing.push("the reindeer");
    if (this.s.weight < ROUND_ENOUGH) missing.push(`a round belly (${Math.round(this.s.weight)}/${ROUND_ENOUGH})`);
    return missing;
  }

  private get christmasEve(): boolean {
    return this.s.day === 24 && this.s.hours >= 17 && !this.s.eve;
  }

  private startFinale(): void {
    if (this.busy) return;
    this.busy = true;
    this.stopActivity();
    if (this.delivery) {
      this.delivery = null;
      this.player.setCarrying(false);
    }
    this.s.hours = Math.max(this.s.hours, 22);
    // Off the ground at last: into the sleigh parked at camp.
    this.tour.close();
    this.tour.riding = false;
    this.world.parkSleigh(false, false);
    this.player.setSleigh(true);
    this.player.setReindeer(this.owns("reindeer"));
    this.finale = new Finale(this.player, this.world, this.camera, this.audio, this.mainScene);
  }

  private async endFinale(): Promise<void> {
    const f = this.finale;
    if (!f) return;
    this.finale = null;
    f.finish();
    this.player.setSleigh(false);
    this.player.setReindeer(false);
    this.world.parkSleigh(this.owns("sleigh"), this.owns("reindeer"));
    this.resetCamera();
    const s = this.s;
    s.eve = true;
    s.christmas = true;
    s.day = 25;
    s.hours = 9;
    this.save();
    this.audio.voice("hohoho");
    const left = PAWN_ITEMS.filter((it) => !isJunk(it) && !this.owns(it.id)).length;
    await this.hud.fade(
      `🎄 Merry Christmas! 🎄<br><small>Santa delivered a present to all ${f.total} homes.<br>From a cardboard box to Christmas Eve, the hard way. Ho ho ho!${left ? "" : "<br>And everything is back where it belongs."}<br><br>Thanks for playing Ho Ho Hobo</small>`,
      () => {},
      6500,
    );
    this.busy = false;
  }

  private parcelsLeft(): number {
    if (this.s.jobsDay !== this.s.day) {
      this.s.jobsDay = this.s.day;
      this.s.jobsDone = 0;
    }
    return parcelsFor(this.s.day) - this.s.jobsDone;
  }

  private owns(id: ItemId): boolean {
    return this.s.owned.includes(id);
  }

  private setWeight(w: number): void {
    this.s.weight = clamp(w);
    this.player.setWeight(this.s.weight);
  }

  private applyOwned(): void {
    this.player.setOutfit({
      boots: this.owns("boots"), pants: this.owns("pants"), coat: this.owns("coat"), hat: this.owns("hat"),
      paper: this.owns("paper"), sack: this.owns("sack"), poncho: this.owns("poncho"), cosy: this.owns("cosy"),
    });
    const box = this.world.bed.obj;
    box.getObjectByName("Lining")!.visible = this.owns("lining");
    box.getObjectByName("Quilt")!.visible = this.owns("quilt") && !this.owns("bag");
    box.getObjectByName("Tarp")!.visible = this.owns("tarp");
    this.world.fire.reflector.visible = this.owns("reflector");
    this.player.setWeight(this.s.weight);
    this.world.parkSleigh(this.owns("sleigh"), this.owns("reindeer"));
    this.world.sleepingBag.visible = this.owns("bag");
    if (this.owns("cabin")) this.world.showCabin();
  }

  // ------------------------------------------------------------------ input

  private bindInput(): void {
    addEventListener("keydown", (e) => {
      this.keys.add(e.code);
      if (this.intro || this.flashback) {
        if (!e.repeat) this.endIntro();
        return;
      }
      if (this.finale) {
        if (e.code === "Escape" && !e.repeat) void this.endFinale();
        return;
      }
      if (!this.started || e.repeat) return;
      if (this.jobs.wrap.isOpen) return; // the wrapping shed handles its own keys
      if (this.shopMenu.isOpen) {
        if (e.code === "Escape" || e.code === "KeyE") this.shopMenu.close();
        const n = Number(e.key);
        if (n >= 1 && n <= 9) this.shopMenu.press(n - 1);
        return;
      }
      if ((e.code === "KeyQ" || e.code === "Escape") && this.activity?.kind === "rummage" && this.activity.choosing) this.chooseFind(false);
      if (e.code === "KeyE" || e.code === "Space") this.interact();
      if (e.code === "KeyM") this.toggleMute();
    });
    addEventListener("keyup", (e) => this.keys.delete(e.code));
    addEventListener("pointerdown", () => (this.intro || this.flashback) && this.endIntro());
    addEventListener("blur", () => this.keys.clear());
    // Mouse look: click the game to capture the mouse (Esc releases it).
    this.canvas.addEventListener("click", () => {
      if (this.started && !this.busy && !this.shopMenu.isOpen && !this.touch.enabled && !document.pointerLockElement) {
        void this.canvas.requestPointerLock();
      }
    });
    addEventListener("mousemove", (e) => {
      if (document.pointerLockElement === this.canvas) this.look(e.movementX, e.movementY);
    });
    addEventListener("wheel", (e) => {
      this.camDistance = THREE.MathUtils.clamp(this.camDistance + Math.sign(e.deltaY) * 0.8, 4.5, 16);
    });
  }

  private axis(neg: string[], pos: string[]): number {
    return (pos.some((k) => this.keys.has(k)) ? 1 : 0) - (neg.some((k) => this.keys.has(k)) ? 1 : 0);
  }

  // ------------------------------------------------------------------ frame

  update(dt: number): void {
    this.elapsed += dt;
    const paused = !this.started || this.busy || this.shopMenu.isOpen || this.jobs.wrap.isOpen;

    if (!paused) {
      // Camera-relative movement: W/S along the view, A/D sideways. Arrow left/right turn the camera.
      const p = this.player;
      const camTurn = this.axis(["ArrowRight"], ["ArrowLeft"]);
      if (camTurn) this.camFwd.applyAxisAngle(p.up, camTurn * 2.2 * dt);
      const look = this.touch.takeLook();
      if (look.x || look.y) this.look(look.x * 1.6, look.y * 1.6);
      toTangent(this.camFwd, p.up);
      let forward = THREE.MathUtils.clamp(this.axis(["KeyS", "ArrowDown"], ["KeyW", "ArrowUp"]) + this.touch.throttle, -1, 1);
      // In the sleigh, back is the brake: it slows the sleigh down instead of turning it round.
      const braking = this.tour.riding && (this.keys.has("KeyS") || this.keys.has("ArrowDown"));
      if (braking) forward = Math.max(forward, 0);
      p.braking = braking;
      const strafe = THREE.MathUtils.clamp(this.axis(["KeyA"], ["KeyD"]) + this.touch.turn, -1, 1);
      const right = new THREE.Vector3().crossVectors(this.camFwd, p.up);
      const move = this.camFwd.clone().multiplyScalar(forward).addScaledVector(right, strafe);
      if (move.lengthSq() > 1) move.normalize();
      let moving = move.lengthSq() > 0.0025;
      if (moving && (this.activity?.kind === "beg" || this.activity?.kind === "wishes" || this.activity?.kind === "warm")) this.stopActivity();
      if (moving && !this.activity && this.jobs.seated) this.jobs.standUp();
      if (moving && this.activity?.kind === "rummage" && this.activity.choosing) this.chooseFind(false); // walking off leaves it
      if (this.activity) moving = false; // singing: stay put until the song is done
      const runKey = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touch.run;
      // Running burns food; on an empty belly there's nothing left to run on.
      const famished = this.s.hunger < 10;
      if (runKey && moving && famished && !this.player.riding && this.elapsed > this.tooHungryAt) {
        this.tooHungryAt = this.elapsed + 12;
        this.say("Too hungry to run… need a bite.", 1.8);
      }
      const running = !this.player.riding && moving && runKey && this.s.energy > 5 && !famished;
      if (this.chores.buried || this.chores.beingDugOut) moving = false; // stuck in the snow drift
      // The sleigh stays parked at camp, but owning it puts a spring in his step (Christmas magic).
      const magic = this.owns("reindeer") ? 1.35 : this.owns("sleigh") ? 1.2 : 1;
      // At a grotto stop the sleigh stays put; holding a direction for a moment drives off.
      if (this.tour.open) {
        this.driveOffFor = moving ? this.driveOffFor + dt : 0;
        if (this.driveOffFor > 0.7) this.tour.close();
        moving = false;
      }
      const speed = this.tour.riding ? 9.5 : (running ? 7 : 4.2) * magic * this.chores.speedFactor;
      this.player.update(dt, moving ? move : null, speed, this.world.colliders);

      this.s.hours += dt * HOURS_PER_SECOND;
      if (this.s.hours >= 24) {
        this.s.hours -= 24;
        this.s.day++;
        if (this.s.day === 25) void this.christmasMorning();
      }
      this.favours.refresh(this.s.day, this.s.day >= 24);
      this.jobs.update(dt);
      this.tour.update(dt);
      if (this.tour.riding) this.sleighPickup();
      this.chores.update(dt, this.activity?.kind === "warm");
      this.tickSurvival(dt, running && Math.abs(this.player.speed) > 1);
      this.updateActivity();
      if (this.delivery) this.delivery.timeLeft -= dt;
      this.respawnThings();
    } else if (this.finale) {
      this.finale.update(dt);
      if (this.finale.done) void this.endFinale();
    } else if (this.flashback) {
      this.flashback.update(dt);
      if (this.flashback.done) {
        this.flashback = null;
        this.intro = new Intro(this.player, this.world, this.camera, this.audio);
      }
    } else if (this.intro) {
      this.intro.update(dt);
      if (this.intro.done) this.endIntro();
    } else {
      this.player.update(dt, null, 0, []);
    }

    this.updateFire(dt);
    this.audio.update(dt, {
      night: this.sky.night,
      fireDistance: this.s.fuel > 0 ? this.player.pos.distanceTo(this.world.fire.pos) : Infinity,
      ridingSpeed: this.player.riding && !paused ? Math.abs(this.player.speed) : 0,
      storm: this.storm,
    });
    this.sky.storm = this.storm;
    this.sky.update(dt, this.s.hours, this.player.pos, this.camera);
    // Nobody strolls about at night or in a blizzard.
    this.world.folk.update(dt, this.storm > 0.4 ? 1 : this.sky.night);
    this.kids.update(dt);
    if (this.started) this.updateRemarks();
    if (this.started) this.favours.update(dt, this.player.pos);
    if (!this.intro && !this.flashback && !this.finale) this.placeCamera(1 - Math.exp(-dt * 14));
    if (this.started) {
      this.updateInteraction();
      this.guideDt = dt;
      this.updateGuide();
      this.updateHud();
    }
  }

  private get storm(): number {
    return this.finale ? 0 : stormAt(this.s.day, this.s.hours);
  }

  private nearFire(): boolean {
    return this.s.fuel > 0 && this.player.pos.distanceTo(this.world.fire.pos) < 4.2;
  }

  private nearCabin(): boolean {
    return this.owns("cabin") && this.player.pos.distanceTo(this.world.cabin.obj.position) < 4.5;
  }

  /** How long a direction has been held at a grotto stop (long enough, and Santa drives off). */
  private driveOffFor = 0;
  /** When Santa last grumbled that he's too hungry to run. */
  private tooHungryAt = 0;

  private tickSurvival(dt: number, running: boolean): void {
    const s = this.s;
    const night = this.sky.night;
    // In just underpants the cold bites; every piece of clothing and a round belly help.
    // Each slot: the real thing, or junk that does about half as much.
    const slot = (real: ItemId, junk: ItemId, warmth: number) => (this.owns(real) ? warmth : this.owns(junk) ? warmth * 0.5 : 0);
    const clothes = 1.45 - slot("boots", "paper", 0.12) - slot("pants", "sack", 0.15) - slot("coat", "poncho", 0.3) - slot("hat", "cosy", 0.13);
    const skinny = 1 + (1 - s.weight / 100) * 0.5;
    const still = this.activity?.kind === "beg" ? 1.3 : 1; // sitting still on a cold bench
    // Balance: in underpants a full warmth bar lasts ~100 s by day and ~40 s at night;
    // fully dressed, ~220 s and ~85 s. Plan the route past a fire or the cocoa stand.
    const blizzard = 1 + 1.3 * this.storm;
    let cold = (0.6 + 1.0 * night) * clothes * skinny * still * blizzard;
    if (this.tour.riding) cold *= 0.5; // tucked under the sleigh's fur rug
    if (this.activity?.kind === "warm") cold = -18;
    else if (this.nearFire()) cold = -6;
    else if (this.nearCabin()) cold = -3;
    else if (this.player.pos.distanceTo(this.world.food.obj.position) < 3.5) cold = -1.5; // the cocoa stand's urn
    // A sprint warms him a little: food turned into heat. Not enough to replace a fire,
    // but enough to make it there when he's about to freeze.
    if (running && cold > 0) cold -= 0.7;
    s.warmth = clamp(s.warmth - cold * dt);
    s.hunger = clamp(s.hunger - (running ? 0.5 : 0.16) * dt);
    s.energy = clamp(s.energy - (running ? 0.5 : 0.22) * dt);
    // The storm whips the fire up and burns through the wood (the reflector shields it a bit).
    const gale = 1 + this.storm * (this.owns("reflector") ? 0.4 : 0.8);
    s.fuel = clamp(s.fuel - (this.owns("reflector") ? 0.2 : 0.3) * gale * dt);
    if (s.hunger < 15) this.setWeight(s.weight - 0.05 * dt);

    if (s.warmth <= 0) this.collapse("Santa froze stiff");
    else if (s.hunger <= 0) this.collapse("Santa fainted from hunger");
    else if (s.energy <= 0) this.collapse("Santa fell asleep in a snowdrift");
  }

  private updateFire(dt: number): void {
    const { flame, light } = this.world.fire;
    const lit = this.s.fuel > 0;
    flame.visible = lit;
    const size = lit ? 0.45 + (this.s.fuel / 100) * 0.75 : 0;
    const flicker = 1 + Math.sin(this.elapsed * 13) * 0.06 + Math.sin(this.elapsed * 23.7) * 0.05;
    flame.scale.set(size * (2 - flicker), size * flicker, size * (2 - flicker));
    flame.rotation.y += dt * 1.5;
    light.intensity = lit ? (6 + 10 * this.sky.night) * size * flicker : 0;
  }

  /** In the sleigh, Santa scoops up firewood and cans as he glides past. */
  private sleighPickup(): void {
    const pos = this.player.pos;
    if (this.s.sticks < MAX_STICKS) for (const p of this.world.sticks) if (p.obj.visible && p.pos.distanceTo(pos) < 2.2) this.pickSticks(p);
    if (this.s.cans < MAX_CANS) for (const c of this.world.cans) if (c.obj.visible && c.pos.distanceTo(pos) < 2.2) this.pickCan(c);
  }

  private respawnThings(): void {
    for (const p of [...this.world.sticks, ...this.world.cans]) {
      if (!p.obj.visible && this.elapsed >= p.respawnAt) p.obj.visible = true;
    }
  }

  /** Third-person orbit camera around Santa, aimed by the mouse (yaw = camFwd, pitch). */
  private placeCamera(blend: number): void {
    const p = this.player;
    toTangent(this.camFwd, p.up);
    const d = this.camDistance;
    const pivot = p.pos.clone().addScaledVector(p.up, 1.4);
    const desired = pivot
      .clone()
      .addScaledVector(this.camFwd, -Math.cos(this.camPitch) * d)
      .addScaledVector(p.up, Math.sin(this.camPitch) * d);
    this.camera.position.lerp(desired, blend);
    this.camUp.lerp(p.up, blend).normalize();
    this.camera.up.copy(this.camUp);
    this.camera.lookAt(pivot);
  }

  /** Snap the camera behind Santa (after spawning). */
  private resetCamera(): void {
    this.camFwd.copy(this.player.fwd);
    this.camPitch = 0.42;
    this.camUp.copy(this.player.up);
    this.placeCamera(1);
  }

  private look(dx: number, dy: number): void {
    this.camFwd.applyAxisAngle(this.player.up, -dx * 0.0025);
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * 0.0025, -0.12, 1.25);
  }

  private releaseMouse(): void {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  // ------------------------------------------------------------------ interaction

  private actions(): Action[] {
    const w = this.world;
    const s = this.s;
    const list: Action[] = [];
    // Out on the grotto tour, the sleigh's for grottos (and getting back to camp).
    if (this.tour.riding) return this.tour.open ? [] : this.tour.actions();
    list.push(...this.tour.actions());

    // No sleeping through Christmas Eve when Santa's ready to fly.
    const eveReady = this.christmasEve && this.christmasMissing().length === 0;
    const sleepy = (s.hours >= 19 || s.hours < 5 || s.energy < 35) && !eveReady;
    const bedLabel = sleepy ? (this.owns("bag") ? "Crawl into your sleeping bag" : "Sleep in your cardboard box") : "Not sleepy yet (after 19:00)";
    // A box under snow (or with Santa still in it) is for digging out, nothing else.
    if (!this.chores.boxBlocked) list.push(
      eveReady
        ? { pos: w.bed.pos, radius: 1.8, label: "Not tonight! It's Christmas Eve. To the Gift Depot!" }
        : sleepy
        ? { pos: w.bed.pos, radius: 1.8, label: bedLabel, run: () => this.sleep(false), priority: 2.5 } // bedtime: the box beats warming hands (but not adding wood)
        : this.storm > 0.3
        ? { pos: w.bed.pos, radius: 1.8, label: "Crawl into the box and wait out the blizzard", run: () => this.waitOutStorm(), priority: 2.5 }
        : { pos: w.bed.pos, radius: 1.8, label: "Fix up your shelter", run: () => this.openShelter() },
    );
    if (this.owns("cabin")) {
      // Everything back where it belongs: no need to wait around, sleep till the big night.
      if (this.readyForEve) list.push({ pos: w.cabin.pos, radius: 2.2, label: "🎄 Sleep until Christmas Eve, then fly!", run: () => this.skipToEve(), priority: 1 });
      else list.push({ pos: w.cabin.pos, radius: 2.2, label: sleepy ? "Sleep in your cozy cabin" : "Your cabin (sleep after 19:00)", run: sleepy ? () => this.sleep(true) : undefined });
    }

    // The fire sits right in front of the box. Carrying sticks, feeding the fire always comes first
    // (even at bedtime: wood in, then bed); otherwise the box gets its turn at bedtime.
    if (s.sticks > 0) list.push({ pos: w.fire.pos, radius: 2.4, label: `Add firewood (${s.sticks}) · 🔥 ${Math.ceil(s.fuel)}%`, run: () => this.feedFire(), priority: 10 });
    else if (s.fuel > 0) list.push({ pos: w.fire.pos, radius: 2.4, label: s.warmth < 98 ? "Warm your hands by the fire" : "Toasty warm already", run: s.warmth < 98 ? () => this.startWarming() : undefined, priority: 1 });
    else list.push({ pos: w.fire.pos, radius: 2.4, label: "The fire is out. Find sticks!", priority: 1 });

    if (s.sticks < MAX_STICKS) {
      for (const pile of w.sticks) if (pile.obj.visible) list.push({ pos: pile.pos, radius: 1.6, label: "Pick up sticks", run: () => this.pickSticks(pile) });
    }
    if (s.cans < MAX_CANS) {
      for (const can of w.cans) if (can.obj.visible) list.push({ pos: can.pos, radius: 1.4, label: "Pick up the can", run: () => this.pickCan(can) });
    }
    if (s.cans > 0) {
      list.push({ pos: w.recycler.pos, radius: 2.0, label: `Recycle ${s.cans} can${s.cans > 1 ? "s" : ""} for 🪙 ${s.cans}`, run: () => this.recycle() });
    }
    for (const bench of w.benches) {
      if (this.fullSuit) list.push({ pos: bench.pos, radius: 1.8, label: "🎅 Sit down and hear children's wishes", run: () => this.startWishes(bench) });
      else list.push({ pos: bench.pos, radius: 1.8, label: "Sit down and beg for coins", run: () => this.startBegging(bench) });
    }
    if (!this.christmasEve) list.push(...this.favours.actions());
    list.push(...this.jobs.actions());
    list.push(...this.chores.actions());
    for (const house of w.houses) {
      if (house.sungDay === s.day || this.delivery?.house === house || this.favours.asking(house)) continue;
      list.push({ pos: house.door, radius: 1.8, label: `Sing a carol for ${house.family}`, run: () => this.startSinging(house) });
    }

    if (this.christmasEve) {
      const missing = this.christmasMissing();
      list.push(
        missing.length
          ? { pos: w.depot.pos, radius: 2.4, label: `Christmas Eve! Still missing ${missing.join(", ")}` }
          : { pos: w.depot.pos, radius: 2.4, label: "Load every present: deliver Christmas! 🎅", run: () => this.startFinale() },
      );
    } else if (!this.delivery) {
      const left = this.parcelsLeft();
      list.push(
        !this.dressed
          ? { pos: w.depot.pos, radius: 2.4, label: "\"Not in your underpants, mister!\" (need trousers + a coat)" }
          : left <= 0
            ? { pos: w.depot.pos, radius: 2.4, label: "No parcels left today. Come back tomorrow!" }
            : { pos: w.depot.pos, radius: 2.4, label: `Pick up a delivery job (${left} left today)`, run: () => this.takeDelivery() },
      );
    }
    if (this.delivery) {
      const h = this.delivery.house;
      list.push({ pos: h.pos, radius: 2.4, label: `Deliver the present to ${h.family}`, run: () => this.deliver() });
    }

    list.push({ pos: w.shop.pos, radius: 2.4, label: "Browse the pawn shop", run: () => this.openPawnShop() });
    list.push({ pos: w.food.pos, radius: 2.2, label: "Buy something warm", run: () => this.openFoodStand() });

    for (const bin of w.bins) {
      const ready = this.elapsed >= bin.readyAt;
      list.push({ pos: bin.pos, radius: 1.6, label: ready ? "Rummage through the bin" : "Picked clean, for now", run: ready ? () => this.rummage(bin) : undefined });
    }
    return list;
  }

  private updateInteraction(): void {
    let best: Action | null = null;
    let bestD = Infinity;
    const act = this.activity;
    if (this.chores.beingDugOut) {
      best = null; // the kids are on it
    } else if (!act && this.chores.buried) {
      best = this.chores.buriedAction();
    } else if (act?.kind === "beg") {
      const nobody = this.sky.night > 0.55 ? " · nobody's about at night" : "";
      best = { pos: this.player.pos, radius: 1, label: `Begging… 🪙 ${act.earned} so far${nobody} (E to get up)`, run: () => this.stopActivity() };
    } else if (act?.kind === "wishes") {
      const nobody = this.kidsAbout ? "" : " · the kids are home now";
      best = { pos: this.player.pos, radius: 1, label: `Hearing wishes… 🪙 ${act.earned}${nobody} (E to get up)`, run: () => this.stopActivity() };
    } else if (act?.kind === "warm") {
      best = { pos: this.player.pos, radius: 1, label: `Warming up… 🌡️ ${Math.round(this.s.warmth)}% (E or move to stop)`, run: () => this.stopActivity() };
    } else if (!act && this.jobs.seated) {
      best = this.jobs.seatedAction();
    } else if (act) {
      best = null; // singing or rummaging: the bubble or find card over Santa's head says it all
    } else if (!this.busy && !this.shopMenu.isOpen) {
      for (const a of this.actions()) {
        if (this.sayUntil && !a.run) continue; // let Santa's mutter be seen; only real actions cut it short
        const d = this.player.pos.distanceTo(a.pos);
        const rank = d - (a.priority ?? 0);
        if (d < a.radius && rank < bestD) {
          best = a;
          bestD = rank;
        }
      }
    }
    this.current = best;
    this.hud.setPrompt(best ? best.label : null);
    if (best && this.sayUntil && !this.activity) this.sayUntil = this.elapsed; // the prompt takes over
  }

  private interact(): void {
    if (this.busy) return;
    if (this.activity?.kind === "rummage") {
      if (this.activity.choosing) this.chooseFind(true);
      return;
    }
    this.current?.run?.();
  }

  private pickSticks(pile: World["sticks"][number]): void {
    const take = Math.min(2 + Math.floor(Math.random() * 2), MAX_STICKS - this.s.sticks);
    this.s.sticks += take;
    pile.obj.visible = false;
    pile.respawnAt = this.elapsed + 70 + Math.random() * 40;
    this.hud.bump("sticks");
    this.audio.pickup();
  }

  private pickCan(can: World["cans"][number]): void {
    this.s.cans++;
    can.obj.visible = false;
    can.respawnAt = this.elapsed + 180 + Math.random() * 120;
    this.audio.clank();
    this.hud.bump("cans");
  }

  private recycle(): void {
    const n = this.s.cans;
    this.s.cans = 0;
    this.s.coins += n;
    this.audio.clank();
    setTimeout(() => this.audio.coin(), 300);
    this.hud.toast(`Clunk clunk… the Recycle-o-matic pays 🪙 ${n}!`, "good");
    this.save();
  }

  private startBegging(bench: Spot): void {
    // Sit in the middle of the bench, facing out.
    const seat = bench.obj.localToWorld(new THREE.Vector3(0, 0, 0.1));
    const facing = bench.obj.localToWorld(new THREE.Vector3(0, 0, 2)).sub(seat);
    this.player.placeAt(seat, facing);
    this.player.pose = "sit";
    this.activity = { kind: "beg", bench, nextRoll: this.elapsed + 1, earned: 0 };
    this.hud.toast("You hold out your cup and look hopeful…");
  }

  /** Santa works in place for a moment (no moving), then `then` runs. */
  private perform(seconds: number, text: string, facing: THREE.Vector3, pose: "dig" | "warm", then?: () => void): void {
    this.stopActivity();
    this.player.placeAt(this.player.pos, facing.clone().sub(this.player.pos));
    this.player.pose = pose;
    this.activity = { kind: "perform", until: this.elapsed + seconds, text, then };
  }

  private startWarming(): void {
    const fire = this.world.fire.pos;
    this.player.placeAt(this.player.pos, fire.clone().sub(this.player.pos));
    this.player.pose = "warm";
    this.activity = { kind: "warm" };
    this.say(["Ahh… that's the stuff.", "Toasty toes. Well, toes.", "Ooh, warm warm warm."][Math.floor(Math.random() * 3)], 2);
  }

  private startWishes(bench: Spot): void {
    const seat = bench.obj.localToWorld(new THREE.Vector3(0, 0, 0.1));
    const facing = bench.obj.localToWorld(new THREE.Vector3(0, 0, 2)).sub(seat);
    this.player.placeAt(seat, facing);
    this.player.pose = "grotto";
    this.activity = { kind: "wishes", bench, nextKid: this.elapsed + 1.5, earned: 0, kid: null, from: new THREE.Vector3(), stage: "coming", stageUntil: 0, wish: "" };
    this.hud.toast(this.kidsAbout ? "Santa's open for wishes! Ho ho ho!" : "Ho ho… hmm. The kids are all in bed.");
  }

  /** The next child in the queue: walks up, makes a wish, Santa answers, a parent tips. */
  private updateWishes(act: Extract<Activity, { kind: "wishes" }>): void {
    const santa = this.player.pos;
    if (!act.kid) {
      if (this.elapsed < act.nextKid || !this.kidsAbout) return;
      const out = act.bench.obj.localToWorld(new THREE.Vector3((Math.random() - 0.5) * 10, 0, 7 + Math.random() * 3));
      act.from.copy(out);
      const kid = this.kids.spawn(out, santa);
      act.kid = kid;
      act.stage = "coming";
      const spot = act.bench.obj.localToWorld(new THREE.Vector3(0, 0, 1.05));
      this.kids.walkTo(kid, spot, () => {
        if (act !== this.activity) return;
        kid.lookAt = santa.clone();
        this.kids.act(kid, "wave", 0.8, santa);
        act.stage = "wish";
        act.wish = WISHES[Math.floor(Math.random() * WISHES.length)];
        act.stageUntil = this.elapsed + 2.8;
        this.audio.elfVoice(true);
      });
      return;
    }
    const kid = act.kid;
    if (act.stage === "wish") {
      this.kidBubble.textContent = `"${act.wish}"`;
      this.kidBubble.classList.remove("hidden");
      this.placeOver(this.kidBubble, kid.limbs.head, 0.6);
      if (this.elapsed < act.stageUntil) return;
      this.kidBubble.classList.add("hidden");
      act.stage = "reply";
      act.stageUntil = this.elapsed + 2.4;
      this.player.waving = true;
      this.say(SANTA_REPLIES[Math.floor(Math.random() * SANTA_REPLIES.length)], 2.2);
      if (Math.random() < 0.25) this.audio.voice("merry", 0.8);
    } else if (act.stage === "reply" && this.elapsed >= act.stageUntil) {
      this.player.waving = false;
      const c = 2 + Math.floor(Math.random() * 3);
      this.s.coins += c;
      act.earned += c;
      this.audio.coin();
      this.hud.bump("coins");
      this.hud.toast(`A grateful parent slips you 🪙 ${c}`, "good");
      this.kids.act(kid, "cheer", 1.2, santa);
      setTimeout(() => this.kids.leave(kid, act.from), 1200);
      act.kid = null;
      act.nextKid = this.elapsed + 4 + Math.random() * 4;
    }
  }

  private startSinging(house: House): void {
    const towardHouse = house.obj.position.clone().sub(house.door);
    this.player.placeAt(house.door, towardHouse);
    this.player.pose = "sing";
    // The real Santa at the door? The kids come running out to dance.
    if (this.fullSuit && this.kidsAbout) {
      const side = new THREE.Vector3().crossVectors(towardHouse, house.door.clone().normalize()).normalize();
      for (const k of [-1, 1]) {
        const kid = this.kids.spawn(house.door.clone().addScaledVector(towardHouse.clone().normalize(), 0.6), house.door);
        this.carolKids.push(kid);
        this.kids.walkTo(kid, house.door.clone().addScaledVector(side, k * 1.3).addScaledVector(towardHouse.clone().normalize(), -0.9), () => this.kids.act(kid, "cheer", 30, this.player.pos));
      }
    }
    const { title, seconds } = this.audio.singPhrase();
    this.activity = { kind: "sing", house, until: this.elapsed + seconds + 0.4, title };
  }

  private stopActivity(): void {
    const act = this.activity;
    if (!act) return;
    this.activity = null;
    this.player.pose = "none";
    this.bubble.classList.add("hidden");
    this.findCard.classList.add("hidden");
    this.kidBubble.classList.add("hidden");
    this.player.waving = false;
    if (act.kind === "beg" || act.kind === "wishes") {
      this.player.placeAt(act.bench.pos, act.bench.obj.localToWorld(new THREE.Vector3(0, 0, 3)).sub(act.bench.pos));
      if (act.earned) this.save();
    }
    if (act.kind === "wishes" && act.kid) {
      const kid = act.kid;
      this.kids.act(kid, "idle", 0);
      this.kids.leave(kid, act.from);
    }
    if (act.kind === "sing") {
      for (const kid of this.carolKids) {
        this.kids.act(kid, "wave", 1.5, this.player.pos);
        setTimeout(() => this.kids.leave(kid, act.house.obj.position), 1500);
      }
      this.carolKids = [];
    }
  }

  private updateActivity(): void {
    const act = this.activity;
    if (!act) {
      if (this.sayUntil) {
        if (this.elapsed < this.sayUntil) this.placeOverHead(this.bubble);
        else {
          this.sayUntil = 0;
          this.bubble.classList.add("hidden");
        }
      }
      return;
    }
    if (act.kind === "wishes") return this.updateWishes(act);
    if (act.kind === "warm") {
      if (this.s.fuel <= 0) {
        this.stopActivity();
        this.say("The fire's gone out!");
      } else if (this.s.warmth >= 100) {
        this.stopActivity();
        this.say("Toasty! Ho ho.");
      }
      return;
    }
    if (act.kind === "perform") {
      this.bubble.textContent = act.text;
      this.bubble.classList.remove("hidden");
      this.placeOverHead(this.bubble);
      if (this.elapsed >= act.until) {
        this.stopActivity();
        act.then?.();
      }
      return;
    }
    if (act.kind === "rummage") {
      if (!act.choosing) {
        if (this.elapsed < act.until) {
          this.bubble.textContent = "*rummage rummage*";
          this.bubble.classList.remove("hidden");
          this.placeOverHead(this.bubble);
          return;
        }
        act.choosing = true;
        if (this.player.pose === "dig") this.player.pose = "none"; // (a catch on the fishing stool stays seated)
        this.bubble.classList.add("hidden");
        const f = act.find;
        const esc = (t: string) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
        this.findCard.innerHTML = `<div class="find-icon">${f.icon}</div><div class="find-text">${esc(f.text)}</div><div class="find-choices"><span><kbd>E</kbd>${esc(f.take)}</span><span><kbd>Q</kbd>${esc(f.leave)}</span></div>`;
        this.findCard.classList.remove("hidden");
        this.audio.pickup();
      }
      this.placeOverHead(this.findCard);
      return;
    }
    if (act.kind === "beg") {
      if (this.elapsed < act.nextRoll) return;
      act.nextRoll = this.elapsed + 0.5;
      // Each elf strolling past gets asked once per pass. Folks pity a Santa in his underpants a bit more.
      const folk = this.world.folk;
      for (const w of folk.near(this.player.pos, 4.5)) {
        if (folk.now - w.askedAt < 25) continue;
        w.askedAt = folk.now;
        const roll = Math.random();
        if (roll < 0.5 * (this.covered ? 1 : 1.35)) {
          folk.pause(w, 1.8, this.player.pos, true);
          this.audio.elfVoice(true);
          const c = Math.random() < 0.15 ? 2 : 1;
          setTimeout(() => {
            this.s.coins += c;
            act.earned += c;
            this.audio.coin();
            this.hud.toast(`${BEG_LINES[Math.floor(Math.random() * BEG_LINES.length)]} +🪙 ${c}`, "good");
          }, 700);
        } else if (roll > 0.85) {
          folk.pause(w, 1.2, this.player.pos, false);
          this.audio.elfVoice(false);
          this.hud.toast(BEG_SNARKS[Math.floor(Math.random() * BEG_SNARKS.length)]);
        }
      }
      return;
    }
    // Singing: show the lyric over Santa's head, then see how the house liked it.
    this.bubble.textContent = SING_LINES[act.title] ?? "♪ La la la… ♪";
    this.bubble.classList.remove("hidden");
    this.placeOverHead(this.bubble);
    if (this.elapsed < act.until) return;
    const house = act.house;
    house.sungDay = this.s.day;
    const kidsDanced = this.carolKids.length > 0;
    this.stopActivity();
    if (!this.covered && Math.random() < 0.5) {
      this.audio.slam();
      this.hud.toast(`${house.family}: "Eek! Put some clothes on!" *SLAM*`, "bad");
      return;
    }
    const evening = this.s.hours >= 16 && this.s.hours < 21;
    const c = 1 + Math.floor(Math.random() * 3) + (this.owns("hat") ? 1 : 0) + (evening ? 1 : 0) + (kidsDanced ? 3 : 0);
    this.s.coins += c;
    this.audio.coin();
    if (kidsDanced) {
      this.s.hunger = clamp(this.s.hunger + 15);
      this.hud.toast(`The kids won't stop dancing! ${house.family} give 🪙 ${c} and a cookie 🍪`, "good");
    } else if (Math.random() < 0.3) {
      this.s.hunger = clamp(this.s.hunger + 15);
      this.hud.toast(`${house.family} loved it! +🪙 ${c} and a cookie 🍪`, "good");
    } else {
      this.hud.toast(`${house.family} loved it! +🪙 ${c}`, "good");
    }
    this.save();
  }

  private feedFire(): void {
    const n = this.s.sticks;
    const before = this.s.fuel;
    this.s.fuel = clamp(this.s.fuel + n * STICK_FUEL);
    this.s.sticks = 0;
    this.audio.whoosh();
    this.hud.toast(before <= 0 ? "The fire crackles back to life!" : `Added ${n} sticks to the fire`, "good");
  }

  private takeDelivery(): void {
    const options = this.world.houses.filter((h) => surfaceDistance(h.pos, this.player.pos) > 12);
    const house = options[Math.floor(Math.random() * options.length)];
    const dist = surfaceDistance(house.pos, this.player.pos);
    // Balance (planet radius 40): jobs run 12-125 units, paying ~4-15 coins.
    let pay = Math.round(3 + dist * 0.1);
    if (this.owns("reindeer")) pay = Math.round(pay * 1.5);
    this.delivery = { house, pay, timeLeft: dist / 4.0 + 6 };
    this.s.jobsDone++;
    this.player.setCarrying(true);
    this.audio.pickup();
    this.hud.toast(`Deliver to ${house.family}: 🪙 ${pay}.${this.owns("coat") ? " Hurry for a tip!" : ""}`);
  }

  private deliver(): void {
    const d = this.delivery;
    if (!d) return;
    // Folks only tip a proper Santa, not one in a bin bag.
    const tip = d.timeLeft > 0 && this.owns("coat") ? Math.max(1, Math.round(d.pay * 0.25)) : 0;
    this.s.coins += d.pay + tip;
    this.delivery = null;
    this.player.setCarrying(false);
    if (Math.random() < 0.3) this.audio.voice("merry"); // only now and then, so it stays a treat
    setTimeout(() => this.audio.coin(), 750);
    this.hud.toast(tip ? `Ho ho ho! +🪙 ${d.pay} and a 🪙 ${tip} tip for speed!` : `Delivered! +🪙 ${d.pay}`, "good");
    this.save();
  }

  /** Dig in (a beat of suspense), show what turned up, then let the player decide. */
  private rummage(bin: World["bins"][number]): void {
    bin.readyAt = this.elapsed + 120;
    this.player.placeAt(this.player.pos, bin.pos.clone().sub(this.player.pos));
    this.player.pose = "dig";
    this.audio.clank();
    const find = this.binFind();
    if (find.icon === "🧻") find.onLeave = () => (bin.readyAt = 0); // changed his mind? the bags are still there
    this.activity = { kind: "rummage", until: this.elapsed + 1.4, find, choosing: false };
  }

  private binFind(): Find {
    const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];
    if (!this.s.foundBags && !this.owns("paper") && !this.owns("boots")) {
      return {
        icon: "🧻", text: "Two paper bags and a bit of twine.", take: "Wear them as boots", leave: "Leave them",
        onTake: () => {
          this.s.foundBags = true;
          this.s.owned.push("paper");
          this.applyOwned();
          this.audio.pickup();
        },
        tookLine: "Snug as a bug in a… bag.", leftLine: "I'm Santa. I have standards. For now.",
      };
    }
    const roll = Math.random();
    if (roll < 0.45) {
      const f = pick(BIN_FOOD);
      return {
        icon: f.icon, text: f.text, take: "Eat it", leave: "Put it back",
        onTake: () => {
          this.s.hunger = clamp(this.s.hunger + 18);
          this.audio.pickup();
        },
        tookLine: f.line, leftLine: "Not that hungry. Yet.",
      };
    }
    if (roll < 0.7 && this.s.cans < MAX_CANS) {
      const n = Math.min(MAX_CANS - this.s.cans, 1 + Math.floor(Math.random() * 2));
      return {
        icon: "🥫", text: `${n === 1 ? "An empty can" : "Two empty cans"}. Still a bit sticky.`, take: n === 1 ? "Take it" : "Take them", leave: "Leave it",
        onTake: () => {
          this.s.cans += n;
          this.hud.bump("cans");
          this.audio.clank();
        },
        tookLine: "Every can counts!", leftLine: "Someone else's lucky day.",
      };
    }
    if (roll < 0.9) {
      const c = 1 + Math.floor(Math.random() * 3);
      return {
        icon: "🪙", text: `${c === 1 ? "A coin" : `${c} coins`} under a banana peel!`, take: "Grab it", leave: "Leave it",
        onTake: () => {
          this.s.coins += c;
          this.hud.bump("coins");
          this.audio.coin();
        },
        tookLine: "Ho ho ho! Ka-ching!", leftLine: "Who leaves money in a bin?! …Me, apparently.",
      };
    }
    const j = pick(BIN_JUNK);
    return { icon: j.icon, text: j.text, take: j.take, leave: "Put it back", onTake: () => {}, tookLine: j.line, leftLine: "Back you go." };
  }

  private chooseFind(take: boolean): void {
    const act = this.activity;
    if (act?.kind !== "rummage" || !act.choosing) return;
    this.stopActivity();
    if (take) act.find.onTake();
    else act.find.onLeave?.();
    act.find.after?.();
    this.say(take ? act.find.tookLine : act.find.leftLine);
    this.save();
  }

  /** Santa mutters something over his head for a moment. */
  private say(text: string, seconds = 2.6): void {
    this.sayUntil = this.elapsed + seconds;
    this.bubble.textContent = text;
    this.bubble.classList.remove("hidden");
    this.placeOverHead(this.bubble);
  }

  private placeOverHead(el: HTMLElement): void {
    this.placeOver(el, this.player.head, 0.8);
  }

  private placeOver(el: HTMLElement, obj: THREE.Object3D, lift: number): void {
    const head = obj.localToWorld(new THREE.Vector3(0, lift, 0)).project(this.camera);
    el.style.left = `${(head.x * 0.5 + 0.5) * innerWidth}px`;
    el.style.top = `${(-head.y * 0.5 + 0.5) * innerHeight}px`;
  }

  /** Items on the shelf: junk disappears once its real counterpart is back. */
  private pawnShelf(): PawnItem[] {
    return PAWN_ITEMS.filter((it) => !PAWN_ITEMS.some((r) => r.replaces === it.id && this.owns(r.id)));
  }

  private pawnEntries(): ShopEntry[] {
    return this.pawnShelf().map((it) => ({
      name: it.name,
      desc: it.desc,
      price: it.price,
      blocked: this.owns(it.id) ? "Owned" : it.needs && !this.owns(it.needs) ? `Needs ${PAWN_ITEMS.find((x) => x.id === it.needs)!.name}` : null,
    }));
  }

  private openPawnShop(): void {
    this.releaseMouse();
    this.shopMenu.open("Pawn Shop", "\"Ah, Mr. Claus. Your things are all still here... for a price.\"", this.pawnEntries(), this.s.coins, (i) => {
      const it = this.pawnShelf()[i];
      const entry = this.pawnEntries()[i];
      if (entry.blocked || this.s.coins < it.price) return;
      this.s.coins -= it.price;
      this.s.owned.push(it.id);
      this.applyOwned();
      this.save();
      this.audio.buy();
      this.shopMenu.render(this.pawnEntries(), this.s.coins);
      if (it.id === "cabin") {
        this.shopMenu.close();
        this.win();
      } else {
        this.hud.toast(isJunk(it) ? `Bought: ${it.name}` : `Got your ${it.name} back!`, "good");
        if (this.fullSuit && ["boots", "pants", "coat", "hat"].includes(it.id)) {
          setTimeout(() => this.hud.toast("You look like Santa again! The kids will want to meet you: try a bench, or a carol.", "good"), 1200);
          this.audio.voice("hohoho");
        }
      }
    });
  }

  private openShelter(): void {
    this.releaseMouse();
    const entries = (): ShopEntry[] =>
      SHELTER_ITEMS.map((it) => ({ name: it.name, desc: it.desc, price: it.price, blocked: this.owns(it.id) ? "Done" : null }));
    const nights = (["lining", "quilt", "tarp"] as const).filter((id) => this.owns(id)).length;
    this.shopMenu.open("Your Shelter", `"Home is where the box is." Box upgrades: ${nights}/3. Sleep here after 19:00.`, entries(), this.s.coins, (i) => {
      const it = SHELTER_ITEMS[i];
      if (entries()[i].blocked || this.s.coins < it.price) return;
      this.s.coins -= it.price;
      this.s.owned.push(it.id);
      this.applyOwned();
      this.save();
      this.audio.buy();
      this.shopMenu.render(entries(), this.s.coins);
      this.hud.toast(`${it.name} fitted. Cosy!`, "good");
    });
  }

  private openFoodStand(): void {
    this.releaseMouse();
    const entries = (): ShopEntry[] =>
      FOOD_ITEMS.map((f) => ({ name: f.name, desc: f.desc, price: f.price, blocked: "feast" in f && this.s.day < FEAST_DAY ? `Christmas menu from ${25 - FEAST_DAY} days before Christmas` : null }));
    this.shopMenu.open("Cocoa & Cookies", "Warm treats for cold paws.", entries(), this.s.coins, (i) => {
      const f = FOOD_ITEMS[i];
      if (this.s.coins < f.price || entries()[i].blocked) return;
      this.s.coins -= f.price;
      // Eating past full goes straight to the belly.
      const overflow = Math.max(0, this.s.hunger + f.hunger - 100);
      const gain = overflow * 0.2 + (f.weight ?? 0);
      this.s.hunger = clamp(this.s.hunger + f.hunger);
      this.s.warmth = clamp(this.s.warmth + f.warmth);
      if (f.warmth > 0) this.chores.thaw(); // a hot drink loosens a stiff Santa too
      this.s.energy = clamp(this.s.energy + f.energy);
      if (gain > 0) this.setWeight(this.s.weight + gain);
      this.hud.toast(gain >= 1 ? `Mmm, ${f.name.toLowerCase()}! Belly +${Math.round(gain)} 🎅` : `Mmm, ${f.name.toLowerCase()}!`, "good");
      this.audio.pickup();
      this.shopMenu.render(entries(), this.s.coins);
    });
  }

  // ------------------------------------------------------------------ sleep, collapse, win

  private async sleep(inCabin: boolean): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const s = this.s;
    const night = s.hours >= 19 || s.hours < 5;
    const slept = night ? (s.hours >= 19 ? 24 - s.hours + 7 : 7 - s.hours) : 4;
    const fuelLeft = s.fuel - slept * (this.owns("reflector") ? 4 : 6);
    const warm = inCabin || this.owns("bag") || fuelLeft > 0;
    // Every night out in the cold thins Santa a little; how much depends on how he slept.
    // The box upgrades each take a bite out of that.
    const insulation = (["lining", "quilt", "tarp"] as const).filter((id) => this.owns(id)).length;
    const thinner = !night ? 0 : inCabin ? 0 : this.owns("bag") ? 1 : Math.max(1, (warm ? 4 : 9) - insulation * (warm ? 1 : 2));
    this.audio.lullaby();
    const wake = countdown(s.hours >= 19 ? s.day + 1 : s.day);
    const caption = night ? `Zzz…<br><small>${wake}</small>` : "A quick nap… Zzz";
    await this.hud.fade(caption, () => {
      s.hours += slept;
      if (s.hours >= 24) {
        s.hours -= 24;
        s.day++;
      }
      // The reflector keeps a bed of embers going: one stick and it's roaring again.
      s.fuel = clamp(this.owns("reflector") ? Math.max(fuelLeft, 10) : fuelLeft);
      s.hunger = clamp(s.hunger - slept * 2.5, 5);
      s.energy = night ? 100 : clamp(s.energy + 50);
      s.warmth = warm ? Math.max(s.warmth, inCabin || this.owns("bag") ? 100 : 75 + insulation * 7) : clamp(s.warmth - 30 + insulation * 8, 10);
      this.setWeight(s.weight - thinner);
      this.save();
    });
    this.busy = false;
    if (s.day === 25 && !s.christmas) {
      await this.christmasMorning();
      return;
    }
    // A night in the box leaves the morning's chores (the shelter upgrades take them away).
    if (night && !inCabin) {
      if (!this.owns("tarp")) this.player.spawn(this.world.bed.obj.localToWorld(STAND_POS.clone()).normalize(), this.world.fire.pos);
      this.chores.morning(s.day, BLIZZARD_DAYS.includes(s.day - 1));
      this.save();
    }
    if (!warm) {
      this.hud.toast(this.owns("reflector") ? "The fire burned low, but the reflector kept the embers glowing." : "Brr! The fire went out in the night.", "bad");
      this.audio.bad();
    }
    if (thinner >= 3) setTimeout(() => this.hud.toast(`A cold night… Santa got a bit thinner (belly -${thinner}). Must eat up before Christmas!`, "bad"), 900);
    else if (night) this.hud.toast(inCabin ? "What a lovely night's sleep." : "Rise and shine, Santa!", "good");
    if (night && BLIZZARD_DAYS.includes(s.day + 1)) setTimeout(() => this.hud.toast("🌨️ An elf shouts: \"Blizzard tomorrow afternoon! Stock up on firewood!\"", "bad"), 1800);
    if (night && BLIZZARD_DAYS.includes(s.day)) setTimeout(() => this.hud.toast(`🌨️ Blizzard today from ${BLIZZARD_FROM}:00. Find shelter!`, "bad"), 1800);
  }

  /** Hide in the box until the blizzard blows over; the box upgrades decide how cold it gets. */
  private async waitOutStorm(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const s = this.s;
    const until = BLIZZARD_TO + 1;
    const hours = Math.max(0, until - s.hours);
    const insulation = (["lining", "quilt", "tarp"] as const).filter((id) => this.owns(id)).length + (this.owns("bag") ? 2 : 0);
    const thinner = Math.max(0, 3 - insulation);
    this.audio.snore();
    await this.hud.fade("The wind howls…<br><small>Huddled in the box until the storm passes</small>", () => {
      s.hours = until;
      s.hunger = clamp(s.hunger - hours * 2.5, 5);
      s.energy = clamp(s.energy + hours * 6);
      s.fuel = clamp(s.fuel - hours * 8);
      s.warmth = clamp(35 + insulation * 13);
      this.setWeight(s.weight - thinner);
      this.save();
    });
    this.busy = false;
    if (!this.owns("tarp")) {
      this.player.spawn(this.world.bed.obj.localToWorld(STAND_POS.clone()).normalize(), this.world.fire.pos);
      this.chores.morning(s.day, true);
      this.save();
    }
    this.hud.toast(thinner ? `The storm passed. A chilly wait… (belly -${thinner})` : "The storm passed. Snug as a bug in that box!", thinner ? "bad" : "good");
  }

  private async collapse(reason: string): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    const lost = Math.ceil(this.s.coins / 2);
    this.stopActivity();
    if (this.tour.riding) this.tour.park();
    this.audio.bad();
    await this.hud.fade(`${reason}…<br><small>A passing elf dragged him back to camp.</small>`, () => {
      this.s.coins -= lost;
      this.setWeight(this.s.weight - 5);
      this.s.warmth = Math.max(this.s.warmth, 50);
      this.s.hunger = Math.max(this.s.hunger, 50);
      this.s.energy = Math.max(this.s.energy, 50);
      this.s.hours = (this.s.hours + 3) % 24;
      this.delivery = null;
      this.player.setCarrying(false);
      this.player.spawn(this.world.spawnDir, this.world.depot.pos);
      this.resetCamera();
      this.save();
    });
    this.busy = false;
    if (lost) this.hud.toast(`Your pockets feel lighter. Lost 🪙 ${lost}.`, "bad");
  }

  /** Dec 25: sum up what Santa got back. Play continues afterwards. */
  private async christmasMorning(): Promise<void> {
    if (this.s.christmas) return;
    while (this.busy) await new Promise((r) => setTimeout(r, 200));
    this.busy = true;
    this.s.christmas = true;
    this.save();
    const stuff = PAWN_ITEMS.filter((it) => !isJunk(it));
    const got = stuff.filter((it) => this.owns(it.id));
    const missing = stuff.filter((it) => !this.owns(it.id));
    this.audio.voice("hohoho");
    const w = this.s.weight;
    const belly = w >= ROUND_ENOUGH ? "And he's perfectly round. Ho ho ho!" : w >= 70 ? "The suit hangs a little loose this year." : "He's far too skinny… he'll fall right down the chimney!";
    const text = missing.length === 0
      ? `🎄 Merry Christmas! 🎄<br><small>Santa is home with everything back.<br>${belly}</small>`
      : `🎄 Christmas morning 🎄<br><small>You got back ${got.length} of ${stuff.length}${got.length ? ": " + got.map((i) => i.name).join(", ") : ""}.<br>Still at the pawn shop: ${missing.map((i) => i.name).join(", ")}.<br>${belly}<br>Keep going, it's never too late!</small>`;
    await this.hud.fade(text, () => {}, 4500);
    this.busy = false;
  }

  /** The cabin is back. Not the end: that's Christmas Eve's flight, which the cabin can skip ahead to. */
  private async win(): Promise<void> {
    this.busy = true;
    this.s.won = true;
    this.save();
    this.audio.voice("hohoho");
    await this.hud.fade("🏠 You bought back your cabin! 🏠<br><small>Ho ho home!</small>", () => {});
    this.busy = false;
    const missing = this.christmasMissing();
    this.hud.toast(
      this.readyForEve ? "Everything's back where it belongs! Sleep in the cabin to skip ahead to Christmas Eve. 🎄" : `Your cabin is by the old campfire. Before Christmas Eve: ${missing.join(", ")}.`,
      "good",
    );
  }

  /** Everything ready for the flight, with Christmas Eve still to come. */
  private get readyForEve(): boolean {
    return !this.s.eve && this.s.day <= 24 && !this.christmasEve && this.christmasMissing().length === 0;
  }

  /** Sleep in the cabin right through to Christmas Eve night, and take off. */
  private async skipToEve(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.stopActivity();
    this.audio.lullaby();
    const s = this.s;
    await this.hud.fade("Zzz… zzz…<br><small>Christmas Eve!</small>", () => {
      s.day = 24;
      s.hours = 22;
      s.warmth = s.energy = 100;
      s.hunger = Math.max(s.hunger, 80);
      this.save();
    });
    this.busy = false;
    this.startFinale();
  }

  // ------------------------------------------------------------------ missions

  /** Mission cards, most urgent first; the minimap marks the first one with a place. */
  private missions(): Mission[] {
    const s = this.s;
    const w = this.world;
    const list: Mission[] = [...this.chores.missions()];
    const bed = this.owns("cabin") ? w.cabin.pos : w.bed.pos;
    const cozy = this.owns("bag") || this.owns("cabin");

    if (s.warmth < 40) {
      // Point at whichever warm spot is closer: the campfire (if lit) or the cocoa stand.
      const p = this.player.pos;
      const toStand = p.distanceTo(w.food.obj.position);
      const fire = s.fuel > 0 && p.distanceTo(w.fire.pos) <= toStand;
      list.push({
        icon: "🥶",
        title: "Freezing!",
        detail: fire ? "Warm up by the campfire" : s.fuel > 0 ? "Warm up by the cocoa stand's urn, or have a hot cocoa" : "Warm up at the cocoa stand, then bring sticks to relight the campfire",
        kind: "warn",
        pos: fire ? w.fire.pos : w.food.pos,
      });
    }
    if (s.hunger < 30) list.push({ icon: "🍪", title: "Hungry", detail: "Buy food at the stand or rummage in a bin", kind: "warn", pos: w.food.pos });
    if (s.energy < 25) list.push({ icon: "🥱", title: "Exhausted", detail: "Get some sleep", kind: "warn", pos: bed });
    else if (s.hours >= 18 && s.fuel < 40 && !cozy) {
      list.push({ icon: "🪵", title: "Night is coming", detail: `Stock the campfire with sticks (${s.sticks}/${MAX_STICKS})`, kind: "warn", pos: s.sticks > 0 ? w.fire.pos : undefined });
    } else if (s.hours >= 21 || s.hours < 5) {
      list.push({ icon: "🌙", title: "Bedtime", detail: this.owns("cabin") ? "Sleep in your cabin" : "Sleep in your box by the fire", kind: "warn", pos: bed });
    }

    // The last days: what's still needed to deliver Christmas.
    if (s.day >= 20 && !s.eve && s.day <= 24) {
      const missing = this.christmasMissing();
      list.push(
        this.christmasEve && !missing.length
          ? { icon: "🛷", title: "Deliver Christmas!", detail: "Load every present at the Gift Depot", kind: "warn", pos: w.depot.pos }
          : {
              icon: "🛷",
              title: s.day === 24 ? "Christmas Eve!" : `Christmas Eve in ${24 - s.day} day${24 - s.day > 1 ? "s" : ""}`,
              detail: missing.length ? `Still need: ${missing.join(", ")}` : "Ready! Go to the Gift Depot after 17:00 on Christmas Eve",
              kind: "goal",
              progress: 1 - missing.length / 4,
            },
      );
    }

    const storm = this.storm;
    if (storm > 0.05) {
      list.unshift({ icon: "🌨️", title: "Blizzard!", detail: "Bitter cold and the fire burns fast. Wait it out in your box, or stay by the fire", kind: "warn", pos: s.warmth < 60 ? w.bed.pos : undefined });
    } else if (BLIZZARD_DAYS.includes(s.day) && s.hours < BLIZZARD_FROM) {
      list.push({ icon: "🌨️", title: `Blizzard at ${BLIZZARD_FROM}:00`, detail: "Stock up on firewood and food, and be near camp", kind: "warn" });
    }

    // First things first: keep the fire alive, then find something for those frozen feet.
    const p = this.player.pos;
    const nearest = <T extends { pos: THREE.Vector3 }>(xs: T[]) =>
      xs.reduce<T | null>((b, x) => (!b || p.distanceTo(x.pos) < p.distanceTo(b.pos) ? x : b), null);
    if (s.fuel < 35 && !cozy && !list.some((m) => m.icon === "🪵")) {
      const pile = nearest(w.sticks.filter((x) => x.obj.visible));
      const toFire = s.sticks >= 2 || !pile;
      list.push({
        icon: "🔥",
        title: s.fuel > 0 ? "The fire is dying!" : "The fire is out!",
        detail: toFire ? `Add your sticks (${s.sticks}) to the campfire` : `Gather sticks in the woods (${s.sticks}/${MAX_STICKS})`,
        kind: "warn",
        pos: toFire ? w.fire.pos : pile.pos,
      });
    }
    if (!this.owns("paper") && !this.owns("boots")) {
      list.push({
        icon: "🦶",
        title: "Find something for your feet",
        detail: "Bare feet in the snow! Rummage through the old bin where the trail leaves the woods",
        kind: "job",
        pos: nearest(w.bins)?.pos,
      });
    }

    const dressed = this.dressed;
    if (s.cans > 0) {
      const full = s.cans >= MAX_CANS;
      list.push({
        icon: "🥫",
        title: `Cans: ${s.cans}/${MAX_CANS}`,
        detail: full ? "Bag's full! Take them to the Recycle-o-matic" : "🪙 1 each at the Recycle-o-matic in town",
        kind: "job",
        pos: full || (!dressed && s.cans >= 6) ? w.recycler.pos : undefined,
      });
    }
    if (this.christmasEve) {
      // Christmas Eve: no more odd jobs, the big night is all that matters.
    } else if (!dressed && !this.delivery) {
      const can = nearest(w.cans.filter((c) => c.obj.visible && p.distanceTo(c.pos) < 30));
      list.push({
        icon: "🪙",
        title: "Scrape together some coins",
        detail: "The depot wants trousers + a coat. Sing at doors, beg on a bench, collect cans, rummage bins",
        kind: "job",
        pos: can?.pos ?? nearest(w.benches)?.pos,
      });
    } else if (this.delivery) {
      const d = this.delivery;
      const tip = d.timeLeft > 0 ? ` · ⏱ ${Math.ceil(d.timeLeft)}s for a tip` : "";
      const dist = Math.round(surfaceDistance(this.player.pos, d.house.pos));
      list.push({ icon: "🎁", title: `Deliver to ${d.house.family}`, detail: `🪙 ${d.pay} · ${dist} m${tip}`, kind: "job", pos: d.house.pos });
    } else {
      const left = this.parcelsLeft();
      list.push(
        left > 0
          ? { icon: "📦", title: "Find work", detail: `Pick up a delivery at the Gift Depot (${left} left today)`, kind: "job", pos: w.depot.pos }
          : { icon: "📦", title: "Depot's out of parcels", detail: "Sing, beg or collect cans until tomorrow", kind: "job" },
      );
    }

    if (!this.christmasEve) list.push(...this.favours.missions());

    const next = this.pawnShelf().find((it) => !this.owns(it.id) && (!it.needs || this.owns(it.needs)));
    if (next) {
      const ready = s.coins >= next.price;
      list.push({
        icon: "🎯",
        title: isJunk(next) ? `Buy: ${next.name}` : `Buy back: ${next.name}`,
        detail: ready ? "You can afford it! Visit the pawn shop" : `🪙 ${s.coins} / ${next.price}`,
        kind: "goal",
        progress: Math.min(1, s.coins / next.price),
        pos: ready ? w.shop.pos : undefined,
      });
    } else {
      list.push({ icon: "🏠", title: "Everything is back!", detail: "Ho ho ho! Enjoy the rest of December", kind: "goal" });
    }

    // Fattening up is the late game: a nudge early only if Santa is wasting away.
    if (s.day >= FEAST_DAY && s.weight < ROUND_ENOUGH) {
      list.push({
        icon: "🎅",
        title: "Fatten up for Christmas!",
        detail: `Belly ${Math.round(s.weight)} / ${ROUND_ENOUGH} by Christmas Eve · feast at the food stand, sleep warm`,
        kind: "goal",
        progress: s.weight / ROUND_ENOUGH,
        pos: s.hunger < 70 ? w.food.pos : undefined,
      });
    } else if (s.weight < 45) {
      list.push({ icon: "🦴", title: "Wasting away", detail: `Belly ${Math.round(s.weight)}% · skinny Santas freeze faster. Eat up, insulate the box`, kind: "warn" });
    }

    // Jobs come before goals for the minimap marker unless the goal is affordable right now.
    const goal = list.find((m) => m.kind === "goal" && m.pos);
    if (goal && !this.delivery) {
      list.splice(list.indexOf(goal), 1);
      list.splice(list.findIndex((m) => m.kind === "job"), 0, goal);
    }
    // A running odd job is on the clock: right after any warnings.
    const odd = [...this.tour.missions(), ...this.jobs.missions()];
    if (odd.length) {
      const at = list.findIndex((m) => m.kind !== "warn");
      list.splice(at < 0 ? list.length : at, 0, ...odd);
    }
    return list;
  }

  private guideDt = 0;

  private updateGuide(): void {
    const missions = this.missions();
    this.hud.setMissions(missions);
    const target = missions.find((m) => m.pos)?.pos ?? null;
    const p = this.player;
    const cold = THREE.MathUtils.clamp((60 - this.s.warmth) / 40, 0, 1); // glows from warmth 60, full at 20
    this.minimap.draw(this.guideDt, p.pos, p.up, this.camFwd, target, cold, this.jobs.dots(), this.christmasEve ? [] : [...this.favours.dots(), ...this.tour.marks()]);
    this.beacon.visible = !!this.delivery;
    if (this.delivery) {
      const up = this.delivery.house.pos.clone().normalize();
      this.beacon.position.copy(this.delivery.house.pos).addScaledVector(up, BEACON_HEIGHT / 2);
      this.beacon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
      (this.beacon.material as THREE.MeshBasicMaterial).opacity = 0.25 + Math.sin(this.elapsed * 3) * 0.1;
    }
  }

  private updateHud(): void {
    const s = this.s;
    this.hud.setStat("warmth", s.warmth);
    this.hud.setStat("hunger", s.hunger);
    this.hud.setStat("energy", s.energy);
    this.hud.setStat("belly", s.weight, 50);
    const hint = !this.touch.enabled && !document.pointerLockElement && !this.shopMenu.isOpen && !this.busy;
    document.getElementById("look-hint")!.classList.toggle("hidden", !hint);
    this.hud.setInfo(s.hours, showCountdown(s.day, s.hours) ? countdown(s.day) : null, s.coins, s.sticks, MAX_STICKS);
    this.updateFireLabel();
    this.updateDeliveryMarker();
    const cans = document.getElementById("cans")!;
    cans.textContent = `🥫 ${s.cans}/${MAX_CANS}`;
    cans.classList.toggle("hidden", s.cans === 0);
    document.getElementById("sticks")!.classList.toggle("hidden", s.sticks === 0);
    // The controls line is only needed until you've got the hang of it.
    document.getElementById("help")!.classList.toggle("hidden", this.elapsed > 60);
  }

  /**
   * Where the parcel goes: a 🎁 tag over the house when it's in view, otherwise pinned
   * to the screen edge on the side to walk towards (the planet often hides the house).
   */
  private updateDeliveryMarker(): void {
    const d = this.delivery;
    if (!d || this.busy) return this.hud.setDeliveryMarker(null);
    const house = d.house.pos;
    const up = house.clone().normalize();
    const meters = Math.round(surfaceDistance(house, this.player.pos));
    const target = house.clone().addScaledVector(up, 3.2);
    const cam = this.camera.position;
    // Hidden if the line of sight dips into the planet.
    const ray = target.clone().sub(cam);
    const t = THREE.MathUtils.clamp(-cam.dot(ray) / ray.lengthSq(), 0, 1);
    const hidden = cam.clone().addScaledVector(ray, t).length() < PLANET_RADIUS - 0.3;
    const p = target.clone().project(this.camera);
    if (!hidden && p.z < 1 && Math.abs(p.x) < 0.92 && Math.abs(p.y) < 0.88) {
      return this.hud.setDeliveryMarker({ x: (p.x * 0.5 + 0.5) * innerWidth, y: (-p.y * 0.5 + 0.5) * innerHeight, angle: null, text: `${d.house.family} · ${meters} m` });
    }
    // Off screen or over the horizon: which way to walk, as seen from the camera.
    const pu = this.player.up;
    const way = house.clone().sub(this.player.pos);
    way.addScaledVector(pu, -way.dot(pu));
    const right = new THREE.Vector3().crossVectors(this.camFwd, pu);
    const angle = Math.atan2(way.dot(right), way.dot(this.camFwd)); // 0 = straight ahead (screen up)
    // On an ellipse inside the screen, so it stays clear of the clock and the corner panels.
    const rx = innerWidth / 2 - 90;
    const ry = innerHeight / 2 - 95;
    this.hud.setDeliveryMarker({ x: innerWidth / 2 + Math.sin(angle) * rx, y: innerHeight / 2 - Math.cos(angle) * ry, angle, text: `${meters} m` });
  }

  /** Which outfit jokes apply right now (strangest first). */
  private outfitJokes(): (keyof typeof REMARKS)[] {
    if (this.fullSuit) return ["suit"];
    const j: (keyof typeof REMARKS)[] = [];
    if (!this.owns("pants") && !this.owns("sack") && !this.covered) j.push("underpants");
    if (this.owns("paper") && !this.owns("boots")) j.push("paper");
    else if (!this.owns("boots")) j.push("barefoot");
    if (this.owns("sack") && !this.owns("pants")) j.push("sack");
    if (this.owns("poncho") && !this.owns("coat")) j.push("poncho");
    if (this.owns("cosy") && !this.owns("hat")) j.push("cosy");
    return j;
  }

  /** Now and then an elf strolling past stops to say something about Santa's get-up. */
  private updateRemarks(): void {
    const r = this.remark;
    if (r) {
      if (this.elapsed < r.until && r.walker.obj.visible) {
        this.placeOver(this.folkBubble, r.walker.head, 0.55);
        return;
      }
      this.folkBubble.classList.add("hidden");
      this.remark = null;
    }
    if (this.elapsed < this.nextRemark || this.activity || this.busy) return;
    this.nextRemark = this.elapsed + 2; // look again shortly
    const folk = this.world.folk;
    const passer = folk.near(this.player.pos, 4).find((w) => this.elapsed > w.remarkAt);
    if (!passer) return;
    passer.remarkAt = this.elapsed + 90; // the same elf won't keep on about it
    if (Math.random() > 0.35) return; // not always: most folk just walk on by
    const jokes = this.outfitJokes();
    if (!jokes.length) return;
    // The strangest bit of the outfit gets mentioned most.
    const kind = Math.random() < 0.6 ? jokes[0] : jokes[Math.floor(Math.random() * jokes.length)];
    const lines = REMARKS[kind];
    folk.pause(passer, 2.8, this.player.pos, false);
    this.audio.elfVoice(kind === "suit");
    this.folkBubble.textContent = lines[Math.floor(Math.random() * lines.length)];
    this.folkBubble.classList.remove("hidden");
    this.remark = { walker: passer, until: this.elapsed + 2.8 };
    this.placeOver(this.folkBubble, passer.head, 0.55);
    this.nextRemark = this.elapsed + 25 + Math.random() * 20;
  }

  /** The firewood meter floats over the campfire while it's near and on screen. */
  private updateFireLabel(): void {
    const fire = this.world.fire.pos;
    let at: { x: number; y: number } | null = null;
    if (!this.busy && this.player.pos.distanceTo(fire) < 22) {
      const p = fire.clone().addScaledVector(fire.clone().normalize(), 1.6).project(this.camera);
      if (p.z < 1 && Math.abs(p.x) < 1.05 && Math.abs(p.y) < 1.05) at = { x: (p.x * 0.5 + 0.5) * innerWidth, y: (-p.y * 0.5 + 0.5) * innerHeight };
    }
    this.hud.setFireLabel(at, this.s.fuel);
  }

  /** For debugging from the console. */
  get state(): SaveState {
    return this.s;
  }

  get planetRef(): Planet {
    return this.planet;
  }
}

function clamp(v: number, min = 0): number {
  return Math.max(min, Math.min(100, v));
}
