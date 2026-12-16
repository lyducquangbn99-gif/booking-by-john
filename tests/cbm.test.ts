import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCbm, type CargoRow } from '../lib/cbm.ts';
const row: CargoRow = { length: 100, width: 100, height: 100, quantity: 1, unit: 'cm' };
test('centimetres and quantities', () => assert.equal(calculateCbm([{ ...row, quantity: 3 }]).total, 3));
test('mixed units and multiple rows', () => assert.equal(calculateCbm([row, { ...row, length: 1, width: 2, height: 3, unit: 'm' }]).total, 7));
test('inch conversion retains precision', () => assert.ok(Math.abs(calculateCbm([{ ...row, length: 1, width: 1, height: 1, unit: 'in' }]).total - 0.000016387064) < 1e-15));
test('rejects invalid inputs', () => {
  for (const n of [0, -1, NaN, Infinity]) assert.throws(() => calculateCbm([{ ...row, length: n }]));
  for (const n of [0, -1, 1.5, 1000001, Infinity]) assert.throws(() => calculateCbm([{ ...row, quantity: n }]));
  assert.throws(() => calculateCbm([]));
  assert.throws(() => calculateCbm(Array(101).fill(row)));
  assert.throws(() => calculateCbm([{ ...row, length: 1e100 }]));
  assert.throws(() => calculateCbm([{ ...row, unit: 'ft' as CargoRow['unit'] }]));
});
