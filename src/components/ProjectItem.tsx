import Link from 'next/link'
import { photo, populated, servicePath } from '@/lib/data'
import type { Project } from '@/payload-types'
import { Picture } from './ui'

export function ProjectItem({ project, brief }: { project: Project; brief?: boolean }) {
  const service = populated(project.service)
  return (
    <article>
      <Picture photo={photo(project.image)} sizes={brief ? '(min-width: 48rem) 33vw, 100vw' : '(min-width: 48rem) 50vw, 100vw'} className="aspect-[4/3] rounded-xl" />
      <h3 className={`mt-5 ${brief ? 'text-xl' : 'text-2xl'}`}>{project.title}</h3>
      <p className="mt-2 text-[0.95rem] text-muted">{populated(project.area)?.city}, {project.duration.toLowerCase()}</p>
      {!brief && (
        <>
          <p className="mt-4"><strong>The problem:</strong> {project.problem}</p>
          <p className="mt-3"><strong>What we did:</strong> {project.solution}</p>
          {service?.active && <Link href={servicePath(service)} className="link mt-4 inline-block">{service.title}</Link>}
        </>
      )}
    </article>
  )
}
