import test from "node:test";
import assert from "node:assert/strict";
import { waves, psi, delta, lens } from "../src/lib/zeldovich.ts";

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

test("limit: one wave gives div(psi) = A cos(k.q + phase)", () => {
  const w = [{ kx: 0.02, ky: 0.01, phase: 0.4 }], h = 1e-3, x = 31, y = 12;
  const div = (psi(w, x + h, y)[0] - psi(w, x - h, y)[0] + psi(w, x, y + h)[1] - psi(w, x, y - h)[1]) / (2 * h);
  assert.ok(Math.abs(div - Math.SQRT2 * Math.cos(0.02 * x + 0.01 * y + 0.4)) < 1e-6);
});

test("the linear density contrast has rms 1 at D = 1", () => {
  const h = 0.01; let sum = 0, n = 0;
  for (let r = 0; r < 20; r++) {
    const w = waves(70, 110, 620, random);
    for (let i = 0; i < 400; i++, n++) {
      const x = 4000 * random(), y = 4000 * random();
      sum += ((psi(w, x + h, y)[0] - psi(w, x - h, y)[0] + psi(w, x, y + h)[1] - psi(w, x, y - h)[1]) / (2 * h)) ** 2;
    }
  }
  assert.ok(Math.abs(Math.sqrt(sum / n) - 1) < 0.05);
});

test("delta equals -div(psi)", () => {
  const w = waves(70, 110, 620, random), h = 1e-3, x = 210, y = -45;
  const div = (psi(w, x + h, y)[0] - psi(w, x - h, y)[0] + psi(w, x, y + h)[1] - psi(w, x, y - h)[1]) / (2 * h);
  assert.ok(Math.abs(delta(w, x, y) + div) < 1e-6);
});

test("lens: ring at beta = 0, solves the lens equation, vanishes far away", () => {
  assert.equal(lens(0, 80), 80);
  for (const beta of [5, 60, 300]) assert.ok(Math.abs(lens(beta, 80) - 80 ** 2 / lens(beta, 80) - beta) < 1e-9);
  assert.ok(Math.abs(lens(1e5, 80) - 1e5) < 0.1);
});
