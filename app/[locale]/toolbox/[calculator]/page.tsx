import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FreightCalculator from '@/components/FreightCalculator';
import { freightCopy } from '@/lib/freight-copy';
import { routing } from '@/i18n/routing';
type Props = { params: Promise<{ locale: string; calculator: string }> };
function getKind(calculator: string) { if (calculator === 'container') return 'container'; if (calculator === 'chargeable-weight') return 'air'; notFound(); }
export function generateStaticParams() { return ['container','chargeable-weight'].map(calculator => ({ calculator })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, calculator } = await params; const kind = getKind(calculator); const c = freightCopy[locale]; if (!c) notFound();
  const title = `${c[kind]} | BYJ`; const description = kind === 'container' ? c.intro : c.formula;
  const url = `https://www.bookingbyjohnly.com/${locale}/toolbox/${calculator}`;
  return { title, description, alternates: { canonical: url, languages: { ...Object.fromEntries(routing.locales.map(l => [l, `https://www.bookingbyjohnly.com/${l}/toolbox/${calculator}`])), 'x-default': `https://www.bookingbyjohnly.com/en/toolbox/${calculator}` } }, openGraph: { title, description, url, type: 'website' }, twitter: { card: 'summary', title, description } };
}
export default async function Page({ params }: Props) {
  const { locale, calculator } = await params; const kind = getKind(calculator); const c = freightCopy[locale]; if (!c) notFound();
  return <><Nav /><main className="mx-auto max-w-6xl px-4 pb-20 pt-32"><a href={`/${locale}/toolbox`} className="font-bold text-ocean-blue">BYJ — {c.hub}</a><h1 className="mb-3 mt-2 text-3xl font-bold sm:text-5xl">{c[kind]}</h1><p className="mb-8 text-text-secondary">Every Mile. By Your Side.</p><FreightCalculator locale={locale} kind={kind} /></main><Footer /></>;
}
