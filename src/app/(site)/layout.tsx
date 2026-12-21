import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { AreaProvider } from '@/components/Area'
import { Consent } from '@/components/Consent'
import { Footer } from '@/components/Footer'
import { Header, MobileBar } from '@/components/Header'
import { siteUrl } from '@/lib/site-url'
import { areaOption, getAreas, getServices, getSettings } from '@/lib/data'
import { archivo } from '@/lib/font'
import './globals.css'

const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Ridgemain: plumbing, heating, cooling and roofing', template: '%s | Ridgemain' },
  description: 'One local crew for plumbing, heating, cooling and roofing. Get an instant price range, book a two-hour arrival window, or call any hour.',
  openGraph: { siteName: 'Ridgemain', type: 'website' },
  twitter: { card: 'summary_large_image' },
}
export async function generateMetadata(): Promise<Metadata> {
  return (await getSettings()).demo ? { ...metadata, robots: { index: false, follow: false } } : metadata
}
export const viewport: Viewport = { themeColor: '#0b5b3e' }

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [areas, services, settings] = await Promise.all([getAreas(), getServices(), getSettings()])
  return (
    <html lang="en-GB" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 bg-white p-4 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
        <AreaProvider areas={areas.map(areaOption)}>
          {settings.demo && (
            <aside aria-label="Demo notice" className="bg-ink px-5 py-2.5 text-center text-[0.95rem] text-white">
              Demo website. Ridgemain isn’t a real company, so please don’t enter real personal details.
              {settings.demoLink && <> <a href={settings.demoLink} className="link whitespace-nowrap">Get a site like this</a></>}
            </aside>
          )}
          {settings.announcement && <p className="bg-main-deep px-5 py-2.5 text-center text-[0.95rem] text-white">{settings.announcement}</p>}
          <Header services={services.map(({ trade, slug, title }) => ({ trade, slug, title }))} />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
          <Consent gaId={settings.gaId} />
        </AreaProvider>
      </body>
    </html>
  )
}
