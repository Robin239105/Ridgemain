import type { Metadata } from 'next'
import { ReviewForm } from '@/components/SmallForms'
import { PageHead, ReviewItem } from '@/components/ui'
import { getReviews, getServices } from '@/lib/data'

export const metadata: Metadata = { title: 'Reviews', description: 'What customers say about Ridgemain plumbing, heating, cooling and roofing visits.', alternates: { canonical: '/reviews' } }
export default async function Reviews() {
  const [reviews, services] = await Promise.all([getReviews(), getServices()])
  return (
    <>
      <PageHead trail={[['/reviews', 'Reviews']]} title="How our visits went" lead="We publish the good and the grumbles. We check each review for abuse and private details before it goes up."><a href="#write" className="btn btn-main">Write a review</a></PageHead>
      <div className="section wrap gap-12 md:columns-2 lg:columns-3">{reviews.length ? reviews.map((r) => <div key={r.id} className="mb-12 break-inside-avoid border-t border-line pt-6"><ReviewItem review={r} /></div>) : <p>No reviews yet. Yours could be the first.</p>}</div>
      <section id="write" className="bg-sky"><div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.6fr]"><h2 className="h-section">Had a visit from us?</h2><ReviewForm services={services.map(({ id, title }) => ({ id, title }))} /></div></section>
    </>
  )
}
