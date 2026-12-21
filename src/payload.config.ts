import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Areas, Guides, LegalPages, Plans, Projects, Services } from './collections/content'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { Bookings, Messages, Quotes, Reviews } from './collections/work'
import { Settings } from './globals/Settings'
import { databaseFile } from './lib/database-file'

const dirname = path.dirname(fileURLToPath(import.meta.url))
// A hosted demo without its own variables uses the .env its build created.
if (!process.env.PAYLOAD_SECRET && existsSync('.env')) process.loadEnvFile('.env')
const { PAYLOAD_SECRET, DATABASE_URL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env
if (!PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET is missing. Run `npm run setup`, or set it in your hosting settings.')

export default buildConfig({
  secret: PAYLOAD_SECRET,
  sharp,
  editor: lexicalEditor(),
  db: sqliteAdapter({
    // Vercel always uses the file its build made, even if a local DATABASE_URL was pasted into its settings.
    client: { url: (!process.env.VERCEL && DATABASE_URL) || databaseFile() },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Lets pages read while a booking is being written, and makes writers queue instead of failing.
    // Off on Vercel, where the build has to leave everything in one file.
    wal: !process.env.VERCEL,
    busyTimeout: 5000,
    // Migrations are the only way the schema changes, in development too.
    push: false,
  }),
  ...(SMTP_HOST && SMTP_FROM
    ? { email: nodemailerAdapter({
        defaultFromName: 'Ridgemain', defaultFromAddress: SMTP_FROM,
        transportOptions: { host: SMTP_HOST, port: Number(SMTP_PORT || 587), auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined },
      }) }
    : {}),
  collections: [Bookings, Quotes, Messages, Reviews, Services, Areas, Guides, Projects, Plans, LegalPages, Media, Users],
  globals: [Settings],
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  admin: {
    user: 'users',
    theme: 'light',
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' · Ridgemain admin', icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/mark.svg' }] },
    components: {
      beforeDashboard: ['/components/admin/Overview#Overview'],
      graphics: { Logo: '/components/admin/Brand#AdminLogo', Icon: '/components/admin/Brand#AdminIcon' },
      beforeLogin: ['/components/admin/Brand#LoginIntro', '/components/admin/ShowPassword#ShowPassword'],
      beforeNavLinks: ['/components/admin/Brand#NavBrand'],
      afterNavLinks: ['/components/admin/Brand#ViewSite'],
    },
  },
})
