import { randomBytes } from 'node:crypto'
import { existsSync, writeFileSync } from 'node:fs'

const template = `# Long random string. Signs admin sessions.
PAYLOAD_SECRET=${randomBytes(32).toString('hex')}
# The public address, once the site has its own domain. Vercel addresses are found automatically.
NEXT_PUBLIC_SITE_URL=

# First admin account, created by the seed script
SEED_ADMIN_EMAIL=${process.env.SEED_ADMIN_EMAIL || 'admin@ridgemain.test'}
SEED_ADMIN_PASSWORD=${process.env.SEED_ADMIN_PASSWORD || randomBytes(10).toString('hex')}

# Optional. Without these, emails are written to the server log and not sent.
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
`

if (process.env.VERCEL) {
  const missing = ['SEED_ADMIN_EMAIL', 'SEED_ADMIN_PASSWORD'].filter((name) => !process.env[name]?.trim())
  console.log(missing.length
    ? `ADMIN LOGIN: ${missing.join(' and ')} missing from this build. Set this in Vercel under Settings, Environment Variables, for Production, then redeploy.`
    : 'ADMIN LOGIN: using SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD from the Vercel settings.')
}

// Creates .env once, with fresh secrets. Never touches an existing file.
if (existsSync('.env')) {
  console.log('.env already exists, leaving it as it is.')
} else {
  writeFileSync('.env', template, { mode: 0o600 })
  console.log('Created .env. The first admin login is in SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD.')
}
