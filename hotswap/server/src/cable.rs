//! Cables and hoses as taut strings on the ground that wrap around obstacles.
//!
//! A cable is a polyline: end 0, any number of wrap anchors (obstacle corners), end 1. When an
//! end moves and its last segment would cut through an obstacle, the corner it swept past
//! becomes a new anchor. When the bend at an anchor straightens out (its turn direction flips),
//! the anchor is released. This is path dependent, like a real rope: walking around a post
//! twice wraps it twice.

use crate::defs::Resource;
use crate::geom::{cross, dist, sub, V2};
use crate::world::{PortRef, World};

#[derive(Debug, Clone, PartialEq)]
pub enum EndState {
    Plugged(PortRef),
    Held(String),
    Loose,
}

#[derive(Debug, Clone)]
pub struct End {
    pub state: EndState,
    /// World position (x, y, z).
    pub pos: [f64; 3],
}

impl End {
    pub fn xz(&self) -> V2 {
        [self.pos[0], self.pos[2]]
    }
}

#[derive(Debug, Clone)]
pub struct Anchor {
    pub p: V2,
    /// Turn direction at this corner, walking from end 0 to end 1.
    pub turn: f64,
}

#[derive(Debug, Clone)]
pub struct Cable {
    pub id: String,
    pub res: Resource,
    pub length: f64,
    pub ends: [End; 2],
    pub anchors: Vec<Anchor>,
}

const MAX_WRAPS_PER_STEP: usize = 12;

impl Cable {
    /// Ground polyline from end 0 to end 1.
    pub fn points(&self) -> Vec<V2> {
        let mut v = Vec::with_capacity(self.anchors.len() + 2);
        v.push(self.ends[0].xz());
        v.extend(self.anchors.iter().map(|a| a.p));
        v.push(self.ends[1].xz());
        v
    }

    pub fn used_length(&self) -> f64 {
        self.points().windows(2).map(|w| dist(w[0], w[1])).sum()
    }

    /// The point the given end's last segment runs to: its nearest anchor, or the other end.
    pub fn pivot(&self, end: usize) -> V2 {
        match (end, self.anchors.is_empty()) {
            (_, true) => self.ends[1 - end].xz(),
            (0, false) => self.anchors[0].p,
            _ => self.anchors[self.anchors.len() - 1].p,
        }
    }

    /// Length used by everything except the given end's last segment.
    pub fn fixed_length(&self, end: usize) -> f64 {
        self.used_length() - dist(self.ends[end].xz(), self.pivot(end))
    }

    /// Turn direction at anchor `i` with the cable's current neighbours.
    fn turn_at(&self, i: usize) -> f64 {
        let pts = self.points();
        let (a, b, c) = (pts[i], pts[i + 1], pts[i + 2]);
        cross(sub(b, a), sub(c, b))
    }

    /// Moves an end to `to` (keeping its height), wrapping and unwrapping as needed.
    pub fn move_end(&mut self, world: &World, end: usize, to: [f64; 3]) {
        let from = self.ends[end].xz();
        let target = [to[0], to[2]];
        self.ends[end].pos = to;

        // Release anchors whose bend has straightened out.
        while !self.anchors.is_empty() {
            let (idx, anchor_i) = if end == 0 { (0, 0) } else { (self.anchors.len() - 1, self.anchors.len() - 1) };
            let turn = self.turn_at(idx);
            if turn * self.anchors[anchor_i].turn > 0.0 {
                break;
            }
            self.anchors.remove(anchor_i);
        }

        // Wrap: while the line from the nearest anchor to the end cuts through something, bend it
        // around the corner a taut line would touch.
        for _ in 0..MAX_WRAPS_PER_STEP {
            let pivot = self.pivot(end);
            let Some(corner) = world.wrap_corner(pivot, from, target) else { break };
            let anchor = Anchor { p: corner, turn: 0.0 };
            let i = if end == 0 {
                self.anchors.insert(0, anchor);
                0
            } else {
                self.anchors.push(anchor);
                self.anchors.len() - 1
            };
            let turn = self.turn_at(i);
            if turn.abs() < 1e-9 {
                self.anchors.remove(i);
                break;
            }
            self.anchors[i].turn = turn;
        }
    }
}
