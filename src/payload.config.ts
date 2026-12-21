import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Areas, Guides, LegalPages, Plans, Projects, Services } from './collections/content'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { Bookings, Messages, Quotes, Reviews } from './collections/work'
import { Settings } from './globals/Settings'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const { PAYLOAD_SECRET, DATABASE_URL, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, BLOB_READ_WRITE_TOKEN, VERCEL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env
if (!PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET is missing. Run `npm run setup`, or set it in your hosting settings.')
// Vercel wipes local files between requests, so a file database there would silently lose bookings.
if (VERCEL && !(TURSO_DATABASE_URL && TURSO_AUTH_TOKEN)) throw new Error('Connect a Turso database to this Vercel project (TURSO_DATABASE_URL and TURSO_AUTH_TOKEN). See README.md.')
if (VERCEL && !BLOB_READ_WRITE_TOKEN) throw new Error('Connect a public Vercel Blob store to this project (BLOB_READ_WRITE_TOKEN). See README.md.')

const databaseUrl = TURSO_DATABASE_URL || DATABASE_URL || 'file:./ridgemain.db'
const isFile = databaseUrl.startsWith('file:')

export default buildConfig({
  secret: PAYLOAD_SECRET,
  sharp,
  editor: lexicalEditor(),
  db: sqliteAdapter({
    client: { url: databaseUrl, authToken: TURSO_AUTH_TOKEN },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Local file only. Lets pages read while a booking is being written, and makes writers queue instead of failing.
    wal: isFile,
    busyTimeout: isFile ? 5000 : 0,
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
  // Photos go to Vercel Blob when its token is set, and to ./media otherwise.
  plugins: [vercelBlobStorage({ collections: { media: true }, token: BLOB_READ_WRITE_TOKEN, clientUploads: true, alwaysInsertFields: true })],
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
      beforeLogin: ['/components/admin/Brand#LoginIntro'],
      beforeNavLinks: ['/components/admin/Brand#NavBrand'],
      afterNavLinks: ['/components/admin/Brand#ViewSite'],
    },
  },
})
