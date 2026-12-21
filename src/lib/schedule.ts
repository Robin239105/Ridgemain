export const arrivalWindows = {
  '08-10': '8 to 10 am',
  '10-12': '10 am to 12 pm',
  '13-15': '1 to 3 pm',
  '15-17': '3 to 5 pm',
} as const
export type ArrivalWindow = keyof typeof arrivalWindows
export const windowKeys = Object.keys(arrivalWindows) as ArrivalWindow[]

/** Calendar day (YYYY-MM-DD) and hour on the wall clock in a time zone. */
export function localTime(timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)!.value
  return { day: `${get('year')}-${get('month')}-${get('day')}`, hour: Number(get('hour')) }
}

export function addDays(day: string, count: number) {
  const d = new Date(`${day}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + count)
  return d.toISOString().slice(0, 10)
}

export function formatDay(day: string, style: 'long' | 'short' = 'long') {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    weekday: style, day: 'numeric', month: style,
    ...(style === 'long' ? { year: 'numeric' } : {}),
  }).format(new Date(`${day}T12:00:00Z`))
}

/** Days open for online booking: tomorrow onwards. Same-day work goes through the phone line. */
export function bookableDays(
  opts: { timeZone: string; horizonDays: number; closedWeekdays: number[]; closedDates: string[] },
  now = new Date(),
) {
  const { day: today } = localTime(opts.timeZone, now)
  const days: string[] = []
  for (let i = 1; i <= opts.horizonDays; i++) {
    const day = addDays(today, i)
    const weekday = new Date(`${day}T12:00:00Z`).getUTCDay()
    if (!opts.closedWeekdays.includes(weekday) && !opts.closedDates.includes(day)) days.push(day)
  }
  return days
}

/** Online cancellation closes when the arrival window opens, in the customer's city. */
export function canCancel(day: string, window: ArrivalWindow, timeZone: string, now = new Date()) {
  const local = localTime(timeZone, now)
  return day > local.day || (day === local.day && local.hour < Number(window.slice(0, 2)))
}
