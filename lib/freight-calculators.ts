export type ContainerSpec = { length: number; width: number; height: number; doorWidth: number; doorHeight: number; payload: number; reefer: boolean };
// Metres and kg. Fleet examples, not guaranteed equipment specifications.
// https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/NOR_OnePager_Aug2022.pdf
// Reefer heights are the maximum stowage heights, not ceiling heights.
export const containers: Record<string, ContainerSpec> = {
  '20 DC': { length: 5.9, width: 2.35, height: 2.395, doorWidth: 2.34, doorHeight: 2.292, payload: 28180, reefer: false },
  '40 DC': { length: 12.032, width: 2.35, height: 2.395, doorWidth: 2.34, doorHeight: 2.292, payload: 26700, reefer: false },
  '40 HQ': { length: 12.032, width: 2.35, height: 2.7, doorWidth: 2.34, doorHeight: 2.597, payload: 28200, reefer: false },
  '20 RF': { length: 5.45, width: 2.28, height: 2.159, doorWidth: 2.29, doorHeight: 2.264, payload: 29140, reefer: true },
  '40 RF HQ': { length: 11.599, width: 2.29, height: 2.425, doorWidth: 2.29, doorHeight: 2.557, payload: 29580, reefer: true },
};
const positive = (n: number) => Number.isFinite(n) && n > 0;
export function loadingEstimate(spec: ContainerSpec, box: { length: number; width: number; height: number; weight: number; quantity: number; rotate: boolean; layers: number; clearance: number }) {
  if (![spec.length, spec.width, spec.height, spec.doorWidth, spec.doorHeight, spec.payload, box.length, box.width, box.height, box.weight].every(positive) || !Number.isSafeInteger(box.quantity) || box.quantity < 1 || box.quantity > 1000000 || !Number.isSafeInteger(box.layers) || box.layers < 1 || box.layers > 1000 || !Number.isFinite(box.clearance) || box.clearance < 0 || box.clearance >= Math.min(spec.length, spec.width, spec.height)) throw new RangeError('Invalid loading input');
  const { length: l, width: w, height: h } = box;
  // Keep upright. Rotation is horizontal only; never assume a package can be tipped.
  const orientations = box.rotate ? [[l, w, h], [w, l, h]] : [[l, w, h]];
  let best = { geometry: 0, columns: 0, rows: 0, layers: 0, orientation: [l, w, h] };
  for (const [length, width, height] of orientations) {
    if (width > spec.doorWidth || height > spec.doorHeight) continue;
    const columns = Math.floor((spec.length - box.clearance) / length);
    const rows = Math.floor((spec.width - box.clearance) / width);
    const layers = Math.min(box.layers, Math.floor((spec.height - box.clearance) / height));
    const geometry = columns * rows * layers;
    if (geometry > best.geometry) best = { geometry, columns, rows, layers, orientation: [length, width, height] };
  }
  const weightLimit = Math.floor(spec.payload / box.weight);
  const capacity = Math.min(best.geometry, weightLimit);
  const loaded = Math.min(box.quantity, capacity);
  return { ...best, capacity, loaded, remaining: box.quantity - loaded, containersNeeded: capacity > 0 ? Math.ceil(box.quantity / capacity) : null, weight: loaded * box.weight, weightLimit };
}

export function chargeableWeight(input: { length: number; width: number; height: number; quantity: number; weight: number; mode: 'air' | 'express'; divisor: number; rounding: number }) {
  if (![input.length, input.width, input.height, input.weight].every(positive) || !Number.isSafeInteger(input.quantity) || input.quantity < 1 || input.quantity > 1000000 || !['air', 'express'].includes(input.mode) || !positive(input.divisor) || input.divisor < 1 || ![0, 0.5, 1].includes(input.rounding)) throw new RangeError('Invalid chargeable weight input');
  const divisor = input.mode === 'air' ? 6000 : input.divisor;
  const volumetricPerPiece = input.length * input.width * input.height / divisor;
  const actual = input.weight * input.quantity;
  const volumetric = volumetricPerPiece * input.quantity;
  const rawPerPiece = Math.max(input.weight, volumetricPerPiece);
  const roundUp = (n: number) => input.rounding === 0 ? n : Math.ceil(n / input.rounding) * input.rounding;
  // Air: shipment-level rounding; express: per-piece rounding, identical packages.
  const chargeable = input.mode === 'air' ? roundUp(Math.max(actual, volumetric)) : roundUp(rawPerPiece) * input.quantity;
  if (![actual, volumetric, chargeable].every(n => Number.isFinite(n) && n <= 1e12)) throw new RangeError('Calculation exceeds limit');
  return { divisor, actual, volumetric, chargeable };
}
