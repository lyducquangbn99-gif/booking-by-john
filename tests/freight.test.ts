import test from 'node:test';
import assert from 'node:assert/strict';
import { containers, loadingEstimate, chargeableWeight } from '../lib/freight-calculators.ts';
const box = { length: 1, width: 1, height: 1, weight: 100, quantity: 100, rotate: true, layers: 10, clearance: 0 };
test('loading uses geometry rather than CBM division', () => { const r = loadingEstimate(containers['20 DC'], box); assert.equal(r.capacity, 20); assert.equal(r.containersNeeded, 5); });
test('door, payload, upright and stacking constraints', () => {
  assert.equal(loadingEstimate(containers['20 DC'], { ...box, height: 2.3 }).capacity, 0);
  assert.equal(loadingEstimate(containers['20 DC'], { ...box, weight: 15000 }).capacity, 1);
  assert.equal(loadingEstimate(containers['20 DC'], { ...box, layers: 1 }).capacity, 10);
  assert.equal(loadingEstimate(containers['20 DC'], { ...box, height: 3 }).containersNeeded, null);
});
test('reefer stowage height and clearance reduce usable space', () => {
  assert.equal(loadingEstimate(containers['20 RF'], { ...box, height: 2.2 }).capacity, 0);
  assert.ok(loadingEstimate(containers['20 DC'], { ...box, clearance: 0.4 }).capacity < 20);
});
test('loading validates input', () => { for (const weight of [0, -1, NaN, Infinity]) assert.throws(() => loadingEstimate(containers['20 DC'], { ...box, weight })); assert.throws(() => loadingEstimate(containers['20 DC'], { ...box, quantity: 1.2 })); });
const air = { length: 100, width: 100, height: 100, quantity: 2, weight: 10, mode: 'air' as const, divisor: 5000, rounding: 0 };
test('air always uses 6000 cm³/kg', () => { const r = chargeableWeight(air); assert.equal(r.divisor, 6000); assert.equal(r.volumetric, 1000000 / 6000 * 2); assert.equal(r.chargeable, r.volumetric); });
test('actual weight dominates; express divisor and per-piece rounding', () => {
  assert.equal(chargeableWeight({ ...air, weight: 200 }).chargeable, 400);
  assert.equal(chargeableWeight({ ...air, mode: 'express', divisor: 5000 }).chargeable, 400);
  assert.equal(chargeableWeight({ ...air, length: 1, width: 1, height: 1, weight: 1.1, mode: 'express', rounding: 0.5 }).chargeable, 3);
  assert.equal(chargeableWeight({ ...air, length: 1, width: 1, height: 1, weight: 1.1, rounding: 0.5 }).chargeable, 2.5);
});
test('rejects invalid chargeable input', () => { assert.throws(() => chargeableWeight({ ...air, divisor: 0 })); assert.throws(() => chargeableWeight({ ...air, weight: NaN })); assert.throws(() => chargeableWeight({ ...air, quantity: 0 })); });
