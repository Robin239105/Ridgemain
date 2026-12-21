import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { getPayload } from 'payload'
import { areas } from './content/areas'
import { guides } from './content/guides'
import { images } from './content/images'
import { legal } from './content/legal'
import { reviews } from './content/reviews'
import { services } from './content/services'
import { plans, projects } from './content/work'
import { bookable } from './samples'

const payload = await getPayload({ config })
const context = { skipRevalidate: true }
// Values pasted into a hosting dashboard often carry a stray space or line break.
const email = process.env.SEED_ADMIN_EMAIL?.trim()
const password = process.env.SEED_ADMIN_PASSWORD?.trim()

// Settings are saved last, so a homepage title means an earlier run finished.
if ((await payload.findGlobal({ slug: 'settings' })).heroTitle) {
  console.log('This database already has content, so nothing was changed.')
  process.exit(0)
}
if ((await payload.count({ collection: 'users' })).totalDocs) throw new Error('An earlier setup stopped halfway. Empty this database (or delete the local .db file) and run it again.')
if (!email || !password) throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env first.')

const editorConfig = await editorConfigFactory.default({ config: payload.config })
const rich = (markdown: string) => convertMarkdownToLexical({ editorConfig, markdown: markdown.trim() }) as never
const texts = (items: string[]) => items.map((text) => ({ text }))

if (process.env.VERCEL && existsSync('src/seed/hosted-login.json')) {
  // The hosted site gets the same login as the owner's computer, from its hash. See save-login.ts.
  const login = JSON.parse(readFileSync('src/seed/hosted-login.json', 'utf8'))
  await payload.db.create({ collection: 'users', data: { name: 'Site admin', role: 'admin', ...login } })
  console.log(`ADMIN LOGIN: ${login.email}, with the password saved by npm run save-login.`)
} else {
  await payload.create({ collection: 'users', data: { name: 'Site admin', email, password, role: 'admin' }, context })
}

const media: Record<string, number> = {}
for (const [key, { file, ...data }] of Object.entries(images)) {
  media[key] = (await payload.create({ collection: 'media', data, filePath: path.resolve('src/seed/images', file), context })).id
}

const local: Record<string, { phone: string; currency: string; rate: number; timeZone: string }> = {
  // Numbers from ranges that regulators reserve for fiction, so the site never rings a real person.
  london: { phone: '+44 20 7946 0142', currency: 'GBP', rate: 1.15, timeZone: 'Europe/London' },
  manchester: { phone: '+44 161 496 0142', currency: 'GBP', rate: 1, timeZone: 'Europe/London' },
  dublin: { phone: '+353 20 915 0142', currency: 'EUR', rate: 1.25, timeZone: 'Europe/Dublin' },
  toronto: { phone: '+1 416 555 0142', currency: 'CAD', rate: 1.8, timeZone: 'America/Toronto' },
  austin: { phone: '+1 512 555 0142', currency: 'USD', rate: 1.35, timeZone: 'America/Chicago' },
  sydney: { phone: '+61 2 5550 0142', currency: 'AUD', rate: 2, timeZone: 'Australia/Sydney' },
}

const areaIds: Record<string, number> = {}
for (const [i, a] of areas.entries()) {
  areaIds[a.slug] = (await payload.create({ collection: 'areas', context, data: {
    ...a, ...local[a.slug], body: rich(a.body), districts: texts(a.districts), image: media[`area-${a.slug}`], capacity: 3, closedDates: [{ date: '2026-12-25T12:00:00.000Z' }, { date: '2027-01-01T12:00:00.000Z' }], active: true, order: i + 1,
  } })).id
}

const serviceIds: Record<string, number> = {}
for (const [i, s] of services.entries()) {
  serviceIds[s.slug] = (await payload.create({ collection: 'services', context, data: {
    ...s, body: rich(s.body), signs: texts(s.signs), included: texts(s.included), image: media[s.slug], active: true, order: i + 1,
  } })).id
}

for (const [i, r] of reviews.entries()) {
  await payload.create({ collection: 'reviews', context, data: {
    ...r, date: new Date(r.date).toISOString(), service: serviceIds[r.service], area: areaIds[r.area], status: 'published', featured: i < 5,
  } })
}
for (const [i, g] of guides.entries()) {
  await payload.create({ collection: 'guides', context, data: { ...g, body: rich(g.body), image: media[`guide-${g.slug}`], active: true, order: i + 1 } })
}
for (const [i, l] of legal.entries()) {
  await payload.create({ collection: 'legal-pages', context, data: { ...l, body: rich(l.body), active: true, order: i + 1 } })
}

for (const [i, { image, service, area, ...p }] of projects.entries()) {
  await payload.create({ collection: 'projects', context, data: { ...p, image: media[image], service: serviceIds[service], area: areaIds[area], active: true, order: i + 1 } })
}
for (const [i, p] of plans.entries()) {
  await payload.create({ collection: 'plans', context, data: { ...p, included: texts(p.included), active: true, order: i + 1 } })
}

// A few made-up customers, so the admin panel has something to show.
const days = bookable(new Date())
const people = [
  ['Asha Kapoor', 'burst-pipe-repair', 'london', '08-10', 'new', 0, 'Damp patch under the bathroom window.'],
  ['Tom Barrett', 'boiler-heating-repair', 'manchester', '13-15', 'confirmed', 0, 'Boiler keeps locking out overnight.'],
  ['Lena Murphy', 'water-heaters', 'dublin', '10-12', 'confirmed', 1, ''],
  ['Omar Diaz', 'air-conditioning', 'austin', '15-17', 'new', 2, 'Yearly service, unit is on the roof.'],
  ['Jo Parker', 'gutters', 'sydney', '08-10', 'cancelled', 3, ''],
] as const
for (const [name, service, area, window, status, day, notes] of people) {
  await payload.create({ collection: 'bookings', context, data: {
    name, notes, window, status, date: days[day], service: serviceIds[service], area: areaIds[area],
    phone: local[area].phone, email: `${name.split(' ')[0].toLowerCase()}@example.com`, address: '1 High Street', postcode: 'A1 1AA',
  } })
}
await payload.create({ collection: 'quotes', context, data: { name: 'Grace Lin', phone: local.toronto.phone, email: 'grace@example.com', service: serviceIds['roof-repair'], area: areaIds.toronto, job: 'Replace a few slipped or broken tiles', urgency: 'soon', low: 270, high: 685, currency: 'CAD', notes: 'Two tiles came down in the last storm.', status: 'new' } })
await payload.create({ collection: 'messages', context, data: { name: 'Sam Reid', email: 'sam@example.com', topic: 'A care plan', message: 'Does the whole house plan cover a flat roof over an extension?', status: 'new' } })
await payload.create({ collection: 'reviews', context, data: { name: 'Nadia R.', rating: 5, text: 'On time, tidy, and the price matched the website.', service: serviceIds['drain-clearing'], area: areaIds.london, status: 'pending', date: new Date().toISOString() } })

await payload.updateGlobal({ slug: 'settings', context, data: {
  heroTitle: 'Your home, from the roof ridge to the water main',
  heroText: 'Plumbing, heating, cooling and roofing from one local crew. See a price range now, then pick a two-hour arrival window.',
  email: 'hello@ridgemain.test',
  notifyEmail: email,
  facebook: 'https://www.facebook.com/', instagram: 'https://www.instagram.com/', youtube: 'https://www.youtube.com/',
  hideFromSearch: true,
  horizonDays: 21, closedWeekdays: ['0'], todaySurcharge: 35,
  plumbingImage: media['trade-plumbing'], hvacImage: media['trade-hvac'], roofingImage: media['trade-roofing'],
  aboutImage: media['about-team'], workshopImage: media['about-workshop'], emergencyImage: media.emergency,
  contactImage: media.contact, quoteImage: media.quote,
  faqs: [
    { question: 'Is the online price what I’ll pay?', answer: 'It’s a range based on your job, your city and how soon you need us. We look at the job in person and agree a fixed price with you before starting.' },
    { question: 'Can I book for today?', answer: 'Online booking opens from tomorrow. For today, call the number for your city. The line is open 24 hours.' },
    { question: 'What if I need to cancel?', answer: 'Use the private link on your booking page. It’s free until your arrival window starts.' },
    { question: 'Can one visit cover two problems?', answer: 'Often, yes. A damp ceiling can be a pipe or a tile, for example. Put everything you’ve noticed in the notes so we send the right person with the right kit.' },
  ],
} })

console.log('Starter content loaded.')
process.exit(0)
