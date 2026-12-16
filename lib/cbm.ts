export type CargoRow = { length: number; width: number; height: number; quantity: number; unit: 'cm' | 'm' | 'in' };
const factors = { cm: 0.01, m: 1, in: 0.0254 };

/** Exterior packed dimensions. No rounding until presentation. */
export function calculateCbm(rows: CargoRow[]) {
  if (!rows.length || rows.length > 100) throw new RangeError('Invalid row count');
  const volumes = rows.map(row => {
    if (!(row.unit in factors) || ![row.length, row.width, row.height].every(n => Number.isFinite(n) && n > 0) || !Number.isSafeInteger(row.quantity) || row.quantity < 1 || row.quantity > 1000000) throw new RangeError('Invalid cargo');
    const f = factors[row.unit];
    const volume = (row.length * f) * (row.width * f) * (row.height * f) * row.quantity;
    if (!Number.isFinite(volume) || volume > 1e9) throw new RangeError('Cargo exceeds calculation limit');
    return volume;
  });
  const total = volumes.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(total) || total > 1e9) throw new RangeError('Total exceeds calculation limit');
  return { volumes, total, quantity: rows.reduce((sum, row) => sum + row.quantity, 0) };
}
