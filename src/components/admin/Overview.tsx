import type { Payload, Where } from 'payload'
import { Status } from './Status'
import { addDays, arrivalWindows, formatDay } from '../../lib/schedule'

export async function Overview({ payload }: { payload: Payload }) {
  const today = new Date().toISOString().slice(0, 10)
  const upcoming: Where = { and: [
    { date: { greater_than_equal: `${today}T00:00:00.000Z` } },
    { date: { less_than: `${addDays(today, 7)}T00:00:00.000Z` } },
    { status: { not_in: ['cancelled', 'completed'] } },
  ] }
  const isNew: Where = { status: { equals: 'new' } }
  const [newBookings, quotes, messages, reviews, week] = await Promise.all([
    payload.count({ collection: 'bookings', where: isNew }),
    payload.count({ collection: 'quotes', where: isNew }),
    payload.count({ collection: 'messages', where: isNew }),
    payload.count({ collection: 'reviews', where: { status: { equals: 'pending' } } }),
    payload.find({ collection: 'bookings', where: upcoming, sort: ['date', 'window'], limit: 100, depth: 1 }),
  ])
  const counts = [
    ['Bookings to confirm', newBookings.totalDocs, 'bookings', 'new'],
    ['New quotes', quotes.totalDocs, 'quotes', 'new'],
    ['New messages', messages.totalDocs, 'messages', 'new'],
    ['Reviews to approve', reviews.totalDocs, 'reviews', 'pending'],
  ] as const
  const days = Map.groupBy(week.docs, (b) => b.date.slice(0, 10))

  return (
    <div className="rm-overview">
      <section>
        <h2>Needs attention</h2>
        <div className="rm-counts">
          {counts.map(([label, count, slug, status]) => (
            <a key={slug} href={`/admin/collections/${slug}?where[or][0][and][0][status][equals]=${status}`}><strong>{count}</strong>{label}</a>
          ))}
        </div>
      </section>
      <section>
        <h2>Next 7 days</h2>
        {week.docs.length === 0 && <p>No visits booked yet. New bookings from the website appear here.</p>}
        {[...days].map(([day, bookings]) => (
          <div className="rm-day" key={day}>
            <h3>{formatDay(day)}</h3>
            {bookings.map((b) => (
              <a key={b.id} href={`/admin/collections/bookings/${b.id}`}>
                <span>{arrivalWindows[b.window]}</span>
                <span>{typeof b.service === 'object' ? b.service?.title : ''}</span>
                <span>{b.name}</span>
                <span>{typeof b.area === 'object' ? b.area?.city : ''}</span>
                <span><Status value={b.status} label={b.status === 'in-progress' ? 'In progress' : b.status === 'confirmed' ? 'Confirmed' : 'New'} /></span>
              </a>
            ))}
          </div>
        ))}
      </section>
    </div>
  )
}
