import type { CollectionConfig } from 'payload'
import { isAdmin, isStaff, liveOrStaff } from './access'
import { activeField, faqsField, list, orderField, slugField, tradeField } from './fields'
import { refreshSite } from './hooks'

const access: CollectionConfig['access'] = { read: liveOrStaff, create: isStaff, update: isStaff, delete: isAdmin }

export const Services: CollectionConfig = {
  slug: 'services',
  access,
  hooks: refreshSite,
  defaultSort: 'order',
  admin: { group: 'Website', useAsTitle: 'title', defaultColumns: ['title', 'trade', 'emergency', 'active', 'order'] },
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Page', fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'summary', type: 'textarea', required: true, maxLength: 160, admin: { description: 'One sentence, used in lists.' } },
        { name: 'intro', type: 'textarea', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'body', type: 'richText' },
      ] },
      { label: 'Prices', description: 'Prices in GBP. Each area’s price rate converts them to local prices.', fields: [
        { name: 'jobs', label: 'Job types', type: 'array', required: true, minRows: 1, labels: { singular: 'Job type', plural: 'Job types' }, fields: [
          { name: 'label', type: 'text', required: true },
          { type: 'row', fields: [
            { name: 'low', label: 'From (£)', type: 'number', required: true, min: 0 },
            { name: 'high', label: 'To (£)', type: 'number', required: true, min: 0,
              validate: (value: unknown, { siblingData }: { siblingData: { low?: number } }) =>
                (typeof value === 'number' && value >= (siblingData.low ?? 0)) || 'Must be at least the “from” price.' },
          ] },
        ] },
        { name: 'duration', type: 'text', required: true },
      ] },
      { label: 'Details', fields: [
        list('signs', 'Signs you need this'),
        list('included', 'What’s included'),
        { name: 'steps', label: 'How the visit goes', type: 'array', fields: [
          { name: 'title', type: 'text', required: true },
          { name: 'text', type: 'textarea', required: true },
        ] },
        faqsField,
      ] },
    ] },
    slugField, tradeField, activeField,
    { name: 'emergency', label: 'Available as an emergency', type: 'checkbox', admin: { position: 'sidebar' } },
    orderField,
  ],
}

export const Areas: CollectionConfig = {
  slug: 'areas',
  labels: { singular: 'Service area', plural: 'Service areas' },
  access,
  hooks: refreshSite,
  defaultSort: 'order',
  admin: { group: 'Website', useAsTitle: 'city', defaultColumns: ['city', 'country', 'phone', 'currency', 'active'] },
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Page', fields: [
        { type: 'row', fields: [
          { name: 'city', type: 'text', required: true },
          { name: 'country', type: 'text', required: true },
        ] },
        { name: 'intro', type: 'textarea', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'body', type: 'richText' },
        list('districts', 'Districts covered'),
        { name: 'localIssues', label: 'Common local problems', type: 'array', fields: [
          { ...tradeField, admin: {} } as typeof tradeField,
          { name: 'title', type: 'text', required: true },
          { name: 'text', type: 'textarea', required: true },
        ] },
      ] },
      { label: 'Phone, prices and hours', fields: [
        { name: 'phone', label: '24-hour phone number', type: 'text', required: true },
        { type: 'row', fields: [
          { name: 'currency', type: 'text', required: true, admin: { description: 'Three-letter code, e.g. GBP' },
            validate: (value: unknown) => (typeof value === 'string' && Intl.supportedValuesOf('currency').includes(value)) || 'Enter a valid currency code, such as GBP or AUD.' },
          { name: 'rate', label: 'Price rate', type: 'number', required: true, min: 0.01, defaultValue: 1, admin: { description: 'Local price for each £1 in the service prices.' } },
        ] },
        { name: 'timeZone', type: 'text', required: true, admin: { description: 'e.g. Europe/London' },
          validate: (value: unknown) => {
            try { new Intl.DateTimeFormat('en', { timeZone: String(value) }); return Boolean(value) || 'Required' } catch { return 'Enter a valid time zone, such as Europe/London.' }
          } },
        { name: 'capacity', label: 'Crews per arrival window', type: 'number', required: true, min: 0, defaultValue: 3, admin: { description: 'How many bookings each 2-hour window can take. 0 stops online booking here.' } },
        { name: 'closedDates', type: 'array', labels: { singular: 'Closed date', plural: 'Closed dates' }, fields: [
          { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
        ] },
      ] },
    ] },
    slugField, activeField, orderField,
  ],
}

export const Guides: CollectionConfig = {
  slug: 'guides',
  access,
  hooks: refreshSite,
  admin: { group: 'Website', useAsTitle: 'title', defaultColumns: ['title', 'trade', 'active'] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'body', type: 'richText', required: true },
    slugField, tradeField, activeField, orderField,
  ],
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Finished job', plural: 'Our work' },
  access,
  hooks: refreshSite,
  defaultSort: 'order',
  admin: { group: 'Website', useAsTitle: 'title', defaultColumns: ['title', 'service', 'area', 'active', 'order'] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [
      { name: 'service', type: 'relationship', relationTo: 'services', required: true },
      { name: 'area', type: 'relationship', relationTo: 'areas', required: true },
    ] },
    { name: 'duration', label: 'Time taken', type: 'text', required: true },
    { name: 'problem', label: 'The problem', type: 'textarea', required: true },
    { name: 'solution', label: 'What we did', type: 'textarea', required: true },
    activeField, orderField,
  ],
}

export const Plans: CollectionConfig = {
  slug: 'plans',
  labels: { singular: 'Care plan', plural: 'Care plans' },
  access,
  hooks: refreshSite,
  defaultSort: 'order',
  admin: { group: 'Website', useAsTitle: 'name', defaultColumns: ['name', 'price', 'active', 'order'] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'price', label: 'Monthly price (£)', type: 'number', required: true, min: 0, admin: { description: 'Each area’s price rate converts this to the local price.' } },
    list('included', 'What’s included'),
    activeField, orderField,
  ],
}

export const LegalPages: CollectionConfig = {
  slug: 'legal-pages',
  labels: { singular: 'Legal page', plural: 'Legal pages' },
  access,
  hooks: refreshSite,
  defaultSort: 'order',
  admin: { group: 'Website', useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'body', type: 'richText', required: true },
    slugField, activeField, orderField,
  ],
}
