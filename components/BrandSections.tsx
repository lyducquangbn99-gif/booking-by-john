import PartnerLink from './PartnerLink';
import { getLocale } from 'next-intl/server';
import { getBrandCopy, BRAND_SLOGAN } from '@/lib/brand-copy';
import { Link } from '@/i18n/navigation';
import TrackedContactLink from '@/components/TrackedContactLink';

const wrap = 'mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20';
const button = 'inline-flex min-h-12 items-center justify-center rounded-lg bg-accent-orange px-6 py-3 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean-blue';

export async function CustomerPaths() {
 const c = getBrandCopy(await getLocale());
 return <section id="your-shipment" className={wrap + ' scroll-mt-24'} aria-labelledby="customer-paths-title">
  <h2 id="customer-paths-title" className="max-w-3xl text-3xl font-bold sm:text-4xl">{c.choose}</h2>
  <div className="mt-8 grid gap-5 md:grid-cols-3">{c.audiences.map((a,i)=>{const Entry = i === 2 ? PartnerLink : 'a'; return <Entry key={a.title} href="#request" data-quote-cta={['first-export','regular-export','overseas-agent'][i]} className="group flex flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition hover:border-ocean-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean-blue">
   <span className="text-sm font-bold text-ocean-blue" aria-hidden="true">0{i+1}</span><h3 className="mt-4 text-xl font-bold">{a.title}</h3><p className="mt-3 flex-1 leading-7 text-text-secondary">{a.body}</p><span className="mt-6 font-bold text-ocean-blue">{i === 2 ? c.talk : c.quote} <span aria-hidden="true">→</span></span>
  </Entry>})}</div>
 </section>;
}
export async function WhyBYJ() {
 const c=getBrandCopy(await getLocale());
 return <section className="bg-bg-secondary"><div className={wrap}><p className="font-semibold text-ocean-blue">BYJ Logistics · John Ly</p><h2 className="mt-3 max-w-3xl text-3xl font-bold sm:text-4xl">{c.why}</h2><p className="mt-5 max-w-3xl text-lg text-text-secondary">{c.value}</p><div className="mt-9 grid gap-8 md:grid-cols-3">{c.reasons.map(r=><article key={r.title} className="border-t-2 border-ocean-blue pt-5"><h3 className="text-xl font-bold">{r.title}</h3><p className="mt-3 leading-7 text-text-secondary">{r.body}</p></article>)}</div></div></section>;
}
export async function BrandStory({full=false}:{full?:boolean}) {
 const c=getBrandCopy(await getLocale());
 return <section id="brand-story" className={wrap + ' scroll-mt-24'}><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="font-semibold text-ocean-blue">BYJ · Booking by John Logistics</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{c.storyTitle}</h2><p lang="en" className="mt-6 text-xl font-bold">{BRAND_SLOGAN}</p><p className="mt-4 text-text-secondary">{c.support}</p></div><div className="space-y-5 text-lg leading-8 text-text-secondary">{(full?c.story:[c.story[0],c.story[3]]).map(p=><p key={p}>{p}</p>)}<p className="font-semibold text-text-primary">John Ly</p>{!full&&<Link href="/about#brand-story" className="inline-flex min-h-12 items-center font-bold text-ocean-blue underline underline-offset-4">{c.readStory} →</Link>}</div></div></section>;
}
export async function ShipmentJourney() {
 const c=getBrandCopy(await getLocale());
 return <section className="bg-bg-secondary"><div className={wrap}><h2 className="text-3xl font-bold">{c.processTitle}</h2><ol className="mt-8 grid gap-6 md:grid-cols-3">{c.steps.map((s,i)=><li key={s.title} className="rounded-xl border border-border-subtle p-6"><span aria-hidden="true" className="text-sm font-bold text-ocean-blue">0{i+1}</span><h3 className="mt-3 text-xl font-bold">{s.title}</h3><p className="mt-3 leading-7 text-text-secondary">{s.body}</p></li>)}</ol><p className="mt-8 max-w-3xl text-text-secondary">{c.next}</p><div className="mt-5 flex flex-wrap gap-4"><Link href="/#request" data-quote-cta="brand-journey" className={button}>{c.quote}</Link><TrackedContactLink href="https://wa.me/84352193969" channel="whatsapp" placement="brand-journey" className="inline-flex min-h-12 items-center rounded-lg border border-border-subtle px-6 py-3 font-bold">{c.talk} · WhatsApp</TrackedContactLink></div></div></section>;
}
