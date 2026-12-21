import { addDays } from '../lib/schedule'

/** The next four days the sample cities take bookings: not a Sunday, Christmas Day or New Year's Day. */
export function bookable(from: Date): string[] {
  const days: string[] = []
  for (let day = addDays(from.toISOString().slice(0, 10), 1); days.length < 4; day = addDays(day, 1)) {
    if (new Date(`${day}T12:00:00Z`).getUTCDay() !== 0 && !/-(12-25|01-01)$/.test(day)) days.push(`${day}T12:00:00.000Z`)
  }
  return days
}
