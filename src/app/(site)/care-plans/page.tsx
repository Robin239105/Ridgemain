import { Check } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { LocalPrice } from '@/components/Area'
import { Faqs, PageHead } from '@/components/ui'
import { getPlans } from '@/lib/data'

export const metadata: Metadata = { title: 'Care plans', description: 'Yearly servicing for heating, plumbing and roofs, paid monthly.', alternates: { canonical: '/care-plans' } }
const questions = [
  { question: 'Do I have to sign up for a year?', answer: 'Plans run for twelve months, because the main visit happens once a year. If you cancel before that visit, you pay nothing more.' },
  { question: 'Are repairs included?', answer: 'No. The plan covers the yearly checks. If we find something, you get a price first and decide whether to go ahead.' },
  { question: 'Does the plan cover my make of boiler or air conditioner?', answer: 'We service most common makes. Send us the make and model with your message and we’ll confirm before you join.' },
]
export default async function CarePlans() {
  const plans = await getPlans()
  return (
    <>
      <PageHead trail={[['/care-plans', 'Care plans']]} title="Yearly checks, paid monthly" lead="Most emergencies give a warning first. A yearly visit is when we spot it." />
      <section className="section wrap">
        <h2 className="sr-only">Plans</h2>
        {plans.length === 0 && <p>We aren’t taking new plans at the moment. You can still <Link href="/book" className="link">book a single service visit</Link>.</p>}
        {plans.map((p) => (
          <article key={p.id} className="grid gap-6 border-t border-line py-10 last:border-b md:grid-cols-[1.1fr_1.4fr_auto] md:gap-12">
            <div><h3 className="text-2xl">{p.name}</h3><p className="mt-2 text-muted">{p.summary}</p></div>
            <ul className="grid gap-2.5 self-start">{p.included?.map((i) => <li key={i.id} className="flex gap-3"><Check aria-hidden className="mt-1 size-4.5 shrink-0 text-main" />{i.text}</li>)}</ul>
            <div className="md:min-w-40 md:text-right"><p><span className="text-3xl font-bold tracking-tight tabular-nums"><LocalPrice gbp={p.price} /></span> <span className="text-muted">a month</span></p><Link href="/contact" className="btn btn-main mt-4">Ask to join<span className="sr-only"> {p.name}</span></Link></div>
          </article>
        ))}
      </section>
      <section className="wrap grid gap-10 pb-[clamp(4rem,9vw,7.5rem)] lg:grid-cols-[1fr_1.8fr]"><h2 className="h-section">About the plans</h2><Faqs items={questions} /></section>
    </>
  )
}
