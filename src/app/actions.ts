'use server'

import { ValidationError } from 'payload'
import { z } from 'zod'
import { openDays, type OpenDay } from '@/lib/availability'
import { createBooking } from '@/lib/create-booking'
import { cms, getSettings, populated } from '@/lib/data'
import { tooManyRequests } from '@/lib/guard'
import { notify } from '@/lib/notify'
import { formatMoney, priceRange, urgencies, type Urgency } from '@/lib/pricing'
import { siteUrl } from '@/lib/site-url'
import { arrivalWindows, canCancel, formatDay, windowKeys, type ArrivalWindow } from '@/lib/schedule'

export type FormState<T = object> = { ok: false; message: string; errors: Record<string, string> } | ({ ok: true } & T)

const text = (max: number, message: string) => z.string().trim().min(1, message).max(max, `Keep this under ${max} characters.`)
const optional = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`).optional()
const id = (message: string) => z.coerce.number({ error: message }).int().positive(message)
const contact = {
  name: text(80, 'Enter your name.'),
  email: z.string().trim().max(120).pipe(z.email('Enter an email like name@example.com.')),
  phone: z.string().trim().regex(/^[+()\d\s.-]{7,20}$/, 'Enter a phone number we can call.'),
}
const fail = (message: string, errors: Record<string, string> = {}) => ({ ok: false as const, message, errors })
const busy = 'We couldn’t save that. Please try again, or call us and we’ll sort it out.'

/** Shared gate for every public form: spam trap, rate limit, then validation. */
async function read<S extends z.ZodType>(schema: S, form: FormData): Promise<{ data: z.infer<S> } | { error: ReturnType<typeof fail> }> {
  if (form.get('website')) return { error: fail(busy) }
  const parsed = schema.safeParse(Object.fromEntries(form))
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message
    return { error: fail('Check the highlighted fields.', errors) }
  }
  if (await tooManyRequests()) return { error: fail('That’s a lot of requests in a short time. Wait ten minutes, or call us.') }
  return { data: parsed.data }
}

async function findActive(serviceId: number, areaId: number) {
  const payload = await cms()
  const [service, area] = await Promise.all([
    payload.findByID({ collection: 'services', id: serviceId, depth: 0, disableErrors: true }),
    payload.findByID({ collection: 'areas', id: areaId, depth: 0, disableErrors: true }),
  ])
  return service?.active && area?.active ? { service, area } : null
}

export async function requestQuote(form: FormData): Promise<FormState<{ reference: string }>> {
  const input = await read(z.object({
    ...contact,
    service: id('Choose a service.'), area: id('Choose your city.'), job: text(200, 'Choose the job.'),
    urgency: z.enum(Object.keys(urgencies) as [Urgency, ...Urgency[]], 'Choose when you need us.'),
    notes: optional(1500),
  }), form)
  if ('error' in input) return input.error
  const { data } = input
  try {
    const found = await findActive(data.service, data.area)
    const job = found?.service.jobs.find((j) => j.label === data.job)
    if (!found || !job) return fail('That service has just changed. Refresh the page and choose again.')
    // The price is always worked out here, never taken from the browser.
    const price = priceRange(job, found.area.rate, data.urgency, (await getSettings()).todaySurcharge)
    const quote = await (await cms()).create({
      collection: 'quotes', data: { ...data, ...price, currency: found.area.currency, status: 'new' },
    })
    const range = `${formatMoney(price.low, found.area.currency)} to ${formatMoney(price.high, found.area.currency)}`
    await Promise.all([
      notify(data.email, `Your Ridgemain estimate ${quote.reference}`, [`Hello ${data.name},`, `${found.service.title}, ${job.label}: ${range}.`, 'This is an estimate. We confirm a fixed price on site before any work starts.', `Reference: ${quote.reference}`]),
      notify('office', `New quote ${quote.reference}: ${found.service.title}, ${found.area.city}`, [`${data.name}, ${data.phone}, ${data.email}`, `${job.label}: ${range} (${urgencies[data.urgency]})`, data.notes || 'No notes.']),
    ])
    return { ok: true, reference: quote.reference! }
  } catch (err) {
    console.error('requestQuote', err)
    return fail(busy)
  }
}

export async function getOpenDays(areaId: number): Promise<OpenDay[]> {
  const parsed = z.number().int().positive().safeParse(areaId)
  if (!parsed.success) return []
  const area = await (await cms()).findByID({ collection: 'areas', id: parsed.data, depth: 0, disableErrors: true })
  return area?.active ? openDays(area) : []
}

export async function bookVisit(form: FormData): Promise<FormState<{ reference: string; url: string | null }>> {
  const input = await read(z.object({
    ...contact,
    service: id('Choose a service.'), area: id('Choose your city.'),
    day: z.iso.date('Choose a day.'), window: z.enum(windowKeys as [ArrivalWindow, ...ArrivalWindow[]], 'Choose an arrival time.'),
    address: text(200, 'Enter the address for the visit.'), postcode: text(12, 'Enter the postcode or ZIP.'),
    notes: optional(1500),
  }), form)
  if ('error' in input) return input.error
  const { day, ...data } = input.data
  const full = () => fail('That time has just been taken. Please choose another.', { window: 'Choose another time.' })
  try {
    const found = await findActive(data.service, data.area)
    if (!found) return fail('That service has just changed. Refresh the page and choose again.')
    const open = (await openDays(found.area)).find((d) => d.day === day)
    if (!open?.windows.includes(data.window)) return full()

    const booking = await createBooking(await cms(), { ...data, date: `${day}T12:00:00.000Z`, status: 'new' })
    const url = `/booking/${booking.token}`
    const when = `${formatDay(day)}, ${arrivalWindows[data.window]}`
    await Promise.all([
      notify(data.email, `Your Ridgemain visit ${booking.reference}`, [`Hello ${data.name},`, `${found.service.title}: ${when}, at ${data.address}, ${data.postcode}.`, `View or cancel your booking: ${siteUrl}${url}`]),
      notify('office', `New booking ${booking.reference}: ${found.service.title}, ${found.area.city}`, [when, `${data.name}, ${data.phone}, ${data.email}`, `${data.address}, ${data.postcode}`, data.notes || 'No notes.']),
    ])
    // Vercel's servers don't share a database, so the booking page might not find it. The form confirms it instead.
    return { ok: true, reference: booking.reference!, url: process.env.VERCEL ? null : url }
  } catch (err) {
    // Raised when someone else claimed the last place between our check and the save.
    if (err instanceof ValidationError) return full()
    console.error('bookVisit', err)
    return fail(busy)
  }
}

export async function cancelVisit(form: FormData): Promise<FormState> {
  const input = await read(z.object({ token: z.string().min(20).max(64) }), form)
  if ('error' in input) return input.error
  try {
    const payload = await cms()
    const { docs: [booking] } = await payload.find({ collection: 'bookings', where: { token: { equals: input.data.token } }, limit: 1, depth: 1 })
    const area = populated(booking?.area)
    if (!booking || !area) return fail('We couldn’t find that booking.')
    if (!['new', 'confirmed'].includes(booking.status) || !canCancel(booking.date.slice(0, 10), booking.window, area.timeZone))
      return fail(`This visit can’t be cancelled online any more. Call ${area.phone}.`)
    await payload.update({ collection: 'bookings', id: booking.id, data: { status: 'cancelled' } })
    await notify('office', `Cancelled ${booking.reference}`, [`${booking.name} cancelled ${formatDay(booking.date.slice(0, 10))}, ${arrivalWindows[booking.window]}, ${area.city}.`])
    return { ok: true }
  } catch (err) {
    console.error('cancelVisit', err)
    return fail(busy)
  }
}

export async function sendMessage(form: FormData): Promise<FormState> {
  const input = await read(z.object({
    name: contact.name, email: contact.email, phone: z.union([z.literal(''), contact.phone]).optional(),
    topic: text(80, 'Choose a topic.'), message: text(3000, 'Write your message.'),
  }), form)
  if ('error' in input) return input.error
  try {
    await (await cms()).create({ collection: 'messages', data: { ...input.data, status: 'new' } })
    await notify('office', `New message: ${input.data.topic}`, [`${input.data.name}, ${input.data.email} ${input.data.phone ?? ''}`, input.data.message])
    return { ok: true }
  } catch (err) {
    console.error('sendMessage', err)
    return fail(busy)
  }
}

export async function submitReview(form: FormData): Promise<FormState> {
  const input = await read(z.object({
    name: contact.name, service: id('Choose the service.'), area: id('Choose your city.'),
    rating: z.coerce.number('Choose a rating.').int().min(1, 'Choose a rating.').max(5), text: text(1500, 'Write a few words about the visit.'),
  }), form)
  if ('error' in input) return input.error
  try {
    if (!(await findActive(input.data.service, input.data.area))) return fail('Refresh the page and choose the service again.')
    await (await cms()).create({ collection: 'reviews', data: { ...input.data, status: 'pending', date: new Date().toISOString() } })
    await notify('office', 'New review to approve', [`${input.data.name}, ${input.data.rating}/5`, input.data.text])
    return { ok: true }
  } catch (err) {
    console.error('submitReview', err)
    return fail(busy)
  }
}
