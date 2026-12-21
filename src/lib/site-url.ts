/** The site's public address. On Vercel it falls back to the project's production domain. */
const { NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env
export const siteUrl = NEXT_PUBLIC_SITE_URL || (VERCEL_PROJECT_PRODUCTION_URL ? `https://${VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
