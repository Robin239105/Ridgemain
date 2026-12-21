# Ridgemain

Website, booking system and admin panel for a plumbing, HVAC and roofing company.
Next.js 16, React 19, Tailwind 4, Payload CMS 3 (admin panel), SQLite, Three.js and Motion.

## Run it

```bash
npm install
npm run setup   # creates .env with fresh secrets, builds the database, loads starter content
npm run dev
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin. The first login is in `.env` (`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`).

## Put it on Vercel

Import the repository in Vercel and press **Deploy**. No database, storage or settings are needed: the build makes the database and photos from the files in this repository.

The hosted copy is for showing. Forms and admin edits work, but they're temporary and can disappear at any moment. To change the site for good, edit the files in `src/seed/content`, push, and Vercel rebuilds it.

To open the admin panel on the hosted site, add `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` under **Settings, Environment Variables**, redeploy, then go to `/admin`. Without them the login gets a random password.

## Demo mode

**Admin, Site settings, Demo** controls the notice at the top of every page, its "Get a site like this" link, and whether search engines may list the site.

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
4. Use a server with a persistent disk, not Vercel: `ridgemain.db` and `media/` are files. Back both up.
5. Run behind a proxy that sets `X-Forwarded-For` itself, because the form rate limit relies on it.
