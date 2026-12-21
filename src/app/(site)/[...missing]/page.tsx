import { notFound } from 'next/navigation'
/** With two root layouts, unknown addresses need a route of their own to get the site's 404 page. */
export default function Missing() { notFound() }
