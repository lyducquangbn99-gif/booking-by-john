import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CbmCalculator from '@/components/CbmCalculator';
import { toolboxCopy, type ToolboxLocale } from '@/lib/toolbox-copy';
import { routing } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = toolboxCopy[locale as ToolboxLocale];
  if (!c) notFound();
  const url = `https://www.bookingbyjohnly.com/${locale}/toolbox/cbm`;
  return { title: `${c.title} | BYJ`, description: c.description, alternates: { canonical: url, languages: { ...Object.fromEntries(routing.locales.map(l => [l, `https://www.bookingbyjohnly.com/${l}/toolbox/cbm`])), 'x-default': 'https://www.bookingbyjohnly.com/en/toolbox/cbm' } }, openGraph: { title: `${c.title} | BYJ`, description: c.description, url, type: 'website' }, twitter: { card: 'summary', title: `${c.title} | BYJ`, description: c.description } };
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!Object.hasOwn(toolboxCopy, locale)) notFound();
  const c = toolboxCopy[locale as ToolboxLocale];
  return <><Nav /><main className="mx-auto max-w-6xl px-4 pb-20 pt-32"><a href={`/${locale}/toolbox`} className="font-bold text-ocean-blue">BYJ — {c.nav}</a><h1 className="mb-3 mt-2 text-3xl font-bold sm:text-5xl">{c.title}</h1><p className="mb-8 text-text-secondary">Every Mile. By Your Side.</p><CbmCalculator locale={locale as ToolboxLocale} /></main><Footer /></>;
}
