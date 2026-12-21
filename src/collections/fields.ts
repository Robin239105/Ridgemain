import type { Field } from 'payload'
import { trades } from '../lib/trades'

export const slugField: Field = {
  name: 'slug', type: 'text', required: true, unique: true, index: true,
  admin: { position: 'sidebar', description: 'The page address. Changing it breaks existing links.' },
  validate: (value: unknown) =>
    (typeof value === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) || 'Use lowercase letters, numbers and hyphens.',
}
export const activeField: Field = {
  name: 'active', label: 'Show on website', type: 'checkbox', defaultValue: true, index: true, admin: { position: 'sidebar' },
}
export const orderField: Field = {
  name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Lower numbers come first.' },
}
export const tradeField: Field = {
  name: 'trade', type: 'select', required: true, index: true, admin: { position: 'sidebar' },
  options: Object.entries(trades).map(([value, t]) => ({ value, label: t.name })),
}
export const list = (name: string, label: string): Field => ({
  name, label, type: 'array', labels: { singular: 'Item', plural: 'Items' },
  fields: [{ name: 'text', type: 'text', required: true }],
})
export const faqsField: Field = {
  name: 'faqs', label: 'Questions and answers', type: 'array', labels: { singular: 'Question', plural: 'Questions' },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
}
export const referenceField: Field = {
  name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar' },
}
export const customerFields: Field[] = [
  { type: 'row', fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'phone', type: 'text', required: true },
  ] },
  { name: 'email', type: 'email', required: true },
]
