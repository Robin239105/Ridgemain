import { accessSync, chmodSync, constants, copyFileSync, existsSync, renameSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

/**
 * Where the database lives. Hosts like Vercel make the project folder read-only, so there each server
 * works on its own temporary copy: visitors can try every form, and nothing they enter is kept.
 */
export function databaseFile() {
  const original = path.join(process.cwd(), 'ridgemain.db')
  if (!existsSync(original)) return `file:${original}`
  try {
    accessSync(original, constants.W_OK)
    return `file:${original}`
  } catch {
    const copy = path.join(tmpdir(), 'ridgemain.db')
    if (!existsSync(copy)) {
      // Renaming is atomic, so nobody opens a half-written copy.
      const partial = `${copy}.${process.pid}.${Date.now()}`
      copyFileSync(original, partial)
      // The copy inherits the original's read-only mode.
      chmodSync(partial, 0o600)
      renameSync(partial, copy)
    }
    return `file:${copy}`
  }
}
