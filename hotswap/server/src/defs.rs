//! Static game data: resources, machine kinds and their ports. Sent to clients on join.

use serde::Serialize;
use std::collections::BTreeMap;
use std::sync::OnceLock;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, PartialOrd, Ord, Serialize, serde::Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Resource {
    Power,
    Water,
    Steam,
}

impl Resource {
    pub const ALL: [Resource; 3] = [Resource::Power, Resource::Water, Resource::Steam];
    pub fn name(self) -> &'static str {
        match self {
            Resource::Power => "power",
            Resource::Water => "water",
            Resource::Steam => "steam",
        }
    }
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ResourceInfo {
    pub label: &'static str,
    /// What players drag around: "cable" or "hose".
    pub line: &'static str,
    pub color: u32,
    /// Max straight-line length of one line, in world units.
    pub max_length: f64,
    pub radius: f64,
}

pub fn resource_info(r: Resource) -> ResourceInfo {
    match r {
        Resource::Power => ResourceInfo { label: "Power", line: "cable", color: 0xffc83d, max_length: 9.0, radius: 0.07 },
        Resource::Water => ResourceInfo { label: "Water", line: "hose", color: 0x3da5ff, max_length: 7.0, radius: 0.12 },
        Resource::Steam => ResourceInfo { label: "Steam", line: "hose", color: 0xff6b5b, max_length: 6.0, radius: 0.14 },
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum PortDir {
    In,
    Out,
}

#[derive(Debug, Clone, Serialize)]
pub struct PortDef {
    pub id: &'static str,
    pub dir: PortDir,
    pub res: Resource,
    /// For inputs: required amount (0 = takes whatever arrives). For outputs: amount produced
    /// when active (splitters and mergers ignore it).
    pub amount: f64,
    /// Local offset from the machine origin, before rotation.
    pub offset: [f64; 3],
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum Behavior {
    Source,
    Converter,
    Goal,
    Splitter,
    Merger,
}

#[derive(Debug, Clone, Serialize)]
pub struct MachineDef {
    pub kind: String,
    pub name: String,
    pub blurb: String,
    pub behavior: Behavior,
    /// Width (x), height (y), depth (z).
    pub size: [f64; 3],
    pub color: u32,
    pub ports: Vec<PortDef>,
}

fn port(id: &'static str, dir: PortDir, res: Resource, amount: f64, offset: [f64; 3]) -> PortDef {
    PortDef { id, dir, res, amount, offset }
}

fn build() -> BTreeMap<String, MachineDef> {
    use PortDir::*;
    use Resource::*;
    let m = |kind: &str, name: &str, blurb: &str, behavior, size, color, ports| MachineDef {
        kind: kind.into(),
        name: name.into(),
        blurb: blurb.into(),
        behavior,
        size,
        color,
        ports,
    };
    let mut defs = vec![
        m("dynamo", "Hamster Dynamo", "A very motivated hamster. Makes 2 power.", Behavior::Source,
          [1.6, 1.4, 1.6], 0xe0a458,
          vec![port("out", Out, Power, 2.0, [0.95, 0.4, 0.0])]),
        m("pump", "Burping Pump", "Needs 1 power, makes 2 water. Burps.", Behavior::Converter,
          [1.4, 1.6, 1.4], 0x6cc4a1,
          vec![port("pin", In, Power, 1.0, [-0.85, 0.4, 0.0]), port("wout", Out, Water, 2.0, [0.85, 0.4, 0.0])]),
        m("kettle", "Kettle Supreme", "Needs 2 water and 1 power, makes 2 steam.", Behavior::Converter,
          [1.8, 1.8, 1.8], 0xb0b7c6,
          vec![
              port("win", In, Water, 2.0, [-1.05, 0.4, 0.4]),
              port("pin", In, Power, 1.0, [-1.05, 0.4, -0.4]),
              port("sout", Out, Steam, 2.0, [1.05, 0.4, 0.0]),
          ]),
        m("lamp", "Lamp-o-Matic", "Glows when it gets 1 power.", Behavior::Goal,
          [1.0, 2.0, 1.0], 0xd96c75,
          vec![port("pin", In, Power, 1.0, [-0.6, 0.3, 0.0])]),
        m("fountain", "Duck Fountain", "The duck wants 2 water. Do not disappoint the duck.", Behavior::Goal,
          [2.0, 1.2, 2.0], 0x9b8ec4,
          vec![port("win", In, Water, 2.0, [-1.15, 0.3, 0.0])]),
        m("organ", "Fog Organ", "Plays a song of fog with 2 steam and 1 power.", Behavior::Goal,
          [2.2, 2.4, 1.4], 0x8a5a44,
          vec![port("sin", In, Steam, 2.0, [-1.25, 0.4, 0.3]), port("pin", In, Power, 1.0, [-1.25, 0.4, -0.3])]),
    ];
    // Splitters and mergers exist for every resource: these are how lines are split and combined.
    for r in Resource::ALL {
        let info = resource_info(r);
        let noun = if info.line == "cable" { "Octo-Plug" } else { "Tee-Pipe" };
        let res = r.name();
        defs.push(m(&format!("split_{res}"), &format!("{} {noun}", info.label),
            &format!("Splits one {res} line evenly across the connected outputs."), Behavior::Splitter,
            [0.9, 0.7, 1.2], 0x5d6d7e,
            vec![
                port("in", In, r, 0.0, [-0.55, 0.3, 0.0]),
                port("o1", Out, r, 0.0, [0.55, 0.3, 0.35]),
                port("o2", Out, r, 0.0, [0.55, 0.3, -0.35]),
            ]));
        defs.push(m(&format!("merge_{res}"), &format!("{} Braider", info.label),
            &format!("Combines two {res} lines into one, adding them up."), Behavior::Merger,
            [0.9, 0.7, 1.2], 0x34495e,
            vec![
                port("i1", In, r, 0.0, [-0.55, 0.3, 0.35]),
                port("i2", In, r, 0.0, [-0.55, 0.3, -0.35]),
                port("out", Out, r, 0.0, [0.55, 0.3, 0.0]),
            ]));
    }
    defs.into_iter().map(|d| (d.kind.clone(), d)).collect()
}

pub fn machine_defs() -> &'static BTreeMap<String, MachineDef> {
    static DEFS: OnceLock<BTreeMap<String, MachineDef>> = OnceLock::new();
    DEFS.get_or_init(build)
}

pub fn machine_def(kind: &str) -> Option<&'static MachineDef> {
    machine_defs().get(kind)
}

pub fn port_def(kind: &str, port: &str) -> Option<&'static PortDef> {
    machine_def(kind)?.ports.iter().find(|p| p.id == port)
}
