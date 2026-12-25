// The page background: a 2D toy of structure formation.
//
// Zel'dovich approximation: every particle keeps the direction it starts with,
//   x(q, D) = q + D psi(q),   and to first order   delta = -D div(psi).
// q is the position on a uniform grid and D the growth factor (time). Particles
// leave regions where delta < 0 and pile up into walls, filaments and knots.
//
// psi is a sum of plane waves with random directions and phases:
//   psi = sum_k A k/k^2 sin(k.q + phase)   =>   div(psi) = sum_k A cos(k.q + phase)
// A = sqrt(2 / modes) makes the rms of div(psi) equal to 1, so the linear
// density contrast has rms D. Wavelengths are chosen for looks, not from a
// measured power spectrum. Lengths are in pixels.

export interface Wave { kx: number; ky: number; phase: number }

export function waves(modes = 70, shortest = 110, longest = 620, random = Math.random): Wave[] {
  return Array.from({ length: modes }, () => {
    const k = 2 * Math.PI / (shortest * (longest / shortest) ** random());   // even in log k
    const angle = 2 * Math.PI * random();
    return { kx: k * Math.cos(angle), ky: k * Math.sin(angle), phase: 2 * Math.PI * random() };
  });
}

export function psi(w: Wave[], x: number, y: number): [number, number] {
  const A = Math.sqrt(2 / w.length);
  let px = 0, py = 0;
  for (const { kx, ky, phase } of w) {
    const s = A * Math.sin(kx * x + ky * y + phase) / (kx * kx + ky * ky);
    px += kx * s; py += ky * s;
  }
  return [px, py];
}

/** Linear density contrast at D = 1: delta = -div(psi). Positive means collapsing. */
export function delta(w: Wave[], x: number, y: number): number {
  const A = Math.sqrt(2 / w.length);
  return w.reduce((sum, { kx, ky, phase }) => sum - A * Math.cos(kx * x + ky * y + phase), 0);
}

/** Point-mass gravitational lens: where a source at angle beta from the lens is seen.
 *  Solves beta = theta - thetaE^2 / theta for the outer image. (The faint inner image
 *  is left out.) A source right behind the lens becomes a ring of radius thetaE. */
export function lens(beta: number, thetaE: number): number {
  return (beta + Math.sqrt(beta * beta + 4 * thetaE * thetaE)) / 2;
}
