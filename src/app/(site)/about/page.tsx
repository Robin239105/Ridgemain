import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectItem } from '@/components/ProjectItem'
import { PageHead, Picture } from '@/components/ui'
import { getAreas, getProjects, getSettings, photo } from '@/lib/data'

export const metadata: Metadata = { title: 'About', description: 'Why Ridgemain puts plumbers, heating engineers and roofers on one crew.', alternates: { canonical: '/about' } }
const promises = [
  ['We price before we touch anything', 'You see a range online and a fixed figure on site. If we open something up and the job changes, we stop and talk to you first.'],
  ['We show you the fault', 'You get photos from the loft, the roof or behind the panel, so you’re not taking our word for it.'],
  ['We’d rather repair', 'If a part will do, we fit the part. If replacing makes more sense, we explain why and what it costs over time.'],
  ['We clear up', 'Dust sheets down, waste taken away, water and heating tested before we leave.'],
] as const
export default async function About() {
  const [settings, projects, areas] = await Promise.all([getSettings(), getProjects(), getAreas()])
  return (
    <>
      <PageHead trail={[['/about', 'About']]} title="One crew, because a house is one thing" lead="A damp patch on the ceiling could be a pipe, a blocked condensate drain or a slipped tile. Calling the wrong trade costs you a day and a call-out fee. So we put all three on the same crew." photo={photo(settings.aboutImage)} />
      <section className="section wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Picture photo={photo(settings.workshopImage)} sizes="(min-width: 64rem) 50vw, 100vw" className="aspect-[4/3] rounded-2xl" />
        <div className="prose"><h2 className="h-section">Where the name comes from</h2><p>The ridge is the highest line on your roof. The main is the pipe that brings water in from the street. Everything that keeps a home warm, dry and working sits somewhere between the two, and that’s the part we look after.</p><p>We work as local crews. The people who answer in Manchester know Manchester’s slate, and the Austin crew knows what a Texas August does to an air conditioner.</p></div>
      </section>
      <section className="section bg-sky"><div className="wrap"><h2 className="h-section">How we work</h2><dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">{promises.map(([t, d]) => <div key={t} className="border-t-4 border-main pt-5"><dt className="text-xl font-bold">{t}</dt><dd className="mt-2 text-muted">{d}</dd></div>)}</dl><Link href="/book" className="btn btn-main mt-12">Book a visit</Link></div></section>
      {projects.length > 0 && <section className="section wrap"><h2 className="h-section">Jobs we’ve finished</h2><div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">{projects.slice(-3).map((p) => <ProjectItem key={p.id} project={p} brief />)}</div><Link href="/work" className="link mt-10 inline-block">See all our work</Link></section>}
      <section className="wrap pb-[clamp(4rem,9vw,7.5rem)]"><h2 className="h-section">Where we work</h2><ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xl">{areas.map((a) => <li key={a.id}><Link href={`/areas/${a.slug}`} className="link inline-block py-1.5">{a.city}</Link></li>)}</ul></section>
    </>
  )
}
