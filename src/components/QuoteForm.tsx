'use client'
import { animate, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { requestQuote } from '@/app/actions'
import type { ServiceOption } from '@/lib/data'
import { formatMoney, priceRange, urgencies, type Urgency } from '@/lib/pricing'
import { tradeKeys, trades, type Trade } from '@/lib/trades'
import { areaOptions, CallButton, useArea } from './Area'
import { ContactFields, FormMessage, Group, PrivacyNote, Select, TextArea, Trap, useForm } from './form'

function Amount({ value, currency }: { value: number; currency: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const last = useRef(value)
  const reduce = useReducedMotion()
  useEffect(() => {
    const show = (v: number) => { if (ref.current) ref.current.textContent = formatMoney(Math.round(v), currency) }
    if (reduce) { last.current = value; show(value); return }
    const run = animate(last.current, value, { duration: 0.45, ease: 'easeOut', onUpdate: (v) => { last.current = v; show(v) } })
    return () => run.stop()
  }, [value, currency, reduce])
  return <span ref={ref}>{formatMoney(value, currency)}</span>
}

export function QuoteForm({ services, todaySurcharge }: { services: ServiceOption[]; todaySurcharge: number }) {
  const params = useSearchParams()
  const { areas, area, setArea } = useArea()
  const asked = services.find((s) => s.slug === params.get('service')) ?? services.find((s) => s.trade === params.get('trade')) ?? services[0]
  const [service, setService] = useState(asked)
  const [jobLabel, setJob] = useState(asked?.jobs[0].label)
  const [urgency, setUrgency] = useState<Urgency>('soon')
  const form = useForm(requestQuote)
  if (!service || !area) return <p className="lead">Online prices are switched off right now. Please call us.</p>

  const job = service.jobs.find((j) => j.label === jobLabel) ?? service.jobs[0]
  const price = priceRange(job, area.rate, urgency, todaySurcharge)
  const pick = (s: ServiceOption) => { setService(s); setJob(s.jobs[0].label) }
  const done = form.state?.ok ? form.state : null

  const panel = (
    <div className="rounded-2xl bg-main-deep p-6 text-white sm:p-8">
      <h2 className="text-lg">Your estimate in {area.city}</h2>
      <p aria-live="polite" className="sr-only">{formatMoney(price.low, area.currency)} to {formatMoney(price.high, area.currency)}</p>
      <p aria-hidden className="mt-3 text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight font-bold tracking-tight tabular-nums [font-stretch:108%]">
        <Amount value={price.low} currency={area.currency} /> to <Amount value={price.high} currency={area.currency} />
      </p>
      <p className="mt-4">{service.title}: {job.label}</p>
      <p className="mt-4 border-t border-white/25 pt-4 text-[0.95rem]">
        {urgency === 'today' ? `Includes the ${todaySurcharge}% same-day rate. ` : ''}This is a range, not a bill. We look at the job and agree a fixed price before starting.
      </p>
    </div>
  )

  if (done) {
    return (
      <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
        <div role="status">
          <h2 className="h-section">Estimate saved</h2>
          <p className="lead mt-4">Your reference is <strong className="text-ink">{done.reference}</strong>. Someone from the {area.city} crew will be in touch. If you already know a time that suits, book it now.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-main" href={`/book?service=${service.slug}`}>Choose a time</Link>
            <CallButton className="btn btn-line" />
          </div>
        </div>
        {panel}
      </div>
    )
  }

  return (
    <form ref={form.ref} onSubmit={form.onSubmit} noValidate className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
      <div className="grid gap-10">
        <Trap />
        <input type="hidden" name="service" value={service.id} />
        <Group legend="What needs looking at?" name="service" error={form.errors.service}>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {tradeKeys.map((t: Trade) => {
              const first = services.find((s) => s.trade === t)
              return (
                <label key={t} className="choice justify-center px-2 text-center leading-tight font-semibold">
                  <input type="radio" name="trade" className="sr-only" checked={service.trade === t} disabled={!first} onChange={() => first && pick(first)} />
                  {trades[t].name}
                </label>
              )
            })}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {services.filter((s) => s.trade === service.trade).map((s) => (
              <label key={s.id} className="choice"><input type="radio" name="servicePick" checked={s.id === service.id} onChange={() => pick(s)} />{s.title}</label>
            ))}
          </div>
        </Group>
        <Group legend="Which is closest to your job?" name="job" error={form.errors.job}>
          <div className="grid gap-2">
            {service.jobs.map((j) => (
              <label key={j.label} className="choice"><input type="radio" name="job" value={j.label} checked={j.label === job.label} onChange={() => setJob(j.label)} />{j.label}</label>
            ))}
          </div>
        </Group>
        <Group legend="When do you need us?" name="urgency" error={form.errors.urgency}>
          <div className="grid gap-2 sm:grid-cols-3">
            {(Object.keys(urgencies) as Urgency[]).map((u) => (
              <label key={u} className="choice"><input type="radio" name="urgency" value={u} checked={u === urgency} onChange={() => setUrgency(u)} />{urgencies[u]}</label>
            ))}
          </div>
          {urgency === 'today' && <p className="mt-3">Water coming in right now? <Link href="/emergency" className="link">Call instead</Link>, it’s quicker.</p>}
        </Group>
        <Select name="area" label="Your city" error={form.errors.area} value={String(area.id)} options={areaOptions(areas)}
          onValueChange={(v) => { const a = areas.find((x) => String(x.id) === v); if (a) setArea(a.slug) }} />
        <div className="lg:hidden">{panel}</div>
        <div className="grid gap-6 border-t border-line pt-10">
          <div><h2 className="text-2xl">Save this estimate</h2><p className="mt-2 text-muted">We’ll keep it on file and get in touch to arrange a visit.</p></div>
          <ContactFields errors={form.errors} />
          <TextArea name="notes" label="Anything else we should know?" optional error={form.errors.notes} />
          <FormMessage state={form.state} />
          <button className="btn btn-main justify-self-start" disabled={form.pending}>{form.pending ? 'Saving…' : 'Save my estimate'}</button>
          <PrivacyNote />
        </div>
      </div>
      <div className="hidden lg:block"><div className="sticky top-28">{panel}</div></div>
    </form>
  )
}
