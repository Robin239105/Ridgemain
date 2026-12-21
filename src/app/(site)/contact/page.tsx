import type { Metadata } from 'next'
import { CallButton } from '@/components/Area'
import { ContactForm } from '@/components/SmallForms'
import { PageHead } from '@/components/ui'
import { getAreas, getSettings, photo } from '@/lib/data'

export const metadata: Metadata = { title: 'Contact', description: 'Call your local Ridgemain crew or send a message.', alternates: { canonical: '/contact' } }
export default async function Contact() {
  const [areas, settings] = await Promise.all([getAreas(), getSettings()])
  return (
    <>
      <PageHead trail={[['/contact', 'Contact']]} title="Talk to us" lead="For anything urgent, call. For everything else, a message is fine." photo={photo(settings.contactImage)}><CallButton /></PageHead>
      <div className="section wrap grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <section><h2 className="h-section mb-8">Send a message</h2><ContactForm /></section>
        <section><h2 className="text-2xl">Phone lines</h2><ul className="mt-4">{areas.map((a) => <li key={a.id} className="border-t border-line py-4"><span className="block font-semibold">{a.city}</span><CallButton slug={a.slug} className="link inline-flex items-center gap-2 py-1 tabular-nums" /></li>)}</ul><h2 className="mt-8 text-2xl">Email</h2><p className="mt-2"><a className="link" href={`mailto:${settings.email}`}>{settings.email}</a></p></section>
      </div>
    </>
  )
}
