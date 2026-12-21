import type { Metadata } from 'next'
import { Suspense } from 'react'
import { QuoteForm } from '@/components/QuoteForm'
import { PageHead } from '@/components/ui'
import { getServices, getSettings, photo, serviceOption } from '@/lib/data'

export const metadata: Metadata = { title: 'Instant price', description: 'Answer four questions and see a price range for your job straight away. No contact details needed.', alternates: { canonical: '/quote' } }
export default async function Quote() {
  const [services, settings] = await Promise.all([getServices(), getSettings()])
  return (
    <>
      <PageHead trail={[['/quote', 'Get a price']]} title="See your price now" lead="The range updates as you choose. You only leave your details if you want us to follow up." photo={photo(settings.quoteImage)} photoOnPhones={false} />
      <div className="section wrap"><Suspense><QuoteForm services={services.map(serviceOption)} todaySurcharge={settings.todaySurcharge} /></Suspense></div>
    </>
  )
}
