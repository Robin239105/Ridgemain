import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BookingForm } from '@/components/BookingForm'
import { PageHead } from '@/components/ui'
import { getServices, serviceOption } from '@/lib/data'

export const metadata: Metadata = { title: 'Book a visit', description: 'Choose a day and a two-hour arrival window with your local Ridgemain crew.', alternates: { canonical: '/book' } }
export default async function Book() {
  const services = await getServices()
  return (
    <>
      <PageHead trail={[['/book', 'Book a visit']]} title="Pick a time that suits you" lead="You choose a two-hour window and we arrive inside it. Online booking starts from tomorrow." />
      <div className="section wrap"><Suspense><BookingForm services={services.map(serviceOption)} /></Suspense></div>
    </>
  )
}
