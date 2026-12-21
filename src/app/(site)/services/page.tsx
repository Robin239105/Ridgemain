import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, Picture } from '@/components/ui'
import { getServices, photo, servicePath } from '@/lib/data'
import { tradeKeys, trades } from '@/lib/trades'

export const metadata: Metadata = { title: 'Services', description: 'Every plumbing, heating, cooling and roofing job Ridgemain takes on, with price ranges.', alternates: { canonical: '/services' } }

export default async function Services() {
  const services = await getServices()
  return (
    <>
      <PageHead trail={[['/services', 'Services']]} title="Everything we fix, fit and replace" lead="Pick the closest match. If your problem crosses two trades, that’s fine, the same crew handles it.">
        <Link href="/quote" className="btn btn-main">See my price</Link>
      </PageHead>
      {tradeKeys.map((t) => (
        <section key={t} className="wrap grid gap-8 border-b border-line py-16 last:border-0 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
          <div><h2 className="h-section"><Link href={`/services/${t}`} className="hover:underline">{trades[t].name}</Link></h2><p className="mt-4 text-muted">{trades[t].intro}</p></div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {services.filter((s) => s.trade === t).map((s) => (
              <li key={s.id}>
                <Link href={servicePath(s)} className="group block">
                  <Picture photo={photo(s.image)} sizes="(min-width: 64rem) 28rem, (min-width: 40rem) 50vw, 100vw" className="aspect-[3/2] rounded-xl" />
                  <h3 className="mt-4 text-xl group-hover:underline">{s.title}</h3>
                </Link>
                <p className="mt-1.5 text-muted">{s.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
