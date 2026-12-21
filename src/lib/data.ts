import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import type { Area, Media, Service } from '@/payload-types'
import type { Trade } from './trades'

export const cms = () => getPayload({ config })
const live = { active: { equals: true } }

export const getSettings = cache(async () => (await cms()).findGlobal({ slug: 'settings', depth: 1 }))
export const getServices = cache(async () =>
  (await (await cms()).find({ collection: 'services', where: live, sort: 'order', pagination: false, depth: 1 })).docs)
export const getAreas = cache(async () =>
  (await (await cms()).find({ collection: 'areas', where: live, sort: 'order', pagination: false, depth: 1 })).docs)
export const getGuides = cache(async () =>
  (await (await cms()).find({ collection: 'guides', where: live, sort: 'order', pagination: false, depth: 1 })).docs)
export const getProjects = cache(async () =>
  (await (await cms()).find({ collection: 'projects', where: live, sort: 'order', pagination: false, depth: 1 })).docs)
export const getPlans = cache(async () =>
  (await (await cms()).find({ collection: 'plans', where: live, sort: 'order', pagination: false, depth: 0 })).docs)
export const getLegalPages = cache(async () =>
  (await (await cms()).find({ collection: 'legal-pages', where: live, sort: 'order', pagination: false, depth: 0 })).docs)
export const getReviews = cache(async () =>
  (await (await cms()).find({ collection: 'reviews', where: { status: { equals: 'published' } }, sort: '-date', pagination: false, depth: 1 })).docs)

export const servicePath = (s: { trade: Trade; slug: string }) => `/services/${s.trade}/${s.slug}`

/** Relationships come back as an id when not populated or when the entry was deleted. */
export const populated = <T extends object>(rel: number | T | null | undefined): T | null =>
  rel && typeof rel === 'object' ? rel : null

export const photo = (rel: number | Media | null | undefined) => {
  const m = populated(rel)
  return m?.url ? { src: m.url, alt: m.alt, width: m.width ?? 1600, height: m.height ?? 1067, position: `${m.focalX ?? 50}% ${m.focalY ?? 50}%` } : null
}
export type Photo = NonNullable<ReturnType<typeof photo>>

/** The slices of CMS data the browser needs for the quote and booking forms. */
export const areaOption = (a: Area) => ({ id: a.id, slug: a.slug, city: a.city, country: a.country, phone: a.phone, currency: a.currency, rate: a.rate })
export type AreaOption = ReturnType<typeof areaOption>
export const serviceOption = (s: Service) => ({
  id: s.id, slug: s.slug, trade: s.trade, title: s.title, summary: s.summary,
  jobs: s.jobs.map(({ label, low, high }) => ({ label, low, high })),
})
export type ServiceOption = ReturnType<typeof serviceOption>
