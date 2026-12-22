use hotswap_server::cable::{Cable, End, EndState};
use hotswap_server::defs::Resource;
use hotswap_server::geom::dist;
use hotswap_server::world::{Obstacle, World};

fn one_post_world() -> World {
    World {
        name: "test",
        half: [20.0, 20.0],
        obstacles: vec![Obstacle::Post { x: 0.0, z: 0.0, r: 0.3, h: 2.0 }],
        machines: vec![],
        spawns: vec![],
        cables: vec![],
        wraps: vec![],
    }
    .finish()
}

fn cable(a: [f64; 2], b: [f64; 2]) -> Cable {
    Cable {
        id: "c".into(),
        res: Resource::Power,
        length: 100.0,
        ends: [
            End { state: EndState::Loose, pos: [a[0], 0.1, a[1]] },
            End { state: EndState::Loose, pos: [b[0], 0.1, b[1]] },
        ],
        anchors: vec![],
    }
}

/// Moves end `e` along an arc around the origin from angle a0 to a1 (radians), in small steps.
fn arc(w: &World, c: &mut Cable, e: usize, r: f64, a0: f64, a1: f64) {
    let steps = 120;
    for i in 1..=steps {
        let a = a0 + (a1 - a0) * i as f64 / steps as f64;
        c.move_end(w, e, [r * a.cos(), 0.1, r * a.sin()]);
    }
}

#[test]
fn wraps_around_a_post_and_unwraps_when_walking_back() {
    let w = one_post_world();
    use std::f64::consts::FRAC_PI_2 as Q;
    // End 0 fixed south of the post, end 1 starts between it and the post.
    let mut c = cable([0.0, -5.0], [0.0, -2.0]);
    // Walk end 1 half way around (east side) to the north of the post.
    arc(&w, &mut c, 1, 2.0, -Q, Q);
    assert!(!c.anchors.is_empty(), "cable should wrap the post");
    let straight = dist(c.ends[0].xz(), c.ends[1].xz());
    assert!(c.used_length() > straight + 0.005, "wrapped cable is longer than a straight line");
    for a in &c.anchors {
        assert!(dist(a.p, [0.0, 0.0]) < 0.6, "anchors hug the post");
    }
    // Walk back the same way: everything unwraps.
    arc(&w, &mut c, 1, 2.0, Q, -Q);
    assert!(c.anchors.is_empty(), "cable should unwrap, has {} anchors", c.anchors.len());
}

#[test]
fn walking_all_the_way_around_wraps_once_and_the_other_end_can_unwrap_it() {
    let w = one_post_world();
    use std::f64::consts::{FRAC_PI_2 as Q, PI};
    let mut c = cable([0.0, -5.0], [0.0, -2.0]);
    arc(&w, &mut c, 1, 2.0, -Q, -Q + 2.0 * PI - 0.3);
    let wrapped = c.used_length();
    assert!(c.anchors.len() >= 3, "a full loop hugs the post on all sides");
    // Undo it by walking end 1 back the way it came.
    arc(&w, &mut c, 1, 2.0, -Q + 2.0 * PI - 0.3, -Q);
    assert!(c.anchors.is_empty());
    assert!(c.used_length() < wrapped);
}

#[test]
fn moving_without_obstacles_never_wraps() {
    let w = one_post_world();
    let mut c = cable([5.0, 5.0], [6.0, 5.0]);
    for i in 0..50 {
        c.move_end(&w, 1, [6.0 + i as f64 * 0.2, 0.1, 5.0 + i as f64 * 0.1]);
    }
    assert!(c.anchors.is_empty());
}
