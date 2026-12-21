import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CookieSettingsButton } from '@/components/Consent'
import { PageHead, RichText } from '@/components/ui'
import { getLegalPages } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getLegalPages()).map(({ slug }) => ({ slug }))
const find = async ({ params }: Props) => { const { slug } = await params; return (await getLegalPages()).find((p) => p.slug === slug) }
export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props)
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/legal/${p.slug}` } } : {}
}
export default async function Legal(props: Props) {
  const [page, all] = await Promise.all([find(props), getLegalPages()])
  if (!page) notFound()
  return (
    <>
      <PageHead trail={[[`/legal/${page.slug}`, page.title]]} title={page.title} lead={page.summary}>{page.slug === 'cookies' && <CookieSettingsButton className="btn btn-main" />}</PageHead>
      <div className="section wrap grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20">
        <nav aria-label="Legal pages"><ul className="lg:sticky lg:top-28">{all.map((p) => <li key={p.id}><Link href={`/legal/${p.slug}`} aria-current={p.id === page.id ? 'page' : undefined} className="block py-2 hover:underline aria-[current=page]:font-bold">{p.title}</Link></li>)}</ul></nav>
        <RichText data={page.body} />
      </div>
    </>
  )
}
