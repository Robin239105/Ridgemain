import type { CollectionConfig } from 'payload'
import { isStaff } from './access'
import { refreshSite } from './hooks'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images' },
  admin: { group: 'Website', useAsTitle: 'alt', defaultColumns: ['filename', 'alt', 'credit'] },
  access: { read: () => true, create: isStaff, update: isStaff, delete: isStaff },
  hooks: refreshSite,
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    resizeOptions: { width: 2000, withoutEnlargement: true },
    adminThumbnail: 'thumb',
    imageSizes: [{ name: 'thumb', width: 320 }],
    focalPoint: true,
  },
  fields: [
    { name: 'alt', label: 'Description', type: 'text', required: true, admin: { description: 'What the photo shows. Read aloud to people who can’t see it.' } },
    { name: 'credit', type: 'text' },
    { name: 'sourceUrl', label: 'Source link', type: 'text' },
  ],
}
