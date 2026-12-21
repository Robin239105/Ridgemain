import assert from 'node:assert/strict'
import { test } from 'node:test'
import { priceRange } from './pricing.ts'
import { bookableDays, canCancel, localTime } from './schedule.ts'

test('price uses the area rate and only same-day work carries the surcharge', () => {
  const job = { low: 100, high: 200 }
  assert.deepEqual(priceRange(job, 1, 'soon', 40), { low: 100, high: 200 })
  assert.deepEqual(priceRange(job, 1, 'today', 40), { low: 140, high: 280 })
  assert.deepEqual(priceRange(job, 2, 'planned', 40), { low: 200, high: 400 })
})

test('the calendar day follows the city, not the server', () => {
  const now = new Date('2026-12-22T14:00:00Z')
  assert.equal(localTime('Australia/Sydney', now).day, '2026-12-23')
  assert.equal(localTime('America/Chicago', now).day, '2026-12-22')
})

test('booking starts tomorrow and skips closed weekdays and dates', () => {
  const days = bookableDays(
    { timeZone: 'Europe/London', horizonDays: 6, closedWeekdays: [0], closedDates: ['2026-12-25'] },
    new Date('2026-12-22T09:00:00Z'),
  )
  assert.deepEqual(days, ['2026-12-23', '2026-12-24', '2026-12-26', '2026-12-28'])
})

test('cancellation closes when the window opens locally', () => {
  assert.equal(canCancel('2026-12-23', '10-12', 'Europe/London', new Date('2026-12-23T09:59:00Z')), true)
  assert.equal(canCancel('2026-12-23', '10-12', 'Europe/London', new Date('2026-12-23T10:00:00Z')), false)
  assert.equal(canCancel('2026-12-23', '10-12', 'Australia/Sydney', new Date('2026-12-23T01:00:00Z')), false)
})
