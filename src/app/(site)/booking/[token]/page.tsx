import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CallButton } from '@/components/Area'
import { CancelVisit } from '@/components/SmallForms'
import { cms, populated } from '@/lib/data'
import { arrivalWindows, canCancel, formatDay } from '@/lib/schedule'

export const metadata: Metadata = { title: 'Your booking', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

const headings = {
  new: ['You’re booked in', 'We’ve got your request and saved your arrival time.'],
  confirmed: ['Your visit is confirmed', 'The crew has your details.'],
  'in-progress': ['We’re on the job', 'Your visit is under way.'],
  completed: ['All done', 'This visit is finished. Thanks for having us.'],
  cancelled: ['This visit is cancelled', 'Your arrival time has been released. There’s nothing to pay.'],
} as const

export default async function BookingPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const { docs: [booking] } = await (await cms()).find({ collection: 'bookings', where: { token: { equals: token } }, limit: 1, depth: 1 })
  if (!booking) notFound()
  const area = populated(booking.area)
  const day = booking.date.slice(0, 10)
  const [title, text] = headings[booking.status]
  const cancellable = area && ['new', 'confirmed'].includes(booking.status) && canCancel(day, booking.window, area.timeZone)
  return (
    <div className="bg-sky"><div className="wrap section grid gap-12 lg:grid-cols-[1fr_26rem]">
      <div>
        <h1 className="h-page">{title}</h1><p className="lead mt-5 max-w-[50ch]">{text}</p>
        {cancellable && <p className="mt-5 max-w-[50ch]">Save this page. It’s your private link to check or cancel the visit.</p>}
        <div className="mt-8 flex flex-wrap gap-3">{area && <CallButton slug={area.slug} className="btn btn-main" />}{cancellable && <CancelVisit token={token} />}</div>
      </div>
      <dl className="grid gap-5 rounded-2xl bg-white p-7 [&_dd]:text-lg [&_dd]:font-semibold [&_dt]:text-muted">
        <div><dt>Reference</dt><dd>{booking.reference}</dd></div>
        <div><dt>Service</dt><dd>{populated(booking.service)?.title}</dd></div>
        <div><dt>Arrival</dt><dd>{formatDay(day)}<br />{arrivalWindows[booking.window]}</dd></div>
        <div><dt>Address</dt><dd>{booking.address}, {booking.postcode}{area && `, ${area.city}`}</dd></div>
      </dl>
    </div></div>
  )
}
