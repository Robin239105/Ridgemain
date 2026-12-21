import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, Picture } from '@/components/ui'
import { getAreas, photo } from '@/lib/data'

export const metadata: Metadata = { title: 'Service areas', description: 'The cities where Ridgemain has a local plumbing, HVAC and roofing crew.', alternates: { canonical: '/areas' } }
export default async function Areas() {
  const areas = await getAreas()
  return (
    <>
      <PageHead trail={[['/areas', 'Areas']]} title="Where we work" lead="Each city has its own crew, its own phone line and local prices. Houses age differently in Sydney than they do in Toronto." />
      <ul className="section wrap grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => (
          <li key={a.id}><Link href={`/areas/${a.slug}`} className="group block"><Picture photo={photo(a.image)} sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw" className="gable aspect-square" /><h2 className="mt-5 text-3xl group-hover:underline">{a.city}</h2></Link><p className="text-muted">{a.country}</p><p className="mt-2">{a.intro}</p></li>
        ))}
      </ul>
    </>
  )
}
