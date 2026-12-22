// Wire types. Hand-mirrored from server/src/protocol.rs (and the structs it references).

export type Resource = 'power' | 'water' | 'steam';
export type Behavior = 'source' | 'converter' | 'goal' | 'splitter' | 'merger';

export interface ResourceInfo {
  label: string;
  line: 'cable' | 'hose';
  color: number;
  maxLength: number;
  radius: number;
}

export interface PortDef {
  id: string;
  dir: 'in' | 'out';
  res: Resource;
  amount: number;
  offset: [number, number, number];
}

export interface MachineDef {
  kind: string;
  name: string;
  blurb: string;
  behavior: Behavior;
  size: [number, number, number];
  color: number;
  ports: PortDef[];
}

export interface Defs {
  resources: Record<Resource, ResourceInfo>;
  machines: Record<string, MachineDef>;
}

export type Obstacle =
  | { kind: 'box'; x: number; z: number; w: number; d: number; h: number; look: 'fence' | 'wall' | 'shed' | 'crate' }
  | { kind: 'post'; x: number; z: number; r: number; h: number };

export interface Machine {
  id: string;
  kind: string;
  x: number;
  z: number;
  rot: number;
}

export interface World {
  name: string;
  half: [number, number];
  obstacles: Obstacle[];
  machines: Machine[];
  spawns: [number, number, number][];
}

export interface PortRef {
  m: string;
  p: string;
}

export interface PlayerView {
  id: string;
  name: string;
  color: number;
  p: [number, number, number];
  yaw: number;
  moving: boolean;
  air: boolean;
  holding: { cable: string; end: number } | null;
}

export interface EndView {
  state: 'plugged' | 'held' | 'loose';
  m?: string;
  p?: string;
  by?: string;
  pos: [number, number, number];
}

export interface CableView {
  id: string;
  res: Resource;
  length: number;
  used: number;
  anchors: [number, number][];
  ends: [EndView, EndView];
}

export interface SimResult {
  flow: Record<string, number>;
  active: Record<string, boolean>;
  goalsMet: number;
  goalsTotal: number;
  solved: boolean;
}

export type ClientMsg =
  | { t: 'hello'; room: string; name: string }
  | { t: 'pose'; p: [number, number, number]; yaw: number; moving: boolean; air: boolean }
  | { t: 'grab'; cable: string; end: number }
  | { t: 'plug'; m: string; p: string }
  | { t: 'drop' }
  | { t: 'reset' };

export type ServerMsg =
  | {
      t: 'welcome';
      you: string;
      room: string;
      defs: Defs;
      world: World;
      players: PlayerView[];
      cables: CableView[];
      sim: SimResult;
    }
  | { t: 'snap'; players: PlayerView[]; cables: CableView[]; sim?: SimResult }
  | { t: 'event'; kind: 'solved' | 'pop' | 'joined' | 'left'; text: string }
  | { t: 'error'; text: string };

/** Must match REACH in server/src/room.rs (we use a bit less, so the server never disagrees). */
export const REACH = 2.3;
export const HAND_Y = 0.85;

/** World position of a socket; must match World::port_pos in server/src/world.rs. */
export function portWorldPos(defs: Defs, m: Machine, portId: string): [number, number, number] {
  const p = defs.machines[m.kind]?.ports.find((pp) => pp.id === portId);
  if (!p) return [m.x, 0, m.z];
  const [ox, oy, oz] = p.offset;
  const a = (m.rot * Math.PI) / 2;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [m.x + ox * c + oz * s, oy, m.z - ox * s + oz * c];
}
