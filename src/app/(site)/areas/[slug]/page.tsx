import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CallButton, ChooseArea } from '@/components/Area'
import { JsonLd, PageHead, ReviewItem, RichText } from '@/components/ui'
import { siteUrl } from '@/lib/site-url'
import { getAreas, getReviews, getServices, getSettings, photo, populated, servicePath } from '@/lib/data'
import { formatMoney, priceRange } from '@/lib/pricing'
import { tradeKeys, trades } from '@/lib/trades'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getAreas()).map(({ slug }) => ({ slug }))
const find = async ({ params }: Props) => { const { slug } = await params; return (await getAreas()).find((a) => a.slug === slug) }
export async function generateMetadata(props: Props): Promise<Metadata> {
  const a = await find(props)
  return a ? { title: `Plumbing, HVAC and roofing in ${a.city}`, description: a.intro, alternates: { canonical: `/areas/${a.slug}` } } : {}
}

export default async function AreaPage(props: Props) {
  const a = await find(props)
  if (!a) notFound()
  const [services, allReviews, settings] = await Promise.all([getServices(), getReviews(), getSettings()])
  const reviews = allReviews.filter((r) => populated(r.area)?.id === a.id).slice(0, 3)
  return (
    <>
      <ChooseArea slug={a.slug} />
      <PageHead trail={[['/areas', 'Areas'], [`/areas/${a.slug}`, a.city]]} title={`Plumbing, heating and roofing in ${a.city}`} lead={a.intro} photo={photo(a.image)}>
        <CallButton slug={a.slug} /><Link href="/book" className="btn btn-line">Book a visit</Link>
      </PageHead>
      <section className="section wrap">
        <h2 className="h-section">What goes wrong in {a.city} homes</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {a.localIssues?.map((i) => <div key={i.id} className="border-t-4 border-main pt-5"><h3 className="text-xl">{i.title}</h3><p className="mt-2 text-muted">{i.text}</p><Link href={`/services/${i.trade}`} className="link mt-3 inline-block">{trades[i.trade].name}</Link></div>)}
        </div>
      </section>
      <section className="wrap grid gap-14 pb-[clamp(4rem,9vw,7.5rem)] lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <RichText data={a.body} />
        <div className="self-start rounded-2xl bg-sky p-7"><h2 className="text-xl">Districts we cover</h2><p className="mt-3">{a.districts?.map((d) => d.text).join(', ')}.</p><p className="mt-4 text-[0.95rem]">Just outside? Call and ask, we often travel a bit further.</p></div>
      </section>
      <section className="section bg-sky"><div className="wrap">
        <h2 className="h-section">{a.city} services and starting prices</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {tradeKeys.map((t) => <div key={t}><h3 className="text-xl">{trades[t].name}</h3><ul className="mt-3">{services.filter((s) => s.trade === t).map((s) => {
            const low = Math.min(...s.jobs.map((j) => priceRange(j, a.rate, 'soon', settings.todaySurcharge).low))
            return <li key={s.id} className="flex justify-between gap-4 border-t border-ink/15 py-3"><Link href={servicePath(s)} className="hover:underline">{s.title}</Link><span className="whitespace-nowrap tabular-nums">from {formatMoney(low, a.currency)}</span></li>
          })}</ul></div>)}
        </div></div></section>
      {reviews.length > 0 && <section className="section wrap"><h2 className="h-section">Reviews from {a.city}</h2><div className="mt-10 grid gap-10 md:grid-cols-3">{reviews.map((r) => <ReviewItem key={r.id} review={r} />)}</div></section>}
      <JsonLd data={{ '@type': 'HomeAndConstructionBusiness', name: `Ridgemain ${a.city}`, telephone: a.phone, url: `${siteUrl}/areas/${a.slug}`, areaServed: { '@type': 'City', name: a.city }, description: a.intro }} />
    </>
  )
}
