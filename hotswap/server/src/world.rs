//! Static world: ground, obstacles, machines and starting cables. Sent to clients on join.

use crate::defs::{machine_def, port_def, Resource};
use crate::geom::{Poly, V2};
use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(tag = "kind", rename_all = "lowercase")]
pub enum Obstacle {
    /// Axis-aligned box: crates, fences, sheds.
    Box { x: f64, z: f64, w: f64, d: f64, h: f64, look: &'static str },
    /// Round post.
    Post { x: f64, z: f64, r: f64, h: f64 },
}

#[derive(Debug, Clone, Serialize)]
pub struct Machine {
    pub id: String,
    pub kind: String,
    pub x: f64,
    pub z: f64,
    /// Quarter turns around +Y.
    pub rot: u8,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, serde::Deserialize)]
pub struct PortRef {
    pub m: String,
    pub p: String,
}

#[derive(Debug, Clone)]
pub struct CableSpawn {
    pub id: &'static str,
    pub res: Resource,
    pub length: f64,
    pub plugged: PortRef,
    pub loose_at: V2,
}

#[derive(Debug, Clone, Serialize)]
pub struct World {
    pub name: &'static str,
    pub half: [f64; 2],
    pub obstacles: Vec<Obstacle>,
    pub machines: Vec<Machine>,
    pub spawns: Vec<[f64; 3]>,
    #[serde(skip)]
    pub cables: Vec<CableSpawn>,
    /// Shapes cables wrap around: filled in by `finish`.
    #[serde(skip)]
    pub wraps: Vec<WrapShape>,
}

/// An obstacle as cables see it.
#[derive(Debug, Clone)]
pub struct WrapShape {
    /// What a cable cannot pass through: the padded footprint, a hair smaller.
    pub blocker: Poly,
    /// Where a cable bends around it: the padded footprint's corners.
    pub corners: Vec<V2>,
}

/// How far a wrapped cable sits from the obstacle it wraps around.
pub const CABLE_PAD: f64 = 0.15;
/// The same for machines, which have sockets right at their sides.
pub const MACHINE_PAD: f64 = 0.06;
/// Blocking shapes are this much smaller than the wrap corners, so a line that runs exactly
/// along a padded edge (between two of its corners) doesn't count as blocked.
const BLOCK_SLACK: f64 = 0.005;

impl World {
    pub fn machine(&self, id: &str) -> Option<&Machine> {
        self.machines.iter().find(|m| m.id == id)
    }

    /// World position of a socket. Rotation matches three.js `rotation.y`.
    pub fn port_pos(&self, r: &PortRef) -> Option<[f64; 3]> {
        let m = self.machine(&r.m)?;
        let p = port_def(&m.kind, &r.p)?;
        let [ox, oy, oz] = p.offset;
        let (s, c) = (f64::from(m.rot) * std::f64::consts::FRAC_PI_2).sin_cos();
        Some([m.x + ox * c + oz * s, oy, m.z - ox * s + oz * c])
    }

    pub fn segment_blocked(&self, a: V2, b: V2) -> bool {
        self.wraps.iter().any(|w| w.blocker.blocks(a, b))
    }

    /// If the straight line `pivot -> to` cuts through obstacles, the corner a taut line coming
    /// from the `from` side would bend around: among the corners of the blocking shapes that lie
    /// on `from`'s side of the line, the one furthest round from it (the tangent point).
    pub fn wrap_corner(&self, pivot: V2, from: V2, to: V2) -> Option<V2> {
        use crate::geom::{angle, cross, dist, sub};
        let dir = sub(to, pivot);
        let side = cross(dir, sub(from, pivot));
        if side.abs() < 1e-12 {
            return None;
        }
        let reach = dist(to, pivot);
        self.wraps
            .iter()
            .filter(|w| w.blocker.blocks(pivot, to))
            .flat_map(|w| w.corners.iter().copied())
            .filter(|c| {
                let rel = sub(*c, pivot);
                cross(dir, rel) * side > 1e-12 && dist(*c, pivot) > 1e-3 && dist(*c, pivot) < reach
            })
            .max_by(|a, b| angle(dir, sub(*a, pivot)).total_cmp(&angle(dir, sub(*b, pivot))))
    }

    /// Computes the collision shapes. Call after filling in obstacles and machines.
    pub fn finish(mut self) -> World {
        // (footprint, corner pad). Blocking uses a slightly smaller pad than the wrap corners, so a
        // line becomes blocked at about the moment it sweeps past a corner. Machines get a small
        // pad because their sockets sit just outside their footprint.
        let mut shapes: Vec<(Poly, f64)> = self
            .obstacles
            .iter()
            .map(|o| match *o {
                Obstacle::Box { x, z, w, d, .. } => (Poly::rect(x, z, w / 2.0, d / 2.0), CABLE_PAD),
                Obstacle::Post { x, z, r, .. } => (Poly::circle(x, z, r, 8), CABLE_PAD),
            })
            .collect();
        for m in &self.machines {
            let def = machine_def(&m.kind).expect("known machine kind");
            let (w, d) = if m.rot % 2 == 0 { (def.size[0], def.size[2]) } else { (def.size[2], def.size[0]) };
            shapes.push((Poly::rect(m.x, m.z, w / 2.0, d / 2.0), MACHINE_PAD));
        }
        debug_assert!(shapes.iter().all(|(p, _)| p.is_ccw()));
        let blockers: Vec<Poly> = shapes.iter().map(|(p, pad)| p.offset(pad - BLOCK_SLACK)).collect();
        self.wraps = shapes
            .iter()
            .zip(&blockers)
            .map(|((p, pad), blocker)| WrapShape {
                blocker: blocker.clone(),
                // A corner buried in another obstacle (where fences meet) can't hold a cable.
                corners: p.offset(*pad).0.into_iter().filter(|c| !blockers.iter().any(|b| contains(b, *c))).collect(),
            })
            .collect();
        self
    }
}

fn contains(p: &Poly, q: V2) -> bool {
    let n = p.0.len();
    (0..n).all(|i| crate::geom::cross(crate::geom::sub(p.0[(i + 1) % n], p.0[i]), crate::geom::sub(q, p.0[i])) > 0.0)
}

fn fence(x: f64, z: f64, w: f64, d: f64) -> Obstacle {
    Obstacle::Box { x, z, w, d, h: 1.3, look: "fence" }
}

fn machine(id: &str, kind: &str, x: f64, z: f64, rot: u8) -> Machine {
    Machine { id: id.into(), kind: kind.into(), x, z, rot }
}

fn pr(m: &str, p: &str) -> PortRef {
    PortRef { m: m.into(), p: p.into() }
}

/// The first playground: a fenced yard split by a wall with one gap.
pub fn yard() -> World {
    let h = 18.0;
    let post = |x, z| Obstacle::Post { x, z, r: 0.22, h: 1.8 };
    let crate_ = |x, z, s, hh| Obstacle::Box { x, z, w: s, d: s, h: hh, look: "crate" };
    World {
        name: "The Yard",
        half: [h, h],
        obstacles: vec![
            // Perimeter.
            fence(0.0, -h, 2.0 * h + 0.4, 0.4),
            fence(0.0, h, 2.0 * h + 0.4, 0.4),
            fence(-h, 0.0, 0.4, 2.0 * h),
            fence(h, 0.0, 0.4, 2.0 * h),
            // Dividing wall with a 3 m gap between x = -4.5 and x = -1.5.
            Obstacle::Box { x: -11.25, z: 0.0, w: 13.5, d: 0.5, h: 2.2, look: "wall" },
            Obstacle::Box { x: 8.25, z: 0.0, w: 19.5, d: 0.5, h: 2.2, look: "wall" },
            // Shed the water hose has to go around.
            Obstacle::Box { x: 9.0, z: 7.5, w: 4.0, d: 5.0, h: 2.6, look: "shed" },
            // Posts: things to wrap cables around, on purpose or not.
            post(-6.5, 3.6),
            post(1.5, -4.5),
            post(-3.0, 9.0),
            post(4.0, 4.0),
            post(-1.0, -9.0),
            post(-9.0, -5.0),
            post(12.0, -12.0),
            post(-14.0, -12.0),
            // Crates to hop on.
            crate_(-14.5, 15.0, 1.4, 1.0),
            crate_(-13.0, 15.6, 1.1, 0.8),
            crate_(-2.0, 14.5, 1.2, 1.0),
            crate_(14.0, 14.0, 1.6, 1.2),
            crate_(10.5, -4.0, 1.2, 1.0),
        ],
        machines: vec![
            machine("dyn1", "dynamo", -12.0, 6.0, 0),
            machine("lamp", "lamp", 6.0, -6.0, 0),
            machine("dyn2", "dynamo", -8.0, 14.0, 0),
            machine("pump", "pump", 2.0, 12.0, 0),
            machine("duck", "fountain", 14.0, 3.0, 0),
        ],
        spawns: vec![[-4.0, 0.0, 12.0], [-5.0, 0.0, 12.5], [-4.0, 0.0, 13.5], [-5.0, 0.0, 14.0]],
        cables: vec![
            CableSpawn { id: "c1", res: Resource::Power, length: 22.0, plugged: pr("dyn1", "out"), loose_at: [-10.0, 7.2] },
            CableSpawn { id: "c2", res: Resource::Power, length: 12.0, plugged: pr("dyn2", "out"), loose_at: [-6.0, 15.0] },
            CableSpawn { id: "h1", res: Resource::Water, length: 15.0, plugged: pr("pump", "wout"), loose_at: [3.8, 13.2] },
        ],
        wraps: vec![],
    }
    .finish()
}
