//! One shared world for up to four players. The server owns cables, plugs and the simulation;
//! clients own their own character's movement (milestone 1 simplification).

use crate::cable::{Cable, End, EndState};
use crate::defs::{port_def, PortDir};
use crate::geom::{add, dist, scale, sub, V2};
use crate::protocol::{defs, CableView, ClientMsg, EndView, EventKind, Holding, PlayerView, ServerMsg};
use crate::sim::{simulate, Link, SimResult};
use crate::world::{yard, PortRef, World};
use std::collections::BTreeMap;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Arc;
use tokio::sync::mpsc::UnboundedSender;

pub type Tx = UnboundedSender<Arc<str>>;

pub const MAX_PLAYERS: usize = 4;
pub const PLAYER_COLORS: [u32; 4] = [0xff5d8f, 0x4ecdc4, 0xffd23f, 0x9b5de5];
/// How far from a plug or socket a player can grab or plug, in metres.
pub const REACH: f64 = 2.5;
/// Hand height above the player's feet.
pub const HAND_Y: f64 = 0.85;
/// A held plug is yanked out of the player's hands when they are this far past the cable's length.
pub const POP_DISTANCE: f64 = 1.5;
const LOOSE_Y: f64 = 0.12;

struct Member {
    tx: Tx,
    player: PlayerView,
}

static NEXT_PLAYER: AtomicU64 = AtomicU64::new(1);

pub struct Room {
    pub code: String,
    pub world: World,
    pub cables: Vec<Cable>,
    sim: SimResult,
    links: Vec<Link>,
    sim_dirty: bool,
    members: BTreeMap<String, Member>,
}

impl Room {
    pub fn new(code: String) -> Self {
        let world = yard();
        let mut r = Room {
            code,
            cables: vec![],
            sim: SimResult::default(),
            links: vec![],
            sim_dirty: false,
            members: BTreeMap::new(),
            world,
        };
        r.reset_cables();
        r
    }

    fn reset_cables(&mut self) {
        self.cables = self
            .world
            .cables
            .iter()
            .map(|s| {
                let a = self.world.port_pos(&s.plugged).expect("spawn cable socket exists");
                Cable {
                    id: s.id.into(),
                    res: s.res,
                    length: s.length,
                    ends: [
                        End { state: EndState::Plugged(s.plugged.clone()), pos: a },
                        End { state: EndState::Loose, pos: [s.loose_at[0], LOOSE_Y, s.loose_at[1]] },
                    ],
                    anchors: vec![],
                }
            })
            .collect();
        for m in self.members.values_mut() {
            m.player.holding = None;
        }
        self.update_links();
    }

    pub fn is_empty(&self) -> bool {
        self.members.is_empty()
    }

    pub fn player(&self, id: &str) -> Option<&PlayerView> {
        self.members.get(id).map(|m| &m.player)
    }

    pub fn sim(&self) -> &SimResult {
        &self.sim
    }

    /// Adds a player and returns their id, or None when the room is full.
    pub fn join(&mut self, name: &str, tx: Tx) -> Option<String> {
        if self.members.len() >= MAX_PLAYERS {
            return None;
        }
        let used: Vec<u32> = self.members.values().map(|m| m.player.color).collect();
        let slot = PLAYER_COLORS.iter().position(|c| !used.contains(c)).unwrap_or(0);
        let id = format!("p{}", NEXT_PLAYER.fetch_add(1, Ordering::Relaxed));
        let name: String = name.trim().chars().take(16).collect();
        let name = if name.is_empty() { "Tinkerer".to_string() } else { name };
        let player = PlayerView {
            id: id.clone(),
            name: name.clone(),
            color: PLAYER_COLORS[slot],
            p: self.world.spawns[slot % self.world.spawns.len()],
            yaw: std::f64::consts::PI,
            moving: false,
            air: false,
            holding: None,
        };
        self.members.insert(id.clone(), Member { tx, player });
        let (players, cables) = (self.player_views(), self.cable_views());
        let welcome = ServerMsg::Welcome {
            you: &id,
            room: &self.code,
            defs: defs(),
            world: &self.world,
            players: &players,
            cables: &cables,
            sim: &self.sim,
        }
        .json();
        let _ = self.members[&id].tx.send(welcome.into());
        self.event(EventKind::Joined, &format!("{name} joined."), Some(&id));
        Some(id)
    }

    pub fn leave(&mut self, id: &str) {
        self.drop_held(id);
        if let Some(m) = self.members.remove(id) {
            self.event(EventKind::Left, &format!("{} left.", m.player.name), None);
        }
    }

    pub fn handle(&mut self, id: &str, msg: ClientMsg) {
        if !self.members.contains_key(id) {
            return;
        }
        match msg {
            ClientMsg::Hello { .. } => {}
            ClientMsg::Pose { p, yaw, moving, air } => {
                if !(p.iter().all(|v| v.is_finite()) && yaw.is_finite()) {
                    return;
                }
                let [hx, hz] = self.world.half;
                let pl = &mut self.members.get_mut(id).unwrap().player;
                pl.p = [p[0].clamp(-hx, hx), p[1].clamp(-5.0, 50.0), p[2].clamp(-hz, hz)];
                pl.yaw = yaw;
                pl.moving = moving;
                pl.air = air;
            }
            ClientMsg::Grab { cable, end } => self.grab(id, &cable, end),
            ClientMsg::Plug { m, p } => self.plug(id, PortRef { m, p }),
            ClientMsg::Drop => self.drop_held(id),
            ClientMsg::Reset => {
                self.reset_cables();
                self.event(EventKind::Pop, "Everything snapped back to where it started.", None);
            }
        }
    }

    fn grab(&mut self, id: &str, cable: &str, end: usize) {
        let pl = &self.members[id].player;
        if pl.holding.is_some() || end > 1 {
            return;
        }
        let me = [pl.p[0], pl.p[2]];
        let Some(c) = self.cables.iter_mut().find(|c| c.id == cable) else { return };
        let e = &mut c.ends[end];
        if matches!(e.state, EndState::Held(_)) {
            return self.error(id, "Someone else has that end.");
        }
        if dist(me, e.xz()) > REACH {
            return self.error(id, "Too far away to grab that.");
        }
        e.state = EndState::Held(id.to_string());
        self.members.get_mut(id).unwrap().player.holding = Some(Holding { cable: cable.to_string(), end });
        self.update_links();
    }

    fn plug(&mut self, id: &str, socket: PortRef) {
        let pl = &self.members[id].player;
        let Some(h) = pl.holding.clone() else { return };
        let me = [pl.p[0], pl.p[2]];
        let (Some(m), Some(pos)) = (self.world.machine(&socket.m), self.world.port_pos(&socket)) else { return };
        let Some(port) = port_def(&m.kind, &socket.p) else { return };
        if dist(me, [pos[0], pos[2]]) > REACH {
            return self.error(id, "Get closer to the socket.");
        }
        let taken = self.cables.iter().any(|c| c.ends.iter().any(|e| e.state == EndState::Plugged(socket.clone())));
        if taken {
            return self.error(id, "That socket is taken.");
        }
        let Some(ci) = self.cables.iter().position(|c| c.id == h.cable) else { return };
        let c = &self.cables[ci];
        if c.res != port.res {
            return self.error(id, &format!("That's {} into {}. No.", c.res.name(), port.res.name()));
        }
        if let EndState::Plugged(other) = &c.ends[1 - h.end].state {
            if other.m == socket.m {
                return self.error(id, "A machine can't plug into itself.");
            }
            let other_dir = self.world.machine(&other.m).and_then(|om| port_def(&om.kind, &other.p)).map(|p| p.dir);
            if other_dir == Some(port.dir) {
                let both = if port.dir == PortDir::In { "inputs" } else { "outputs" };
                return self.error(id, &format!("Both ends would be {both}."));
            }
        }
        let world = &self.world;
        let c = &mut self.cables[ci];
        c.ends[h.end].state = EndState::Plugged(socket);
        c.move_end(world, h.end, pos);
        self.members.get_mut(id).unwrap().player.holding = None;
        self.update_links();
    }

    fn drop_held(&mut self, id: &str) {
        let Some(m) = self.members.get_mut(id) else { return };
        let Some(h) = m.player.holding.take() else { return };
        let p = m.player.p;
        if let Some(c) = self.cables.iter_mut().find(|c| c.id == h.cable) {
            c.ends[h.end].state = EndState::Loose;
            c.move_end(&self.world, h.end, [p[0], LOOSE_Y, p[2]]);
        }
        self.update_links();
    }

    /// Advances the world one step and sends everyone a snapshot.
    pub fn tick(&mut self) {
        if self.members.is_empty() {
            return;
        }
        let mut popped: Vec<(String, String)> = vec![];
        for ci in 0..self.cables.len() {
            // Ends follow whatever holds them.
            for e in 0..2 {
                let target = match &self.cables[ci].ends[e].state {
                    EndState::Plugged(r) => self.world.port_pos(r),
                    EndState::Held(pid) => self.members.get(pid).map(|m| {
                        let p = m.player.p;
                        [p[0], p[1] + HAND_Y, p[2]]
                    }),
                    EndState::Loose => None,
                };
                if let Some(t) = target {
                    self.cables[ci].move_end(&self.world, e, t);
                }
            }
            // Enforce length: loose ends get dragged, held ends get clamped or yanked away.
            let c = &mut self.cables[ci];
            if c.used_length() > c.length + 1e-6 {
                let mut order = [0usize, 1];
                order.sort_by_key(|&e| matches!(c.ends[e].state, EndState::Held(_)));
                for e in order {
                    let allowed = (c.length - c.fixed_length(e)).max(0.0);
                    let pivot = c.pivot(e);
                    let cur = dist(c.ends[e].xz(), pivot);
                    if cur <= allowed {
                        continue;
                    }
                    let clamped = clamp_toward(pivot, c.ends[e].xz(), allowed);
                    match c.ends[e].state.clone() {
                        EndState::Loose => {
                            c.move_end(&self.world, e, [clamped[0], LOOSE_Y, clamped[1]]);
                        }
                        EndState::Held(pid) => {
                            let y = c.ends[e].pos[1];
                            if cur - allowed > POP_DISTANCE {
                                c.ends[e].state = EndState::Loose;
                                c.move_end(&self.world, e, [clamped[0], LOOSE_Y, clamped[1]]);
                                popped.push((pid, c.res.name().to_string()));
                            } else {
                                c.move_end(&self.world, e, [clamped[0], y, clamped[1]]);
                            }
                        }
                        EndState::Plugged(_) => {}
                    }
                }
            }
        }
        for (pid, res) in popped {
            if let Some(m) = self.members.get_mut(&pid) {
                m.player.holding = None;
                let text = format!("The {res} line was yanked out of {}'s hands!", m.player.name);
                self.event(EventKind::Pop, &text, None);
            }
            self.update_links();
        }

        let (players, cables) = (self.player_views(), self.cable_views());
        let sim = self.sim_dirty.then_some(&self.sim);
        self.sim_dirty = false;
        self.broadcast(&ServerMsg::Snap { players: &players, cables: &cables, sim });
    }

    /// Recomputes working connections and, if they changed, the simulation.
    fn update_links(&mut self) {
        let world = &self.world;
        let dir = |r: &PortRef| world.machine(&r.m).and_then(|m| port_def(&m.kind, &r.p)).map(|p| p.dir);
        let links: Vec<Link> = self
            .cables
            .iter()
            .filter_map(|c| match (&c.ends[0].state, &c.ends[1].state) {
                (EndState::Plugged(a), EndState::Plugged(b)) => match (dir(a), dir(b)) {
                    (Some(PortDir::Out), Some(PortDir::In)) => Some(Link { from: a.clone(), to: b.clone() }),
                    (Some(PortDir::In), Some(PortDir::Out)) => Some(Link { from: b.clone(), to: a.clone() }),
                    _ => None,
                },
                _ => None,
            })
            .collect();
        if links == self.links && !self.sim.active.is_empty() {
            return;
        }
        self.links = links;
        let was = self.sim.solved;
        self.sim = simulate(&self.world.machines, &self.links);
        self.sim_dirty = true;
        if self.sim.solved && !was {
            let text = format!("{} is humming! Everything is running.", self.world.name);
            self.event(EventKind::Solved, &text, None);
        }
    }

    fn player_views(&self) -> Vec<PlayerView> {
        self.members.values().map(|m| m.player.clone()).collect()
    }

    pub fn cable_views(&self) -> Vec<CableView> {
        let r2 = |v: f64| (v * 100.0).round() / 100.0;
        self.cables
            .iter()
            .map(|c| CableView {
                id: c.id.clone(),
                res: c.res,
                length: c.length,
                used: r2(c.used_length()),
                anchors: c.anchors.iter().map(|a| [r2(a.p[0]), r2(a.p[1])]).collect(),
                ends: [0, 1].map(|i| {
                    let e = &c.ends[i];
                    let pos = e.pos.map(r2);
                    match &e.state {
                        EndState::Plugged(r) => {
                            EndView { state: "plugged", m: Some(r.m.clone()), p: Some(r.p.clone()), by: None, pos }
                        }
                        EndState::Held(by) => EndView { state: "held", m: None, p: None, by: Some(by.clone()), pos },
                        EndState::Loose => EndView { state: "loose", m: None, p: None, by: None, pos },
                    }
                }),
            })
            .collect()
    }

    fn event(&self, kind: EventKind, text: &str, except: Option<&str>) {
        let msg: Arc<str> = ServerMsg::Event { kind, text }.json().into();
        for (id, m) in &self.members {
            if Some(id.as_str()) != except {
                let _ = m.tx.send(msg.clone());
            }
        }
    }

    fn error(&self, id: &str, text: &str) {
        if let Some(m) = self.members.get(id) {
            let _ = m.tx.send(ServerMsg::Error { text }.json().into());
        }
    }

    fn broadcast(&self, msg: &ServerMsg) {
        let msg: Arc<str> = msg.json().into();
        for m in self.members.values() {
            let _ = m.tx.send(msg.clone());
        }
    }
}

fn clamp_toward(pivot: V2, p: V2, max: f64) -> V2 {
    let d = sub(p, pivot);
    let l = crate::geom::len(d);
    if l <= max || l < 1e-9 {
        return p;
    }
    add(pivot, scale(d, max / l))
}
