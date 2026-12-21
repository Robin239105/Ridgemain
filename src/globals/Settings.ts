import type { Field, GlobalConfig } from 'payload'
import { faqsField } from '../collections/fields'
import { refreshSiteGlobal } from '../collections/hooks'

const url = (name: string, label: string): Field => ({
  name, label, type: 'text',
  validate: (v: unknown) => !v || (typeof v === 'string' && /^https:\/\/\S+$/.test(v)) || 'Enter a full link starting with https://',
})
const image = (name: string, label: string): Field => ({ name, label, type: 'upload', relationTo: 'media' })

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  admin: { group: 'Website' },
  access: {
    // The notification address and similar stay private; pages read settings on the server.
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => req.user?.role === 'admin',
  },
  hooks: refreshSiteGlobal,
  fields: [{ type: 'tabs', tabs: [
    { label: 'Homepage', fields: [
      { name: 'heroTitle', type: 'text', required: true },
      { name: 'heroText', type: 'textarea', required: true },
      { name: 'announcement', type: 'text', admin: { description: 'Thin bar above the menu. Leave empty to hide it.' } },
      faqsField,
    ] },
    { label: 'Contact', fields: [
      { name: 'email', label: 'Public email', type: 'email', required: true },
      { name: 'notifyEmail', label: 'Send notifications to', type: 'email', admin: { description: 'New bookings, quotes, reviews and messages go here.' } },
      url('facebook', 'Facebook'), url('instagram', 'Instagram'), url('youtube', 'YouTube'),
    ] },
    { label: 'Booking and quotes', fields: [
      { name: 'horizonDays', label: 'How many days ahead customers can book', type: 'number', required: true, min: 1, max: 90, defaultValue: 21 },
      { name: 'closedWeekdays', label: 'Days closed for online booking', type: 'select', hasMany: true,
        options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((label, i) => ({ label, value: String(i) })) },
      { name: 'todaySurcharge', label: 'Same-day surcharge (%)', type: 'number', required: true, min: 0, max: 200, defaultValue: 35 },
    ] },
    { label: 'Photos', fields: [
      image('plumbingImage', 'Plumbing'), image('hvacImage', 'Heating and cooling'), image('roofingImage', 'Roofing'),
      image('aboutImage', 'About page, main'), image('workshopImage', 'About page, second'),
      image('emergencyImage', 'Emergency page'), image('contactImage', 'Contact page'), image('quoteImage', 'Quote page'),
    ] },
    { label: 'Demo', fields: [
      { name: 'demo', label: 'This is a demo website', type: 'checkbox', defaultValue: false, admin: { description: 'Shows a notice on every page and asks search engines not to list the site. Turn off for a real business.' } },
      { ...url('demoLink', 'Link for people who want a site like this'), admin: { description: 'Your portfolio, WhatsApp or booking link. Appears in the demo notice.' } } as Field,
    ] },
    { label: 'Analytics', fields: [
      { name: 'gaId', label: 'Google Analytics ID', type: 'text', admin: { description: 'Looks like G-ABC123. Loads only after a visitor accepts analytics cookies.' },
        validate: (v: unknown) => !v || (typeof v === 'string' && /^G-[A-Z0-9]+$/.test(v)) || 'Should look like G-ABC123.' },
    ] },
  ] }],
}
