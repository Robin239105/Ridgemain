import { Check } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AreaName, CallButton, PriceList } from '@/components/Area'
import { Faqs, JsonLd, PageHead, ReviewItem, RichText } from '@/components/ui'
import { getAreas, getReviews, getServices, photo, populated, servicePath } from '@/lib/data'
import { trades } from '@/lib/trades'

type Props = { params: Promise<{ trade: string; slug: string }> }
export const generateStaticParams = async () => (await getServices()).map(({ trade, slug }) => ({ trade, slug }))
const find = async (props: Props) => {
  const { trade, slug } = await props.params
  return (await getServices()).find((s) => s.slug === slug && s.trade === trade)
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await find(props)
  return s ? { title: s.title, description: s.summary, alternates: { canonical: servicePath(s) } } : {}
}

export default async function ServicePage(props: Props) {
  const s = await find(props)
  if (!s) notFound()
  const [areas, allReviews, all] = await Promise.all([getAreas(), getReviews(), getServices()])
  const reviews = allReviews.filter((r) => populated(r.service)?.id === s.id).slice(0, 2)
  const trade = trades[s.trade]
  return (
    <>
      <PageHead trail={[['/services', 'Services'], [`/services/${s.trade}`, trade.name], [servicePath(s), s.title]]} title={s.title} lead={s.intro} photo={photo(s.image)}>
        <Link href={`/quote?service=${s.slug}`} className="btn btn-main">See my price</Link>
        {s.emergency ? <CallButton label="Call now" /> : <Link href={`/book?service=${s.slug}`} className="btn btn-line">Book a visit</Link>}
      </PageHead>
      <div className="section wrap grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="grid gap-16">
          <RichText data={s.body} />
          {Boolean(s.steps?.length) && (
            <section><h2 className="h-section">How the visit goes</h2>
              <ol className="mt-8 border-l-4 border-main pl-7">
                {s.steps!.map((step) => <li key={step.id} className="relative pb-8 last:pb-0 before:absolute before:top-1.5 before:-left-[2.45rem] before:size-4 before:rounded-full before:border-4 before:border-main before:bg-white"><h3 className="text-xl">{step.title}</h3><p className="mt-1.5 text-muted">{step.text}</p></li>)}
              </ol>
            </section>
          )}
          <section><h2 className="h-section mb-6">Questions people ask</h2><Faqs items={s.faqs} /></section>
        </div>
        <aside className="grid content-start gap-12">
          <section><h2 className="text-2xl">Prices in <AreaName /></h2><div className="mt-4"><PriceList rows={s.jobs.map((j) => ({ ...j, service: '' }))} /></div><p className="mt-4 text-[0.95rem] text-muted">{s.duration}. Same-day visits cost more.</p></section>
          {Boolean(s.signs?.length) && <section className="rounded-2xl bg-sky p-6"><h2 className="text-xl">Signs you need this</h2><ul className="mt-4 grid list-disc gap-2 pl-5 marker:text-main">{s.signs!.map((x) => <li key={x.id}>{x.text}</li>)}</ul></section>}
          {Boolean(s.included?.length) && <section><h2 className="text-xl">What’s included</h2><ul className="mt-4 grid gap-2.5">{s.included!.map((x) => <li key={x.id} className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-main" />{x.text}</li>)}</ul></section>}
          <section><h2 className="text-xl">Where we do it</h2><ul className="mt-3 flex flex-wrap gap-x-5">{areas.map((a) => <li key={a.id}><Link className="link inline-block py-1.5" href={`/areas/${a.slug}`}>{a.city}</Link></li>)}</ul></section>
        </aside>
      </div>
      {reviews.length > 0 && <section className="section bg-sky"><div className="wrap"><h2 className="h-section">From customers</h2><div className="mt-10 grid gap-10 md:grid-cols-2">{reviews.map((r) => <ReviewItem key={r.id} review={r} />)}</div></div></section>}
      <section className="wrap py-16"><h2 className="text-2xl">More {trade.name.toLowerCase()}</h2><ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1">{all.filter((o) => o.trade === s.trade && o.id !== s.id).map((o) => <li key={o.id}><Link className="link inline-block py-2" href={servicePath(o)}>{o.title}</Link></li>)}</ul></section>
      <JsonLd data={{ '@type': 'Service', name: s.title, description: s.summary, serviceType: trade.name, provider: { '@type': 'HomeAndConstructionBusiness', name: 'Ridgemain' }, areaServed: areas.map((a) => ({ '@type': 'City', name: a.city })) }} />
    </>
  )
}
