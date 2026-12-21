import type { Metadata } from 'next'
import Link from 'next/link'
import { CallButton } from '@/components/Area'
import { Faqs, faqSchema, JsonLd, PageHead } from '@/components/ui'
import { getServices, getSettings, servicePath } from '@/lib/data'
import { tradeKeys, trades } from '@/lib/trades'

export const metadata: Metadata = { title: 'Questions and answers', description: 'Prices, booking, cancelling, and common questions about plumbing, heating, cooling and roofing work.', alternates: { canonical: '/faq' } }
export default async function FaqPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()])
  const answered = services.filter((s) => s.faqs?.length)
  return (
    <>
      <PageHead trail={[['/faq', 'Questions']]} title="Questions and answers" lead="Prices and booking first, then each service."><CallButton /><Link href="/contact" className="btn btn-line">Send a message</Link></PageHead>
      <div className="wrap section grid gap-16">
        <section className="grid gap-8 lg:grid-cols-[1fr_1.8fr]"><h2 className="h-section">Prices and booking</h2><Faqs items={settings.faqs} schema={false} /></section>
        {tradeKeys.map((t) => (
          <section key={t} className="grid gap-8 lg:grid-cols-[1fr_1.8fr]">
            <h2 className="h-section">{trades[t].name}</h2>
            <div className="grid gap-10">{answered.filter((s) => s.trade === t).map((s) => <div key={s.id}><h3 className="mb-3 text-xl"><Link href={servicePath(s)} className="hover:underline">{s.title}</Link></h3><Faqs items={s.faqs} schema={false} /></div>)}</div>
          </section>
        ))}
      </div>
      <JsonLd data={faqSchema([...(settings.faqs ?? []), ...answered.flatMap((s) => s.faqs ?? [])])} />
    </>
  )
}
