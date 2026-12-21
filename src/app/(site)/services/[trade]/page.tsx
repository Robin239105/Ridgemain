import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CallButton, PriceList } from '@/components/Area'
import { PageHead, Picture, ReviewItem } from '@/components/ui'
import { getReviews, getServices, getSettings, photo, populated, servicePath } from '@/lib/data'
import { isTrade, tradeKeys, trades } from '@/lib/trades'

type Props = { params: Promise<{ trade: string }> }
export const dynamicParams = false
export const generateStaticParams = () => tradeKeys.map((trade) => ({ trade }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { trade } = await params
  return isTrade(trade) ? { title: trades[trade].title, description: trades[trade].intro, alternates: { canonical: `/services/${trade}` } } : {}
}

export default async function TradePage({ params }: Props) {
  const { trade } = await params
  if (!isTrade(trade)) notFound()
  const [all, settings, allReviews] = await Promise.all([getServices(), getSettings(), getReviews()])
  const services = all.filter((s) => s.trade === trade)
  const reviews = allReviews.filter((r) => populated(r.service)?.trade === trade).slice(0, 3)
  const image = { plumbing: settings.plumbingImage, hvac: settings.hvacImage, roofing: settings.roofingImage }[trade]
  return (
    <>
      <PageHead trail={[['/services', 'Services'], [`/services/${trade}`, trades[trade].name]]} title={trades[trade].title} lead={trades[trade].intro} photo={photo(image)}>
        <Link href={`/quote?trade=${trade}`} className="btn btn-main">See my price</Link>
        <CallButton className="btn btn-line" />
      </PageHead>
      <section className="section wrap">
        <h2 className="h-section">What we do</h2>
        <ul className="mt-8">
          {services.map((s) => (
            <li key={s.id} className="border-t border-line last:border-b">
              <Link href={servicePath(s)} className="group grid items-center gap-5 py-6 sm:grid-cols-[11rem_1fr_auto] sm:gap-8">
                <Picture photo={photo(s.image)} sizes="(min-width: 40rem) 11rem, 100vw" className="aspect-[3/2] rounded-lg" />
                <span><span className="block text-2xl font-bold tracking-tight group-hover:underline">{s.title}</span><span className="mt-1 block text-muted">{s.summary}</span></span>
                <span className="text-muted">{s.duration}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap grid gap-10 pb-[clamp(4rem,9vw,7.5rem)] lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div><h2 className="h-section">Typical prices</h2><p className="mt-4 text-muted">Shown for your city. Change it in the menu at the top.</p></div>
        <PriceList rows={services.map((s) => ({ ...s.jobs[0], service: s.title }))} />
      </section>
      {reviews.length > 0 && <section className="section bg-sky"><div className="wrap"><h2 className="h-section">What customers said</h2><div className="mt-10 grid gap-10 md:grid-cols-3">{reviews.map((r) => <ReviewItem key={r.id} review={r} />)}</div></div></section>}
    </>
  )
}
