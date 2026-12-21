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

The hosted admin panel at `/admin` uses the same login as your computer. To change it: change the password in the local admin under Team members, run `npm run save-login`, and push. Only a hash of the password is stored here, so always use a long random one.

## Search engines

The site asks search engines not to list it. Change that in **Admin, Site settings, Search engines**.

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

1. Turn off **Hide this site from search engines**. Replace the phone numbers (reserved fictional ranges), prices, reviews, finished jobs and social links.
2. Add the company details to the legal pages and have them reviewed.
3. Set `NEXT_PUBLIC_SITE_URL` and the `SMTP_*` values in `.env`. Without SMTP, emails only appear in the server log.
4. Use a server with a persistent disk, not Vercel: `ridgemain.db` and `media/` are files. Back both up.
5. Run behind a proxy that sets `X-Forwarded-For` itself, because the form rate limit relies on it.
