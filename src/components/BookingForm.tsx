'use client'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { bookVisit, getOpenDays } from '@/app/actions'
import type { OpenDay } from '@/lib/availability'
import type { ServiceOption } from '@/lib/data'
import { arrivalWindows, formatDay, windowKeys, type ArrivalWindow } from '@/lib/schedule'
import { tradeKeys, trades } from '@/lib/trades'
import { areaOptions, CallButton, useArea } from './Area'
import { ContactFields, Field, FormMessage, Group, PrivacyNote, Select, TextArea, Trap, useForm } from './form'

export function BookingForm({ services }: { services: ServiceOption[] }) {
  const router = useRouter()
  const params = useSearchParams()
  const { areas, area, setArea } = useArea()
  const [serviceId, setServiceId] = useState(services.find((s) => s.slug === params.get('service'))?.id ?? services[0]?.id)
  const [loaded, setLoaded] = useState<{ areaId: number; days: OpenDay[] | 'failed' } | null>(null)
  const [day, setDay] = useState('')
  const [window, setWindow] = useState<ArrivalWindow | ''>('')
  const [attempt, setAttempt] = useState(0)
  const form = useForm(bookVisit, (r) => r.url && router.push(r.url))

  const areaId = area?.id
  // A refused booking means our list is out of date, so fetch it again.
  const refused = form.errors.window
  useEffect(() => {
    if (!areaId) return
    let stale = false
    getOpenDays(areaId).then((days) => !stale && setLoaded({ areaId, days }), () => !stale && setLoaded({ areaId, days: 'failed' }))
    return () => { stale = true }
  }, [areaId, attempt, refused])

  if (!area || !services.length) return <p className="lead">Online booking is switched off right now. Please call us.</p>

  const days = loaded?.areaId === areaId ? loaded?.days : undefined
  const chosen = Array.isArray(days) ? days.find((d) => d.day === day) : undefined
  const service = services.find((s) => s.id === serviceId)
  const validWindow = window && chosen?.windows.includes(window) ? window : ''
  const leaving = form.pending || form.state?.ok

  if (form.state?.ok && !form.state.url) {
    return (
      <div role="status" className="max-w-[40rem] rounded-2xl bg-sky p-7 sm:p-10">
        <h2 className="h-section">You’re booked in</h2>
        <p className="lead mt-4">{service?.title} in {area.city}{chosen && `, ${formatDay(chosen.day)}`}{validWindow && `, ${arrivalWindows[validWindow]}`}.</p>
        <p className="mt-4">Reference: <strong>{form.state.reference}</strong></p>
        <p className="mt-4 text-muted">This is a demo, so nobody will visit. On a working site you’d also get an email and a private link to change or cancel.</p>
        <Link href="/" className="btn btn-main mt-7">Back to the homepage</Link>
      </div>
    )
  }

  return (
    <form ref={form.ref} onSubmit={form.onSubmit} noValidate className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <div className="grid gap-10">
        <Trap />
        <div className="grid gap-5 sm:grid-cols-2">
          <Select name="service" label="Service" error={form.errors.service} value={String(serviceId)} onValueChange={(v) => setServiceId(Number(v))}
            options={tradeKeys.flatMap((t) => services.filter((s) => s.trade === t).map((s) => ({ value: String(s.id), label: s.title, group: trades[t].name })))} />
          <Select name="area" label="Your city" error={form.errors.area} value={String(area.id)} options={areaOptions(areas)}
            onValueChange={(v) => { const a = areas.find((x) => String(x.id) === v); if (a) { setArea(a.slug); setDay(''); setWindow('') } }} />
        </div>

        <Group legend="Choose a day" name="day" error={form.errors.day}>
          {days === undefined && <p role="status" className="py-6 text-muted">Checking the {area.city} diary…</p>}
          {days === 'failed' && <p role="alert">We couldn’t load the diary. <button type="button" className="link" onClick={() => { setLoaded(null); setAttempt(attempt + 1) }}>Try again</button></p>}
          {Array.isArray(days) && !days.some((d) => d.windows.length) && <p>There’s nothing free online in {area.city} at the moment. Call {area.phone} and we’ll find you a time.</p>}
          {Array.isArray(days) && days.some((d) => d.windows.length) && (
            <div className="grid grid-cols-3 gap-2 xs:grid-cols-4 sm:grid-cols-6">
              {days.map((d) => {
                const [weekday, date, month] = formatDay(d.day, 'short').replace(',', '').split(' ')
                return (
                  <label key={d.day} className="choice flex-col justify-center gap-0 px-1 py-2 text-center leading-tight">
                    <input type="radio" name="day" value={d.day} className="sr-only" checked={d.day === day} disabled={!d.windows.length} onChange={() => setDay(d.day)} />
                    <span className="text-[0.95rem]">{weekday}</span><span className="text-xl font-bold tabular-nums">{date}</span><span className="text-[0.95rem]">{d.windows.length ? month : 'Full'}</span>
                  </label>
                )
              })}
            </div>
          )}
        </Group>

        <Group legend="Choose an arrival time" name="window" error={form.errors.window}>
          {!chosen ? <p className="text-muted">Pick a day first and the free times appear here.</p> : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {windowKeys.map((w) => (
                <label key={w} className="choice justify-center px-2 font-semibold">
                  <input type="radio" name="window" value={w} className="sr-only" checked={validWindow === w} disabled={!chosen.windows.includes(w)} onChange={() => setWindow(w)} />{arrivalWindows[w]}
                </label>
              ))}
            </div>
          )}
        </Group>

        <div className="grid gap-5 border-t border-line pt-10">
          <h2 className="text-2xl">Where and who</h2>
          <div className="grid gap-5 sm:grid-cols-[1fr_12rem]">
            <Field name="address" label="Address" autoComplete="street-address" error={form.errors.address} />
            <Field name="postcode" label="Postcode or ZIP" autoComplete="postal-code" error={form.errors.postcode} />
          </div>
          <ContactFields errors={form.errors} />
          <TextArea name="notes" label="What’s going on?" optional hint="Parking, pets, or where the stop tap is all help." error={form.errors.notes} />
        </div>
        <div className="grid gap-5">
          <FormMessage state={form.state} />
          <button className="btn btn-main justify-self-start" disabled={leaving}>{leaving ? 'Booking…' : 'Book this visit'}</button>
          <PrivacyNote />
        </div>
      </div>

      <aside aria-label="Your booking" className="lg:order-none">
        <div className="sticky top-28 rounded-2xl bg-sky p-6">
          <h2 className="text-lg">Your visit</h2>
          <dl className="mt-4 grid gap-3 [&_dt]:text-[0.95rem] [&_dt]:text-muted [&_dd]:font-semibold">
            <div><dt>Service</dt><dd>{service?.title}</dd></div>
            <div><dt>City</dt><dd>{area.city}</dd></div>
            <div><dt>Arrival</dt><dd>{chosen ? formatDay(chosen.day) : 'Not chosen yet'}{validWindow && `, ${arrivalWindows[validWindow]}`}</dd></div>
          </dl>
          <p className="mt-5 border-t border-ink/15 pt-5 text-[0.95rem]">Nothing to pay now. Cancel free online until your arrival window starts. <Link href="/legal/cancellation" className="link">Cancellation policy</Link></p>
          <p className="mt-5 font-semibold">Need someone today?</p>
          <CallButton className="btn btn-alarm mt-2 w-full" />
        </div>
      </aside>
    </form>
  )
}
