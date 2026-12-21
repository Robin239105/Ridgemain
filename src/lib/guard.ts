import 'server-only'
import { headers } from 'next/headers'

const WINDOW_MS = 10 * 60 * 1000
const MAX = 8
const hits = new Map<string, number[]>()

/** Limits form posts per visitor. Kept in memory, so it covers one server process. */
export async function tooManyRequests() {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  const now = Date.now()
  for (const [key, times] of hits) if (now - times.at(-1)! > WINDOW_MS) hits.delete(key)
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX) return true
  hits.set(ip, [...recent, now])
  return false
}
