// Gravity for the figure on the front page. Units: G = 1.
//
// "Heavy" bodies attract everything. "Light" ones feel the heavy ones but pull
// on nothing, which keeps thousands of stars cheap: cost is N_heavy * N_all.
//   a_i = sum_j m_j (x_j - x_i) / (|x_j - x_i|^2 + eps^2)^(3/2)
// Time stepping is leapfrog (kick-drift-kick): second order and symplectic, so
// the energy error stays bounded instead of growing steadily.

export interface System {
  m: number[];      // masses of the heavy bodies, which come first in x and v
  x: Float64Array;  // x0, y0, x1, y1, ...
  v: Float64Array;
  a: Float64Array;
  eps: number;      // softening length
}

export function accelerate(s: System) {
  const { m, x, a } = s, e2 = s.eps * s.eps;
  a.fill(0);
  for (let i = 0; i < x.length; i += 2) {
    let ax = 0, ay = 0;
    for (let j = 0; j < m.length; j++) {
      if (2 * j === i) continue;
      const dx = x[2 * j] - x[i], dy = x[2 * j + 1] - x[i + 1];
      const r2 = dx * dx + dy * dy + e2, f = m[j] / (r2 * Math.sqrt(r2));
      ax += f * dx; ay += f * dy;
    }
    a[i] = ax; a[i + 1] = ay;
  }
}

export function step(s: System, dt: number) {
  const { x, v, a } = s;
  for (let i = 0; i < x.length; i++) { v[i] += 0.5 * dt * a[i]; x[i] += dt * v[i]; }
  accelerate(s);
  for (let i = 0; i < x.length; i++) v[i] += 0.5 * dt * a[i];
}

/** Total energy of the heavy bodies (the light ones have no mass). */
export function energy({ m, x, v, eps }: System) {
  let E = 0;
  for (let i = 0; i < m.length; i++) {
    E += 0.5 * m[i] * (v[2 * i] ** 2 + v[2 * i + 1] ** 2);
    for (let j = 0; j < i; j++)
      E -= m[i] * m[j] / Math.sqrt((x[2 * i] - x[2 * j]) ** 2 + (x[2 * i + 1] - x[2 * j + 1]) ** 2 + eps * eps);
  }
  return E;
}

export function make(m: number[], x: number[], v: number[], eps: number): System {
  const s = { m, x: Float64Array.from(x), v: Float64Array.from(v), a: new Float64Array(x.length), eps };
  accelerate(s);
  return s;
}

/** Two disks of light stars around two masses on a bound orbit, using the method of
 *  Toomre & Toomre (1972). With pericentre q, apocentre Q and a = (q + Q) / 2:
 *    v^2 = M (2/r - 1/a),   v_t = sqrt(2 M q Q / (q + Q)) / r.
 *  One orbit takes 2 pi sqrt(a^3 / M), about 19 time units. */
export function galaxies(stars = 1800, random = Math.random): System {
  const eps = 0.08, M = 2, q = 0.9, Q = 4.4, r = 3.4;  // total mass, pericentre, apocentre, start
  const vt = Math.sqrt(2 * M * q * Q / (q + Q)) / r;
  const vr = -Math.sqrt(M * (2 / r - 2 / (q + Q)) - vt * vt);
  const c = Math.cos(-2.33), d = Math.sin(-2.33);      // turns the long axis of the orbit sideways
  const rel = [r * c, r * d], vel = [vr * c - vt * d, vr * d + vt * c];
  const x: number[] = [], v: number[] = [];
  for (const k of [0.5, -0.5]) { x.push(k * rel[0], k * rel[1]); v.push(k * vel[0], k * vel[1]); }
  for (let g = 0; g < 2; g++) for (let i = 0; i < stars; i++) {
    const R = 0.12 + 0.78 * Math.sqrt(random()), t = 2 * Math.PI * random();
    const vc = R / (R * R + eps * eps) ** 0.75;        // circular speed around mass 1
    x.push(x[2 * g] + R * Math.cos(t), x[2 * g + 1] + R * Math.sin(t));
    v.push(v[2 * g] - vc * Math.sin(t), v[2 * g + 1] + vc * Math.cos(t));
  }
  return make([1, 1], x, v, eps);
}

/** Three equal masses chasing each other on one closed curve (Chenciner & Montgomery 2000). */
export function figureEight(): System {
  const a = 0.97000436, b = 0.24308753, p = 0.93240737, q = 0.86473146;
  return make([1, 1, 1], [a, -b, -a, b, 0, 0], [p / 2, q / 2, p / 2, q / 2, -p, -q], 0);
}

/** A cold ball of equal masses: it falls in, bounces and settles. */
export function collapse(n = 260, random = Math.random): System {
  const x: number[] = [], v: number[] = [];
  for (let i = 0; i < n; i++) {
    const R = 2 * Math.sqrt(random()), t = 2 * Math.PI * random();
    x.push(R * Math.cos(t), R * Math.sin(t));
    v.push(-0.12 * R * Math.sin(t), 0.12 * R * Math.cos(t));
  }
  return make(Array(n).fill(4 / n), x, v, 0.12);
}
