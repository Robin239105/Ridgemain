'use client'
import { useSyncExternalStore } from 'react'

const EVENT = 'ridgemain:storage'

export function writeStore(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* storage blocked: the choice lasts for this page only */ }
  window.dispatchEvent(new Event(EVENT))
}

/** Reads a localStorage key. `undefined` while rendering on the server, `null` when nothing is saved. */
export function useStore(key: string): string | null | undefined {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener(EVENT, notify)
      window.addEventListener('storage', notify)
      return () => { window.removeEventListener(EVENT, notify); window.removeEventListener('storage', notify) }
    },
    () => { try { return localStorage.getItem(key) } catch { return null } },
    () => undefined,
  )
}
