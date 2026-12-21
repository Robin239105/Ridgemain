export const urgencies = {
  planned: 'I’m planning ahead',
  soon: 'In the next few days',
  today: 'Today',
} as const
export type Urgency = keyof typeof urgencies

function roundPrice(value: number) {
  const step = value < 200 ? 5 : value < 1000 ? 10 : value < 5000 ? 50 : 100
  return Math.round(value / step) * step
}

/** Job prices are stored in GBP. `rate` turns them into the area's local price. */
export function priceRange(
  job: { low: number; high: number },
  rate: number,
  urgency: Urgency,
  todaySurchargePercent: number,
) {
  const factor = rate * (urgency === 'today' ? 1 + todaySurchargePercent / 100 : 1)
  return { low: roundPrice(job.low * factor), high: roundPrice(job.high * factor) }
}

export function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}
