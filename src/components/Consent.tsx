'use client'
import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useState } from 'react'
import { useStore, writeStore } from '@/lib/store'

const KEY = 'ridgemain.consent'
const OPEN = 'ridgemain:cookie-settings'

export function CookieSettingsButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN))}>Cookie settings</button>
}

export function Consent({ gaId }: { gaId?: string | null }) {
  const saved = useStore(KEY)
  const [reopened, setReopened] = useState(false)
  useEffect(() => {
    const show = () => setReopened(true)
    window.addEventListener(OPEN, show)
    return () => window.removeEventListener(OPEN, show)
  }, [])

  function choose(choice: 'all' | 'essential') {
    const withdrawing = saved === 'all' && choice === 'essential'
    writeStore(KEY, choice)
    setReopened(false)
    if (withdrawing) {
      // Remove what analytics stored and reload so its script is gone from the page too.
      const domains = ['', ...location.hostname.split('.').map((_, i, p) => `; domain=.${p.slice(i).join('.')}`)]
      for (const c of document.cookie.split('; ')) {
        const name = c.split('=')[0]
        if (name.startsWith('_ga')) for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d}`
      }
      location.reload()
    }
  }

  return (
    <>
      {gaId && saved === 'all' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
          <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}')`}</Script>
        </>
      )}
      {(saved === null || reopened) && (
        <section aria-label="Cookie choices" className="fixed inset-x-3 bottom-[5.5rem] z-50 rounded-2xl bg-main-deep ring-1 ring-white/40 p-5 text-white shadow-2xl sm:right-auto sm:left-5 sm:max-w-md md:bottom-5">
          <h2 className="text-lg">Can we count visits?</h2>
          <p className="mt-2 text-[0.95rem] leading-normal">
            Analytics cookies tell us which pages people use. They stay off unless you accept. Essential storage remembers this choice and your city. <Link href="/legal/cookies" className="link">Cookie policy</Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => choose('essential')} className="btn btn-white min-h-11 px-3">Essential only</button>
            <button type="button" onClick={() => choose('all')} className="btn btn-white min-h-11 px-3">Accept all</button>
          </div>
          {reopened && saved && <p className="mt-3 text-sm">Current choice: {saved === 'all' ? 'all cookies accepted' : 'essential only'}.</p>}
        </section>
      )}
    </>
  )
}
