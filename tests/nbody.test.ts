import test from "node:test";
import assert from "node:assert/strict";
import { make, step, energy, figureEight, galaxies, collapse } from "../src/lib/nbody.ts";

const run = (s, t, n) => { for (let i = 0; i < n; i++) step(s, t / n); return s; };
let seed = 1;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

test("limit: a light body on a circular orbit returns after one period", () => {
  const s = run(make([1], [0, 0, 1, 0], [0, 0, 0, 1], 0), 2 * Math.PI, 4000);
  assert.ok(Math.hypot(s.x[2] - 1, s.x[3]) < 1e-5);
});

test("limit: the figure eight closes after T = 6.3259", () => {
  const a = figureEight().x, b = run(figureEight(), 6.32591398, 8000).x;
  assert.ok(Math.hypot(...a.map((q, i) => q - b[i])) < 1e-3);
});

test("convergence: half the time step gives a quarter of the error", () => {
  const err = (n) => { const s = run(make([1], [0, 0, 1, 0], [0, 0, 0, 1], 0), 2 * Math.PI, n); return Math.hypot(s.x[2] - 1, s.x[3]); };
  const ratio = err(200) / err(400);
  assert.ok(ratio > 3.8 && ratio < 4.2, `ratio ${ratio}`);
});

test("energy is conserved with the step used on the page", () => {
  for (const [name, s] of [["galaxies", galaxies(5, random)], ["eight", figureEight()], ["collapse", collapse(260, random)]] as const) {
    const E = energy(s); run(s, 20, 5000);
    const drift = Math.abs(energy(s) / E - 1);
    console.log(name, drift.toExponential(1));
    assert.ok(drift < 0.01, `${name}: ${drift}`);
  }
});
