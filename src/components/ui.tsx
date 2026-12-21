import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import { ChevronRight, Plus, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { populated, type Photo } from '@/lib/data'
import { siteUrl } from '@/lib/site-url'
import type { Review } from '@/payload-types'

export function Picture({ photo, sizes, className = '', priority, drift }: { photo: Photo | null; sizes: string; className?: string; priority?: boolean; drift?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-sky ${className}`}>
      {photo && <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={priority} className={`object-cover ${drift ? 'drift' : ''}`} style={{ objectPosition: photo.position }} />}
    </div>
  )
}

export function RichText({ data }: { data: ComponentProps<typeof LexicalRichText>['data'] | null | undefined }) {
  return data ? <div className="prose"><LexicalRichText data={data} /></div> : null
}

export function Crumbs({ trail }: { trail: [href: string, label: string][] }) {
  const all: [string, string][] = [['/', 'Home'], ...trail]
  return (
    <nav aria-label="Breadcrumb" className="text-[0.95rem]">
      <ol className="flex flex-wrap items-center gap-x-1">
        {all.map(([href, label], i) => (
          <li key={href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="size-4 opacity-60" />}
            {i === all.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href} className="py-1 hover:underline">{label}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: all.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteUrl + href })) }} />
    </nav>
  )
}

export function PageHead({ trail, title, lead, children, photo, photoOnPhones = true }: { trail: [string, string][]; title: string; lead?: string; children?: ReactNode; photo?: Photo | null; photoOnPhones?: boolean }) {
  return (
    <div className="bg-sky">
      <div className={`wrap grid gap-10 pt-8 ${photo ? 'lg:grid-cols-[1.1fr_1fr] lg:gap-16' : 'pb-14'}`}>
        <div className={photo ? `lg:pb-20 ${photoOnPhones ? '' : 'pb-10'}` : ''}>
          <Crumbs trail={trail} />
          <h1 className="h-page mt-8 max-w-[18ch] lg:mt-14">{title}</h1>
          {lead && <p className="lead mt-6 max-w-[56ch]">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {photo && <Picture photo={photo} priority sizes="(min-width: 64rem) 40rem, 100vw" className={`gable aspect-[5/4] lg:aspect-auto lg:min-h-[30rem] ${photoOnPhones ? '' : 'max-lg:hidden'}`} />}
      </div>
    </div>
  )
}

type Faq = { question: string; answer: string; id?: string | null }
export const faqSchema = (items: Faq[]) => ({ '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) })

/** Search engines allow one FAQ schema per page, so pages with several lists turn it off here and add their own. */
export function Faqs({ items, schema = true }: { items: Faq[] | null | undefined; schema?: boolean }) {
  if (!items?.length) return null
  return (
    <div className="border-b border-line">
      {items.map((f) => (
        <details key={f.question} className="group border-t border-line">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.question}<Plus aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-[65ch] pb-6 text-muted">{f.answer}</p>
        </details>
      ))}
      {schema && <JsonLd data={faqSchema(items)} />}
    </div>
  )
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className={`size-4.5 ${n <= rating ? 'fill-ochre text-ochre' : 'text-line'}`} />)}
    </span>
  )
}

export function ReviewItem({ review, large }: { review: Review; large?: boolean }) {
  return (
    <figure>
      <Stars rating={review.rating} />
      <blockquote className={`mt-3 ${large ? 'text-[clamp(1.4rem,2.4vw,2rem)] leading-snug font-semibold tracking-tight' : ''}`}><p>{review.text}</p></blockquote>
      <figcaption className="mt-4 text-[0.95rem]"><span className="font-semibold">{review.name}</span><span className="text-muted">, {populated(review.area)?.city}. {populated(review.service)?.title}</span></figcaption>
      {review.reply && <p className="mt-4 rounded-[10px] bg-sky p-4 text-[0.95rem]"><strong>Ridgemain replied:</strong> {review.reply}</p>}
    </figure>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
}
