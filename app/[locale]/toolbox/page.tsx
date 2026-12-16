import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { freightCopy } from '@/lib/freight-copy';
import { routing } from '@/i18n/routing';
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params; const c = freightCopy[locale]; if (!c) notFound();
  const title = `BYJ — ${c.hub}`; const url = `https://www.bookingbyjohnly.com/${locale}/toolbox`;
  return { title, description: c.hubDescription, alternates: { canonical: url, languages: { ...Object.fromEntries(routing.locales.map(l => [l, `https://www.bookingbyjohnly.com/${l}/toolbox`])), 'x-default': 'https://www.bookingbyjohnly.com/en/toolbox' } }, openGraph: { title, description: c.hubDescription, url }, twitter: { title, description: c.hubDescription, card: 'summary' } };
}
export default async function Page({ params }: Props) {
  const { locale } = await params; const c = freightCopy[locale]; if (!c) notFound();
  return <><Nav /><main className="mx-auto max-w-6xl px-4 pb-20 pt-32"><h1 className="text-3xl font-bold sm:text-5xl">BYJ — {c.hub}</h1><p className="my-4 text-lg">Every Mile. By Your Side.</p><p className="mb-10 text-text-secondary">{c.hubDescription}</p><div className="grid gap-6 md:grid-cols-3">{[['cbm',c.cbm],['container',c.container],['chargeable-weight',c.air]].map(([path,title], i) => <a className="rounded-2xl border border-border-subtle bg-bg-card p-6 transition hover:border-ocean-blue focus-visible:outline-2 focus-visible:outline-ocean-blue" href={`/${locale}/toolbox/${path}`} key={path}><span className="font-bold text-ocean-blue">0{i+1}</span><h2 className="my-4 text-2xl font-bold">{title}</h2><span className="text-ocean-blue">{c.use} →</span></a>)}</div><a href={`/${locale}/toolbox/game`} className="block mt-8 rounded-2xl border border-border-subtle p-6"><h2 className="text-2xl font-bold">{c.game}</h2><p className="text-ocean-blue">3 × 3 →</p></a></main><Footer /></>;
}
