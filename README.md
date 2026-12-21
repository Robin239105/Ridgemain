# Ridgemain

Website, booking system and admin panel for a plumbing, HVAC and roofing company.
Next.js 16, React 19, Tailwind 4, Payload CMS 3 (admin panel), SQLite or Turso, Three.js and Motion.

## Run it

```bash
npm install
npm run setup   # creates .env with fresh secrets, builds the database, loads starter content
npm run dev
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin. The first login is in `.env` (`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`).

## Put it on Vercel

Vercel doesn't keep files between requests, so there the site uses Turso (the same SQLite, hosted) and Vercel Blob (photos).

1. Push this folder to a GitHub repository, then import it in Vercel. The first deploy stops with a message until step 2 and 3 are done.
2. In the Vercel project, open **Storage** and connect a **Turso** database and a **public Blob** store. They must provide `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` and `BLOB_READ_WRITE_TOKEN`.
3. Under **Settings, Environment Variables**, add:
   - `PAYLOAD_SECRET`: a new value from `openssl rand -hex 32`. Don't reuse the local one.
   - `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`: the first admin login. Pick a long password, the login page is public.
   - `NEXT_PUBLIC_SITE_URL`: only if you use your own domain.
4. Redeploy. Vercel runs the `vercel-build` script, which updates the database, loads the starter content the first time, then builds.

Give preview deployments their own database, or turn them off. Otherwise a preview build changes the live one.

## Demo mode

**Admin, Site settings, Demo** controls the notice at the top of every page and hides the site from search engines. Add your portfolio or WhatsApp link there and the notice shows "Get a site like this". Visitors' form entries are stored, so clear out Bookings, Quotes and Messages now and then.

## What lives where

| To change | Go to |
| --- | --- |
| Bookings, quotes, messages, review approval | Admin, Work |
| Finished jobs, care plans | Admin, Website |
| Services and prices, areas, phone numbers, crews per time slot, closed dates | Admin, Website |
| Homepage text, announcement bar, same-day surcharge, photos, social links, analytics ID | Admin, Site settings |
| Staff logins | Admin, Team members |
| Price and calendar rules | `src/lib/pricing.ts`, `src/lib/schedule.ts` |
| Colours and type | `src/app/(site)/globals.css` |
| Logo files | `public/brand` |

After changing a collection, run `npm run generate:types` and `npm run migrate:create`, then `npm run migrate`.

## Before going live

1. Turn off demo mode. Replace the demo phone numbers (reserved fictional ranges), prices, reviews, finished jobs and social links.
2. Replace the example company details in the legal pages and have them reviewed.
3. Set `NEXT_PUBLIC_SITE_URL` and the `SMTP_*` values in `.env`. Without SMTP, emails only appear in the server log.
4. Use Vercel as above, or a server with a persistent disk, where `ridgemain.db` and `media/` are files. Back up whichever you use.
5. Run behind a proxy that sets `X-Forwarded-For` itself, because the form rate limit relies on it (Vercel does). The limit is counted per server process, so on Vercel add a rate limit rule in the Firewall too.
