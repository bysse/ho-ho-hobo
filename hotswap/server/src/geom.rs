//! 2D geometry on the ground plane (x, z) for cable wrapping.

pub type V2 = [f64; 2];

pub fn sub(a: V2, b: V2) -> V2 {
    [a[0] - b[0], a[1] - b[1]]
}
pub fn add(a: V2, b: V2) -> V2 {
    [a[0] + b[0], a[1] + b[1]]
}
pub fn scale(a: V2, k: f64) -> V2 {
    [a[0] * k, a[1] * k]
}
pub fn dot(a: V2, b: V2) -> f64 {
    a[0] * b[0] + a[1] * b[1]
}
pub fn cross(a: V2, b: V2) -> f64 {
    a[0] * b[1] - a[1] * b[0]
}
pub fn len(a: V2) -> f64 {
    dot(a, a).sqrt()
}
pub fn dist(a: V2, b: V2) -> f64 {
    len(sub(a, b))
}

/// Angle between two vectors, in [0, pi].
pub fn angle(a: V2, b: V2) -> f64 {
    cross(a, b).atan2(dot(a, b)).abs()
}

/// A convex polygon, counter-clockwise in (x, z).
#[derive(Debug, Clone)]
pub struct Poly(pub Vec<V2>);

impl Poly {
    pub fn rect(cx: f64, cz: f64, hw: f64, hd: f64) -> Poly {
        Poly(vec![[cx - hw, cz - hd], [cx + hw, cz - hd], [cx + hw, cz + hd], [cx - hw, cz + hd]])
    }

    /// Regular polygon that circumscribes a circle of radius r.
    pub fn circle(cx: f64, cz: f64, r: f64, sides: usize) -> Poly {
        let k = r / (std::f64::consts::PI / sides as f64).cos();
        Poly(
            (0..sides)
                .map(|i| {
                    let a = (i as f64 + 0.5) * std::f64::consts::TAU / sides as f64;
                    [cx + a.cos() * k, cz + a.sin() * k]
                })
                .collect(),
        )
    }

    fn centroid(&self) -> V2 {
        let n = self.0.len() as f64;
        let s = self.0.iter().fold([0.0, 0.0], |acc, p| add(acc, *p));
        scale(s, 1.0 / n)
    }

    /// Grows (d > 0) or shrinks (d < 0) the polygon by moving vertices away from the centroid
    /// along their corner bisector. Good enough for the boxes and n-gons we use.
    pub fn offset(&self, d: f64) -> Poly {
        let n = self.0.len();
        Poly(
            (0..n)
                .map(|i| {
                    let prev = self.0[(i + n - 1) % n];
                    let cur = self.0[i];
                    let next = self.0[(i + 1) % n];
                    let e1 = sub(cur, prev);
                    let e2 = sub(next, cur);
                    // Outward normals for a CCW polygon.
                    let n1 = scale([e1[1], -e1[0]], 1.0 / len(e1));
                    let n2 = scale([e2[1], -e2[0]], 1.0 / len(e2));
                    let bis = add(n1, n2);
                    let bl = len(bis);
                    if bl < 1e-9 {
                        return cur;
                    }
                    let bis = scale(bis, 1.0 / bl);
                    // Distance along the bisector that moves both edges by d.
                    let k = d / dot(bis, n1).max(0.2);
                    add(cur, scale(bis, k))
                })
                .collect(),
        )
    }

    pub fn is_ccw(&self) -> bool {
        let c = self.centroid();
        cross(sub(self.0[0], c), sub(self.0[1], c)) > 0.0
    }

    /// True if the open segment a-b passes through the polygon's interior.
    pub fn blocks(&self, a: V2, b: V2) -> bool {
        // Cyrus-Beck clipping of the segment against the convex polygon.
        let d = sub(b, a);
        let (mut t0, mut t1) = (0.0f64, 1.0f64);
        let n = self.0.len();
        for i in 0..n {
            let p = self.0[i];
            let e = sub(self.0[(i + 1) % n], p);
            let normal = [e[1], -e[0]]; // outward for CCW
            let num = dot(normal, sub(p, a));
            let den = dot(normal, d);
            if den.abs() < 1e-12 {
                if num < 0.0 {
                    return false; // parallel and outside
                }
                continue;
            }
            let t = num / den;
            if den < 0.0 {
                t0 = t0.max(t);
            } else {
                t1 = t1.min(t);
            }
            if t0 > t1 {
                return false;
            }
        }
        (t1 - t0) * len(d) > 1e-4
    }
}

/// Strictly inside triangle (a, b, c), either winding.
pub fn in_triangle(p: V2, a: V2, b: V2, c: V2) -> bool {
    let area = cross(sub(b, a), sub(c, a));
    if area.abs() < 1e-10 {
        return false;
    }
    let s = area.signum();
    let eps = 1e-9;
    cross(sub(b, a), sub(p, a)) * s > eps && cross(sub(c, b), sub(p, b)) * s > eps && cross(sub(a, c), sub(p, c)) * s > eps
}
