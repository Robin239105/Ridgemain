import { randomBytes } from 'node:crypto'
import { ValidationError, type CollectionBeforeChangeHook, type CollectionConfig } from 'payload'
import { arrivalWindows } from '../lib/schedule'
import { urgencies } from '../lib/pricing'
import { isAdmin, isStaff } from './access'
import { customerFields, referenceField } from './fields'
import { refreshSite } from './hooks'

const access: CollectionConfig['access'] = { read: isStaff, create: isStaff, update: isStaff, delete: isAdmin }
const options = (map: Record<string, string>) => Object.entries(map).map(([value, label]) => ({ value, label }))
const idOf = (rel: unknown) => (rel && typeof rel === 'object' && 'id' in rel ? rel.id : rel)

const giveReference = (prefix: string): CollectionBeforeChangeHook => ({ data, operation }) => {
  if (operation === 'create') data.reference = `${prefix}-${randomBytes(4).toString('hex').toUpperCase()}`
  return data
}

/**
 * Each active booking owns one numbered place in its area, day and window. The place is stored in a
 * unique column, so two people booking the last place at once can't both get it.
 */
const claimSlot: CollectionBeforeChangeHook = async ({ data, originalDoc, req, operation }) => {
  const next = { ...originalDoc, ...data }
  if (next.status === 'cancelled') return { ...data, slotKey: null }

  const areaId = idOf(next.area)
  const day = new Date(next.date).toISOString().slice(0, 10)
  const prefix = `${areaId}|${day}|${next.window}|`
  if (operation === 'update' && originalDoc.slotKey?.startsWith(prefix)) return { ...data, slotKey: originalDoc.slotKey }

  const area = await req.payload.findByID({ collection: 'areas', id: areaId as number, depth: 0, req })
  const { docs } = await req.payload.find({
    collection: 'bookings', where: { slotKey: { like: prefix } }, pagination: false, depth: 0, select: { slotKey: true }, req,
  })
  const taken = new Set(docs.map((d) => d.slotKey))
  for (let place = 1; place <= area.capacity; place++) {
    if (!taken.has(prefix + place)) return { ...data, slotKey: prefix + place }
  }
  throw new ValidationError({
    collection: 'bookings',
    errors: [{ path: 'window', message: 'That arrival window is full. Pick another, or raise the crews per window on the service area.' }],
  })
}

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  access,
  defaultSort: 'date',
  admin: { group: 'Work', useAsTitle: 'reference', defaultColumns: ['reference', 'date', 'window', 'service', 'area', 'name', 'status'], listSearchableFields: ['reference', 'name', 'email', 'phone', 'postcode'] },
  hooks: {
    beforeChange: [
      giveReference('RM'),
      ({ data, operation }) => (operation === 'create' ? { ...data, token: randomBytes(24).toString('base64url') } : data),
      claimSlot,
    ],
  },
  fields: [
    { type: 'row', fields: [
      { name: 'service', type: 'relationship', relationTo: 'services', required: true },
      { name: 'area', type: 'relationship', relationTo: 'areas', required: true },
    ] },
    { type: 'row', fields: [
      { name: 'date', type: 'date', required: true, index: true, admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'EEE d MMM yyyy' } } },
      { name: 'window', label: 'Arrival window', type: 'select', required: true, options: options(arrivalWindows) },
    ] },
    ...customerFields,
    { type: 'row', fields: [
      { name: 'address', type: 'text', required: true },
      { name: 'postcode', label: 'Postcode / ZIP', type: 'text', required: true },
    ] },
    { name: 'notes', label: 'Customer notes', type: 'textarea' },
    { name: 'internalNotes', type: 'textarea', admin: { description: 'Only staff can see this.' } },
    { name: 'status', type: 'select', required: true, defaultValue: 'new', index: true, admin: { position: 'sidebar', components: { Cell: '/components/admin/Status#StatusCell' } },
      options: options({ new: 'New', confirmed: 'Confirmed', 'in-progress': 'In progress', completed: 'Completed', cancelled: 'Cancelled' }) },
    { name: 'assignedTo', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    { name: 'quote', type: 'relationship', relationTo: 'quotes', admin: { position: 'sidebar' } },
    referenceField,
    { name: 'token', type: 'text', unique: true, index: true, admin: { hidden: true } },
    { name: 'slotKey', type: 'text', unique: true, index: true, admin: { hidden: true } },
  ],
}

export const Quotes: CollectionConfig = {
  slug: 'quotes',
  access,
  defaultSort: '-createdAt',
  admin: { group: 'Work', useAsTitle: 'reference', defaultColumns: ['reference', 'service', 'job', 'area', 'name', 'status', 'createdAt'], listSearchableFields: ['reference', 'name', 'email', 'phone'] },
  hooks: { beforeChange: [giveReference('RQ')] },
  fields: [
    { type: 'row', fields: [
      { name: 'service', type: 'relationship', relationTo: 'services', required: true },
      { name: 'area', type: 'relationship', relationTo: 'areas', required: true },
    ] },
    { type: 'row', fields: [
      { name: 'job', type: 'text', required: true },
      { name: 'urgency', type: 'select', required: true, options: options(urgencies) },
    ] },
    { type: 'row', fields: [
      { name: 'low', label: 'From', type: 'number', required: true },
      { name: 'high', label: 'To', type: 'number', required: true },
      { name: 'currency', type: 'text', required: true },
    ] },
    ...customerFields,
    { name: 'notes', type: 'textarea' },
    { name: 'status', type: 'select', required: true, defaultValue: 'new', index: true, admin: { position: 'sidebar', components: { Cell: '/components/admin/Status#StatusCell' } },
      options: options({ new: 'New', contacted: 'Contacted', booked: 'Booked', closed: 'Closed' }) },
    referenceField,
  ],
}

export const Messages: CollectionConfig = {
  slug: 'messages',
  access,
  defaultSort: '-createdAt',
  admin: { group: 'Work', useAsTitle: 'name', defaultColumns: ['name', 'topic', 'status', 'createdAt'] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'topic', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    { name: 'status', type: 'select', required: true, defaultValue: 'new', index: true, admin: { position: 'sidebar', components: { Cell: '/components/admin/Status#StatusCell' } },
      options: options({ new: 'New', replied: 'Replied', closed: 'Closed' }) },
  ],
}

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  access: { ...access, read: ({ req }) => (req.user ? true : { status: { equals: 'published' } }) },
  hooks: refreshSite,
  defaultSort: '-date',
  admin: { group: 'Work', useAsTitle: 'name', defaultColumns: ['name', 'rating', 'service', 'status', 'date'] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'text', label: 'Review', type: 'textarea', required: true },
    { type: 'row', fields: [
      { name: 'service', type: 'relationship', relationTo: 'services', required: true },
      { name: 'area', type: 'relationship', relationTo: 'areas', required: true },
    ] },
    { name: 'reply', label: 'Our reply', type: 'textarea' },
    { name: 'status', type: 'select', required: true, defaultValue: 'pending', index: true, admin: { position: 'sidebar', components: { Cell: '/components/admin/Status#StatusCell' }, description: 'Only published reviews appear on the website.' },
      options: options({ pending: 'Waiting for approval', published: 'Published', hidden: 'Hidden' }) },
    { name: 'featured', label: 'Show on homepage', type: 'checkbox', admin: { position: 'sidebar' } },
    { name: 'date', type: 'date', required: true, admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } },
  ],
}
