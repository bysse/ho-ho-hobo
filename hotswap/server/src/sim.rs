//! Resource flow simulation. Runs on the server; results are sent to clients for display.

use crate::defs::{machine_def, Behavior, PortDir};
use crate::world::{Machine, PortRef};
use serde::Serialize;
use std::collections::{BTreeMap, HashSet};

#[derive(Debug, Clone, Default, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SimResult {
    /// Flow on each port, keyed "machine:port". Inputs: amount received. Outputs: amount sent.
    pub flow: BTreeMap<String, f64>,
    pub active: BTreeMap<String, bool>,
    pub goals_met: usize,
    pub goals_total: usize,
    pub solved: bool,
}

/// A working connection: an output port feeding an input port.
#[derive(Debug, Clone, PartialEq)]
pub struct Link {
    pub from: PortRef,
    pub to: PortRef,
}

const EPS: f64 = 1e-6;

fn key(m: &str, p: &str) -> String {
    format!("{m}:{p}")
}

pub fn simulate(machines: &[Machine], links: &[Link]) -> SimResult {
    let mut flow: BTreeMap<String, f64> = BTreeMap::new();
    let mut active: BTreeMap<String, bool> = BTreeMap::new();
    let connected: HashSet<String> =
        links.iter().flat_map(|c| [key(&c.from.m, &c.from.p), key(&c.to.m, &c.to.p)]).collect();

    // Iterate to a fixed point. Graph depth bounds the iterations needed; loops either settle
    // or are cut off by the cap.
    let max_iter = machines.len() * 2 + 4;
    for _ in 0..max_iter {
        let mut changed = false;
        let mut set = |flow: &mut BTreeMap<String, f64>, k: String, v: f64| {
            let old = flow.insert(k, v).unwrap_or(0.0);
            if (old - v).abs() > EPS {
                changed = true;
            }
        };

        for c in links {
            let v = flow.get(&key(&c.from.m, &c.from.p)).copied().unwrap_or(0.0);
            set(&mut flow, key(&c.to.m, &c.to.p), v);
        }

        for m in machines {
            let Some(def) = machine_def(&m.kind) else { continue };
            let ins = def.ports.iter().filter(|p| p.dir == PortDir::In);
            let outs: Vec<_> = def.ports.iter().filter(|p| p.dir == PortDir::Out).collect();
            let got = |flow: &BTreeMap<String, f64>, pid: &str| flow.get(&key(&m.id, pid)).copied().unwrap_or(0.0);
            let total_in: f64 = ins.clone().map(|p| got(&flow, p.id)).sum();
            let on = match def.behavior {
                Behavior::Source => {
                    for o in &outs {
                        set(&mut flow, key(&m.id, o.id), o.amount);
                    }
                    true
                }
                Behavior::Converter | Behavior::Goal => {
                    let on = ins.clone().all(|p| got(&flow, p.id) + EPS >= p.amount);
                    for o in &outs {
                        set(&mut flow, key(&m.id, o.id), if on { o.amount } else { 0.0 });
                    }
                    on
                }
                Behavior::Splitter => {
                    let live = outs.iter().filter(|o| connected.contains(&key(&m.id, o.id))).count();
                    for o in &outs {
                        let v = if connected.contains(&key(&m.id, o.id)) { total_in / live as f64 } else { 0.0 };
                        set(&mut flow, key(&m.id, o.id), v);
                    }
                    total_in > EPS
                }
                Behavior::Merger => {
                    for o in &outs {
                        set(&mut flow, key(&m.id, o.id), total_in);
                    }
                    total_in > EPS
                }
            };
            active.insert(m.id.clone(), on);
        }
        if !changed {
            break;
        }
    }

    let goals: Vec<_> =
        machines.iter().filter(|m| machine_def(&m.kind).is_some_and(|d| d.behavior == Behavior::Goal)).collect();
    let goals_met = goals.iter().filter(|g| active.get(&g.id).copied().unwrap_or(false)).count();
    SimResult { flow, active, goals_met, goals_total: goals.len(), solved: !goals.is_empty() && goals_met == goals.len() }
}
