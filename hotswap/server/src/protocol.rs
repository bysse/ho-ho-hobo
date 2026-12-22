//! Wire protocol (JSON over WebSocket). Mirrored by hand in client/src/protocol.ts.

use crate::defs::{machine_defs, resource_info, MachineDef, Resource, ResourceInfo};
use crate::sim::SimResult;
use crate::world::World;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Debug, Deserialize)]
#[serde(tag = "t", rename_all = "lowercase")]
pub enum ClientMsg {
    Hello { room: String, name: String },
    /// The client simulates its own character and reports where it is.
    Pose { p: [f64; 3], yaw: f64, moving: bool, air: bool },
    /// Pick up a cable end (unplugging it if plugged in).
    Grab { cable: String, end: usize },
    /// Plug the held end into a socket.
    Plug { m: String, p: String },
    Drop,
    Reset,
}

/// Static data the client needs to render and give feedback.
#[derive(Debug, Serialize)]
pub struct Defs {
    pub resources: BTreeMap<Resource, ResourceInfo>,
    pub machines: &'static BTreeMap<String, MachineDef>,
}

pub fn defs() -> Defs {
    Defs { resources: Resource::ALL.iter().map(|&r| (r, resource_info(r))).collect(), machines: machine_defs() }
}

#[derive(Debug, Clone, Serialize)]
pub struct Holding {
    pub cable: String,
    pub end: usize,
}

#[derive(Debug, Clone, Serialize)]
pub struct PlayerView {
    pub id: String,
    pub name: String,
    pub color: u32,
    pub p: [f64; 3],
    pub yaw: f64,
    pub moving: bool,
    pub air: bool,
    pub holding: Option<Holding>,
}

#[derive(Debug, Clone, Serialize)]
pub struct EndView {
    /// "plugged" | "held" | "loose"
    pub state: &'static str,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub m: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub p: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub by: Option<String>,
    pub pos: [f64; 3],
}

#[derive(Debug, Clone, Serialize)]
pub struct CableView {
    pub id: String,
    pub res: Resource,
    pub length: f64,
    pub used: f64,
    /// Wrap anchors between the two ends, on the ground.
    pub anchors: Vec<[f64; 2]>,
    pub ends: [EndView; 2],
}

#[derive(Debug, Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum EventKind {
    Solved,
    Pop,
    Joined,
    Left,
}

#[derive(Debug, Serialize)]
#[serde(tag = "t", rename_all = "lowercase")]
pub enum ServerMsg<'a> {
    Welcome {
        you: &'a str,
        room: &'a str,
        defs: Defs,
        world: &'a World,
        players: &'a [PlayerView],
        cables: &'a [CableView],
        sim: &'a SimResult,
    },
    /// Sent every tick. `sim` only when it changed.
    Snap {
        players: &'a [PlayerView],
        cables: &'a [CableView],
        #[serde(skip_serializing_if = "Option::is_none")]
        sim: Option<&'a SimResult>,
    },
    Event { kind: EventKind, text: &'a str },
    Error { text: &'a str },
}

impl ServerMsg<'_> {
    pub fn json(&self) -> String {
        serde_json::to_string(self).expect("server messages serialize")
    }
}
