import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CallButton } from '@/components/Area'
import { Crumbs, JsonLd, Picture, RichText } from '@/components/ui'
import { getGuides, getServices, photo, servicePath } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getGuides()).map(({ slug }) => ({ slug }))
const find = async ({ params }: Props) => { const { slug } = await params; return (await getGuides()).find((g) => g.slug === slug) }
export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await find(props)
  return g ? { title: g.title, description: g.summary, alternates: { canonical: `/guides/${g.slug}` } } : {}
}
export default async function Guide(props: Props) {
  const g = await find(props)
  if (!g) notFound()
  const services = (await getServices()).filter((s) => s.trade === g.trade)
  return (
    <article className="wrap pt-8 pb-24">
      <Crumbs trail={[['/guides', 'Guides'], [`/guides/${g.slug}`, g.title]]} />
      <h1 className="h-page mt-10 max-w-[20ch]">{g.title}</h1><p className="lead mt-5 max-w-[56ch]">{g.summary}</p>
      <Picture photo={photo(g.image)} priority sizes="(min-width: 82rem) 76rem, 100vw" className="mt-10 aspect-[3/2] rounded-2xl md:aspect-[21/9]" />
      <div className="mt-14 grid gap-14 lg:grid-cols-[1.8fr_1fr]"><RichText data={g.body} />
        <aside className="self-start rounded-2xl bg-sky p-7 lg:sticky lg:top-28"><h2 className="text-xl">Want us to look?</h2><ul className="mt-3">{services.map((s) => <li key={s.id}><Link href={servicePath(s)} className="link inline-block py-1.5">{s.title}</Link></li>)}</ul><CallButton className="btn btn-alarm mt-5" /></aside></div>
      <JsonLd data={{ '@type': 'Article', headline: g.title, description: g.summary, dateModified: g.updatedAt, author: { '@type': 'Organization', name: 'Ridgemain' } }} />
    </article>
  )
}
