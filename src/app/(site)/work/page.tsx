import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectItem } from '@/components/ProjectItem'
import { PageHead } from '@/components/ui'
import { getProjects } from '@/lib/data'

export const metadata: Metadata = { title: 'Our work', description: 'Recent plumbing, heating, cooling and roofing jobs: what was wrong, and what we did about it.', alternates: { canonical: '/work' } }
export default async function Work() {
  const projects = await getProjects()
  return (
    <>
      <PageHead trail={[['/work', 'Our work']]} title="Jobs we’ve finished" lead="What was wrong, what we did about it and how long it took." />
      <section className="section wrap">
        <h2 className="sr-only">Recent jobs</h2>
        {projects.length ? <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">{projects.map((p) => <ProjectItem key={p.id} project={p} />)}</div> : <p>We’re adding photos of recent jobs. Check back soon.</p>}
      </section>
      <section className="section bg-sky"><div className="wrap">
        <h2 className="h-section">Got something similar?</h2>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/quote" className="btn btn-main">See my price</Link><Link href="/book" className="btn btn-line">Book a visit</Link></div>
      </div></section>
    </>
  )
}
