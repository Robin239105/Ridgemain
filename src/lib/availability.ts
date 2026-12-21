import 'server-only'
import type { Area } from '@/payload-types'
import { cms, getSettings } from './data'
import { bookableDays, windowKeys, type ArrivalWindow } from './schedule'

export type OpenDay = { day: string; windows: ArrivalWindow[] }

export async function openDays(area: Area): Promise<OpenDay[]> {
  const [payload, settings] = await Promise.all([cms(), getSettings()])
  const days = bookableDays({
    timeZone: area.timeZone,
    horizonDays: settings.horizonDays,
    closedWeekdays: (settings.closedWeekdays ?? []).map(Number),
    closedDates: (area.closedDates ?? []).map((d) => d.date.slice(0, 10)),
  })
  if (!days.length) return []
  const { docs } = await payload.find({
    collection: 'bookings', pagination: false, depth: 0, select: { slotKey: true },
    where: { and: [
      { area: { equals: area.id } }, { status: { not_equals: 'cancelled' } },
      { date: { greater_than_equal: `${days[0]}T00:00:00.000Z` } },
      { date: { less_than_equal: `${days.at(-1)}T23:59:59.999Z` } },
    ] },
  })
  const used = new Map<string, number>()
  for (const { slotKey } of docs) {
    const [, day, window] = (slotKey ?? '').split('|')
    used.set(`${day}|${window}`, (used.get(`${day}|${window}`) ?? 0) + 1)
  }
  return days.map((day) => ({ day, windows: windowKeys.filter((w) => (used.get(`${day}|${w}`) ?? 0) < area.capacity) }))
}
