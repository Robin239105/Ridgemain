'use client'
import { MapPin, Phone } from 'lucide-react'
import { createContext, use, useEffect, useState, type ReactNode } from 'react'
import type { AreaOption } from '@/lib/data'
import { formatMoney, priceRange } from '@/lib/pricing'
import { useStore, writeStore } from '@/lib/store'
import { Dropdown } from './Dropdown'

const KEY = 'ridgemain.area'
const AreasContext = createContext<AreaOption[]>([])

export function AreaProvider({ areas, children }: { areas: AreaOption[]; children: ReactNode }) {
  return <AreasContext value={areas}>{children}</AreasContext>
}

export const areaOptions = (areas: AreaOption[]) => areas.map((a) => ({ value: String(a.id), label: `${a.city}, ${a.country}` }))

/** The visitor's chosen city drives phone numbers and prices across the whole site. */
export function useArea() {
  const areas = use(AreasContext)
  const saved = useStore(KEY)
  const area: AreaOption | undefined = areas.find((a) => a.slug === saved) ?? areas[0]
  return { areas, area, setArea: (slug: string) => writeStore(KEY, slug) }
}

export function AreaSelect({ className = '', id }: { className?: string; id: string }) {
  const { areas, area, setArea } = useArea()
  if (!area) return null
  return (
    <span className={`inline-flex ${className}`}>
      <label htmlFor={id} className="sr-only">Your city</label>
      <Dropdown id={id} value={area.slug} onValueChange={setArea} icon={<MapPin aria-hidden className="size-4 shrink-0" />}
        options={areas.map((a) => ({ value: a.slug, label: a.city }))}
        className="min-h-11 rounded-[10px] border-[1.5px] border-transparent px-2.5 font-semibold hover:border-current data-[state=open]:border-current" />
    </span>
  )
}

const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`

export function CallButton({ slug, label, className = 'btn btn-alarm' }: { slug?: string; label?: string; className?: string }) {
  const { areas, area } = useArea()
  const target = areas.find((a) => a.slug === slug) ?? area
  if (!target) return null
  return (
    <a href={tel(target.phone)} className={className}>
      <Phone aria-hidden className="size-[1.1em] shrink-0" />
      {label ? <>{label}<span className="sr-only"> {target.city}, {target.phone}</span></> : target.phone}
    </a>
  )
}

export function AreaName() {
  return <>{useArea().area?.city}</>
}

/** Reading a city's page switches the whole site to that city, so the header never shows another city's number. */
export function ChooseArea({ slug }: { slug: string }) {
  const { setArea } = useArea()
  useEffect(() => { setArea(slug) }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

export function LocalPrice({ gbp }: { gbp: number }) {
  const { area } = useArea()
  return area ? <>{formatMoney(Math.round(gbp * area.rate), area.currency)}</> : null
}

export function PriceList({ rows }: { rows: { label: string; service: string; low: number; high: number }[] }) {
  const { area } = useArea()
  if (!area) return null
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">Typical price ranges in {area.city}</caption>
      <thead className="sr-only"><tr><th>Job</th><th>Typical range</th></tr></thead>
      <tbody>
        {rows.map((r) => {
          const p = priceRange(r, area.rate, 'soon', 0)
          return (
            <tr key={r.service + r.label} className="border-t border-line last:border-b">
              <th scope="row" className="py-4 pr-4 font-normal"><span className="font-semibold">{r.label}</span><span className="block text-[0.95rem] text-muted">{r.service}</span></th>
              <td className="py-4 text-right align-top font-semibold tabular-nums sm:whitespace-nowrap">{formatMoney(p.low, area.currency)} to {formatMoney(p.high, area.currency)}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date()))
    tick()
    const t = setInterval(tick, 20_000)
    return () => clearInterval(t)
  }, [timeZone])
  return <span className="tabular-nums">{time || '\u00a0'}</span>
}
