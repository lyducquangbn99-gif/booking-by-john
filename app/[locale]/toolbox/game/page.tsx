import { freightCopy } from '@/lib/freight-copy';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ClassicGame from '@/components/ClassicGame';
import { gameCopy } from '@/lib/game-copy';
import { routing } from '@/i18n/routing';
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params; const c = gameCopy[locale]; if (!c) notFound();
  const title = `${c.title} | BYJ`; const url = `https://www.bookingbyjohnly.com/${locale}/toolbox/game`;
  return { title, description: c.rules, alternates: { canonical: url, languages: { ...Object.fromEntries(routing.locales.map(l => [l, `https://www.bookingbyjohnly.com/${l}/toolbox/game`])), 'x-default': 'https://www.bookingbyjohnly.com/en/toolbox/game' } }, openGraph: { title, description: c.rules, url }, twitter: { title, description: c.rules, card: 'summary' } };
}
export default async function Page({ params }: Props) { const { locale } = await params; const c = gameCopy[locale]; if (!c) notFound(); return <><Nav /><main className="mx-auto max-w-6xl px-4 pb-20 pt-32"><a className="font-bold text-ocean-blue" href={`/${locale}/toolbox`}>BYJ — {freightCopy[locale].hub}</a><h1 className="mb-3 mt-2 text-3xl font-bold sm:text-5xl">{c.title}</h1><p className="mb-8 text-text-secondary">Every Mile. By Your Side.</p><ClassicGame locale={locale} /></main><Footer /></>; }
