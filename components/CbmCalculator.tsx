"use client";
import { useState } from 'react';
import { calculateCbm, type CargoRow } from '@/lib/cbm';
import { toolboxCopy, type ToolboxLocale } from '@/lib/toolbox-copy';

type Draft = { id: number; length: string; width: string; height: string; quantity: string; unit: CargoRow['unit'] };
const blank = (id: number): Draft => ({ id, length: '', width: '', height: '', quantity: '1', unit: 'cm' });
export default function CbmCalculator({ locale }: { locale: ToolboxLocale }) {
  const c = toolboxCopy[locale];
  const [rows, setRows] = useState<Draft[]>([blank(0)]);
  const [nextId, setNextId] = useState(1);
  const update = (id: number, field: string, value: string) => setRows(old => old.map(row => row.id === id ? { ...row, [field]: value } : row));
  let result: ReturnType<typeof calculateCbm> | undefined;
  let error = '';
  const incomplete = rows.some(row => [row.length, row.width, row.height, row.quantity].some(value => !value.trim()));
  if (!incomplete) {
    try { result = calculateCbm(rows.map(row => ({ ...row, length: Number(row.length), width: Number(row.width), height: Number(row.height), quantity: Number(row.quantity) }))); }
    catch { error = c.invalid; }
  }
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(n);
  return <div className="space-y-6">
    <p className="text-text-secondary">{c.description}</p>
    {rows.map((row, index) => <fieldset key={row.id} className="rounded-2xl border border-border-subtle bg-bg-card p-5">
      <legend className="px-2 font-bold">{c.row} {index + 1}</legend>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {(['length', 'width', 'height', 'quantity'] as const).map(field => <label key={field} className="grid gap-2 text-sm font-semibold">{c[field]}{field !== 'quantity' && ` (${row.unit})`}
          <input className="min-h-12 w-full rounded-lg border border-border-subtle bg-bg-primary px-3 focus-visible:outline-2 focus-visible:outline-ocean-blue" type="number" inputMode={field === 'quantity' ? 'numeric' : 'decimal'} min={field === 'quantity' ? 1 : 0} step={field === 'quantity' ? 1 : 'any'} max={field === 'quantity' ? 1000000 : undefined} value={row[field]} onChange={e => update(row.id, field, e.target.value)} />
        </label>)}
        <label className="grid gap-2 text-sm font-semibold">{c.unit}<select className="min-h-12 rounded-lg border border-border-subtle bg-bg-primary px-3" value={row.unit} onChange={e => update(row.id, 'unit', e.target.value)}><option value="cm">cm</option><option value="m">m</option><option value="in">in</option></select></label>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4"><span>{result ? `${format(result.volumes[index])} m³` : '—'}</span><button type="button" disabled={rows.length === 1} onClick={() => setRows(old => old.filter(item => item.id !== row.id))} className="min-h-11 rounded-lg px-4 text-accent-orange disabled:opacity-40" aria-label={`${c.remove} ${c.row} ${index + 1}`}>{c.remove}</button></div>
    </fieldset>)}
    <button type="button" disabled={rows.length >= 100} onClick={() => { setRows(old => [...old, blank(nextId)]); setNextId(nextId + 1); }} className="min-h-12 rounded-lg bg-ocean-blue px-5 font-bold text-white disabled:opacity-40">+ {c.add}</button>
    <div aria-live="polite" aria-atomic="true" className="rounded-2xl border border-border-subtle bg-bg-card p-6"><h2 className="font-bold">{c.total}</h2><p className="my-2 text-3xl font-bold text-ocean-blue">{result ? `${format(result.total)} m³` : '—'}</p>{error ? <p role="alert" className="text-accent-orange">{error}</p> : incomplete ? <p>{c.empty}</p> : null}<p className="text-sm text-text-secondary">{c.precision}</p></div>
    <p className="font-semibold">{c.formula}</p><p className="text-sm text-text-secondary">{c.note}</p>
  </div>;
}
