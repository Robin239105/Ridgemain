import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead, Picture } from '@/components/ui'
import { getGuides, photo } from '@/lib/data'

export const metadata: Metadata = { title: 'Guides', description: 'Plain advice on burst pipes, heating and roofs, written for people who live with them.', alternates: { canonical: '/guides' } }
export default async function Guides() {
  const guides = await getGuides()
  return (
    <>
      <PageHead trail={[['/guides', 'Guides']]} title="Things worth knowing" lead="What you can check yourself, and where to stop and call someone." />
      <div className="wrap">{guides.map((g) => <article key={g.id} className="grid items-center gap-8 border-b border-line py-14 last:border-0 md:grid-cols-2 md:gap-14"><Picture photo={photo(g.image)} sizes="(min-width: 48rem) 50vw, 100vw" className="aspect-[3/2] rounded-xl" /><div><h2 className="h-section"><Link href={`/guides/${g.slug}`} className="hover:underline">{g.title}</Link></h2><p className="lead mt-4">{g.summary}</p></div></article>)}</div>
    </>
  )
}
