import Link from 'next/link'
import { AreaName, CallButton, LocalTime, PriceList } from '@/components/Area'
import { House } from '@/components/House'
import { ProjectItem } from '@/components/ProjectItem'
import { Faqs, Picture, ReviewItem } from '@/components/ui'
import { getAreas, getGuides, getProjects, getReviews, getServices, getSettings, photo, servicePath } from '@/lib/data'
import { tradeKeys, trades } from '@/lib/trades'

export default async function Home() {
  const [settings, services, areas, reviews, guides, projects] = await Promise.all([getSettings(), getServices(), getAreas(), getReviews(), getGuides(), getProjects()])
  const photos = { plumbing: photo(settings.plumbingImage), hvac: photo(settings.hvacImage), roofing: photo(settings.roofingImage) }
  const [lead, ...others] = reviews.filter((r) => r.featured)
  const priced = tradeKeys.flatMap((t) => services.filter((s) => s.trade === t).slice(0, 2)).map((s) => ({ ...s.jobs[0], service: s.title }))

  return (
    <>
      <section className="overflow-hidden bg-sky">
        <div className="wrap grid items-center gap-8 pt-10 pb-12 lg:grid-cols-[1fr_1.1fr] lg:gap-6 lg:pt-6">
          <div>
            <h1 className="h-display max-w-[13ch]">{settings.heroTitle}</h1>
            <p className="lead mt-6 max-w-[42ch]">{settings.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-main">See my price</Link>
              <Link href="/book" className="btn btn-line">Book a visit</Link>
            </div>
            <p className="mt-7">Emergency in <AreaName />? <CallButton className="link inline-flex items-center gap-1.5 whitespace-nowrap text-alarm" /></p>
          </div>
          <House />
        </div>
      </section>

      <section className="section wrap">
        <h2 className="h-section max-w-[20ch]">Three trades that usually need three phone calls</h2>
        <div className="mt-12 grid gap-y-12 md:grid-cols-3">
          {tradeKeys.map((t) => (
            <div key={t}>
              <Link href={`/services/${t}`} tabIndex={-1} aria-hidden className="block"><Picture photo={photos[t]} drift sizes="(min-width: 48rem) 33vw, 100vw" className="gable aspect-[4/5]" /></Link>
              <div className="md:pr-8">
                <h3 className="mt-6 text-2xl"><Link href={`/services/${t}`} className="hover:underline">{trades[t].name}</Link></h3>
                <ul className="mt-3">
                  {services.filter((s) => s.trade === t).map((s) => <li key={s.id} className="border-t border-line first:border-t-0"><Link href={servicePath(s)} className="block py-3 hover:underline">{s.title}</Link></li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-alarm text-white">
        <div className="wrap grid items-center gap-6 py-12 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="h-section">Water where it shouldn’t be?</h2>
            <p className="mt-3 max-w-[48ch] text-lg">Turn off the stop tap, then call. The <AreaName /> line is open all night. <Link href="/emergency" className="link">What to do while you wait</Link></p>
          </div>
          <CallButton className="btn btn-white min-h-16 px-6 text-2xl font-bold tabular-nums" />
        </div>
      </section>

      <section className="section wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="h-section">What jobs cost in <AreaName /></h2>
          <p className="lead mt-5">Real ranges from our price list. Your exact figure is fixed on site, before we start.</p>
          <Link href="/quote" className="btn btn-main mt-8">Price my job</Link>
        </div>
        <PriceList rows={priced} />
      </section>

      {projects.length > 0 && (
        <section className="section wrap">
          <h2 className="h-section">Jobs we’ve finished</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">{projects.slice(0, 3).map((p) => <ProjectItem key={p.id} project={p} brief />)}</div>
          <Link href="/work" className="link mt-10 inline-block">See what was wrong and what we did</Link>
        </section>
      )}

      {lead && (
        <section className="section bg-sky">
          <div className="wrap">
            <h2 className="h-section">From people we’ve visited</h2>
            <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
              <ReviewItem review={lead} large />
              <div className="grid gap-10">{others.slice(0, 2).map((r) => <ReviewItem key={r.id} review={r} />)}</div>
            </div>
            <Link href="/reviews" className="link mt-12 inline-block">Read all reviews</Link>
          </div>
        </section>
      )}

      <section className="section wrap">
        <h2 className="h-section">Find your local crew</h2>
        <ul className="mt-10 grid border-line md:grid-cols-2 md:gap-x-16">
          {areas.map((a) => (
            <li key={a.id} className="border-t border-line">
              <Link href={`/areas/${a.slug}`} className="group flex items-baseline justify-between gap-4 py-5">
                <span className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-tight [font-stretch:112%] group-hover:underline">{a.city}</span>
                <span className="text-muted">{a.country}, <LocalTime timeZone={a.timeZone} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {guides.length > 0 && (
        <section className="wrap pb-[clamp(4rem,9vw,7.5rem)]">
          <h2 className="h-section">Worth reading before it goes wrong</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {guides.slice(0, 3).map((g) => (
              <article key={g.id}>
                <Picture photo={photo(g.image)} sizes="(min-width: 48rem) 33vw, 100vw" className="aspect-[3/2] rounded-xl" />
                <h3 className="mt-5 text-xl"><Link href={`/guides/${g.slug}`} className="hover:underline">{g.title}</Link></h3>
                <p className="mt-2 text-muted">{g.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="wrap grid gap-10 pb-[clamp(4rem,9vw,7.5rem)] lg:grid-cols-[1fr_1.8fr]">
        <h2 className="h-section">Before you book</h2>
        <Faqs items={settings.faqs} />
      </section>
    </>
  )
}
