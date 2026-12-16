"use client";
import { useState } from 'react';
import { chargeableWeight, containers, loadingEstimate } from '@/lib/freight-calculators';
import { freightCopy } from '@/lib/freight-copy';
export default function FreightCalculator({ locale, kind }: { locale: string; kind: 'container' | 'air' }) {
  const c = freightCopy[locale];
  const [values, setValues] = useState({ length: '100', width: '100', height: '100', weight: '100', quantity: '20', layers: '1', clearance: '0', divisor: '5000', rounding: '0' });
  const [type, setType] = useState('20 DC');
  const [rotate, setRotate] = useState(false);
  const [mode, setMode] = useState<'air' | 'express'>('air');
  const n = Object.fromEntries(Object.entries(values).map(([k,v]) => [k, Number(v)])) as Record<keyof typeof values, number>;
  const spec = containers[type];
  let error = false;
  let results: [string, number | null][] = [];
  try {
    if (Object.entries(values).some(([k,v]) => !v.trim() && (k !== 'divisor' || mode === 'express'))) throw new Error('Empty');
    if (kind === 'container') {
      const r = loadingEstimate(spec, { ...n, length: n.length / 100, width: n.width / 100, height: n.height / 100, clearance: n.clearance / 100, rotate });
      results = [[c.capacity, r.capacity], [c.loaded, r.loaded], [c.remaining, r.remaining], [c.needed, r.containersNeeded]];
    } else {
      const r = chargeableWeight({ ...n, mode, divisor: mode === 'air' ? 6000 : n.divisor });
      results = [[c.actual, r.actual], [c.volumetric, r.volumetric], [c.chargeable, r.chargeable]];
    }
  } catch { error = true; }
  const inputClass = 'min-h-12 w-full rounded-lg border border-border-subtle bg-bg-primary px-3';
  const fields = kind === 'container' ? ['length','width','height','weight','quantity','layers','clearance'] as const : ['length','width','height','weight','quantity'] as const;
  return <div className="space-y-6"><p>{kind === 'container' ? c.intro : c.formula}</p>
    <div className="grid gap-5 rounded-2xl border border-border-subtle bg-bg-card p-5 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(key => <label key={key} className="grid gap-2 text-sm font-semibold">{c[key]}<input className={inputClass} type="number" step={['quantity','layers'].includes(key) ? 1 : 'any'} min={key === 'clearance' ? 0 : undefined} value={values[key]} onChange={e => setValues(old => ({ ...old, [key]: e.target.value }))} /></label>)}
      {kind === 'container' ? <><label className="grid gap-2 text-sm font-semibold">{c.type}<select className={inputClass} value={type} onChange={e => setType(e.target.value)}>{Object.keys(containers).map(t => <option key={t}>{t}</option>)}</select></label><label className="flex min-h-12 items-center gap-3"><input type="checkbox" checked={rotate} onChange={e => setRotate(e.target.checked)} />{c.rotate}</label></> : <><label className="grid gap-2 text-sm font-semibold">{c.mode}<select className={inputClass} value={mode} onChange={e => setMode(e.target.value as 'air' | 'express')}><option value="air">Air — 6000 cm³/kg</option><option value="express">Express</option></select></label>{mode === 'express' && <label className="grid gap-2 text-sm font-semibold">{c.divisor}<input className={inputClass} type="number" min="1" value={values.divisor} onChange={e => setValues(old => ({ ...old, divisor: e.target.value }))} /></label>}<label className="grid gap-2 text-sm font-semibold">{c.rounding}<select className={inputClass} value={values.rounding} onChange={e => setValues(old => ({ ...old, rounding: e.target.value }))}><option value="0">{c.none}</option><option value="0.5">0.5 kg</option><option value="1">1 kg</option></select></label></>}
    </div>
    <div aria-live="polite" aria-atomic="true">{error ? <p role="alert" className="text-accent-orange">{c.invalid}</p> : <dl className="grid gap-4 sm:grid-cols-2">{results.map(([label,value]) => <div className="rounded-xl border border-border-subtle bg-bg-card p-5" key={label}><dt>{label}</dt><dd className="mt-2 text-2xl font-bold text-ocean-blue">{value === null ? c.impossible : new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(value)}{kind === 'air' && value !== null ? ' kg' : ''}</dd></div>)}</dl>}</div>
    {kind === 'container' ? <><p className="text-sm">{c.specs}: {spec.length} × {spec.width} × {spec.height} m / {spec.doorWidth} × {spec.doorHeight} m / {spec.payload} kg</p><p className="text-sm text-text-secondary">{c.note}</p>{spec.reefer && <p className="rounded-lg border border-accent-orange p-4 text-sm">{c.reefer}</p>}<a className="text-sm text-ocean-blue underline" href="https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/NOR_OnePager_Aug2022.pdf" target="_blank" rel="noopener noreferrer">{c.source}</a></> : <><p className="font-semibold">{c.calculation}: cm³ ÷ {mode === 'air' ? '6000' : values.divisor} = kg</p><p className="text-sm text-text-secondary">{c.airNote}</p></>}
  </div>;
}
