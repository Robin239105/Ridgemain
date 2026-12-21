import { siFacebook, siInstagram, siYoutube } from 'simple-icons'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { getAreas, getLegalPages, getServices, getSettings, servicePath } from '@/lib/data'
import { CallButton } from './Area'
import { CookieSettingsButton } from './Consent'
import { Logo } from './Logo'

const Col = ({ title, children }: { title: string; children: ReactNode }) => (
  <div><h2 className="text-base">{title}</h2><ul className="mt-3 [&_a]:inline-block [&_a]:py-1.5 [&_a]:hover:underline">{children}</ul></div>
)

export async function Footer() {
  const [settings, services, areas, legal] = await Promise.all([getSettings(), getServices(), getAreas(), getLegalPages()])
  const social = [[settings.facebook, siFacebook], [settings.instagram, siInstagram], [settings.youtube, siYoutube]] as const
  return (
    <footer className="bg-main-deep text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_2.7fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[34ch]">Plumbing, heating, cooling and roofing from local crews in {areas.length} {areas.length === 1 ? 'city' : 'cities'}.</p>
          <CallButton className="btn btn-white mt-6" />
          <p className="mt-4"><a className="link" href={`mailto:${settings.email}`}>{settings.email}</a></p>
          <ul className="mt-6 flex gap-2">
            {social.map(([href, icon]) => href && (
              <li key={icon.slug}><a href={href} target="_blank" rel="noreferrer" aria-label={`Ridgemain on ${icon.title}`} className="grid size-11 place-items-center rounded-full border border-white/40 hover:bg-white hover:text-main-deep">
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden><path d={icon.path} /></svg>
              </a></li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <Col title="Services">{services.map((s) => <li key={s.id}><Link href={servicePath(s)}>{s.title}</Link></li>)}</Col>
          <Col title="Areas">{areas.map((a) => <li key={a.id}><Link href={`/areas/${a.slug}`}>{a.city}</Link></li>)}</Col>
          <Col title="Ridgemain">
            {[['/quote', 'Get a price'], ['/book', 'Book a visit'], ['/emergency', 'Emergencies'], ['/work', 'Our work'], ['/care-plans', 'Care plans'], ['/reviews', 'Reviews'], ['/guides', 'Guides'], ['/faq', 'Questions'], ['/about', 'About'], ['/contact', 'Contact']].map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}
          </Col>
          <Col title="Legal">
            {legal.map((l) => <li key={l.id}><Link href={`/legal/${l.slug}`}>{l.title}</Link></li>)}
            <li><CookieSettingsButton className="py-1.5 text-left hover:underline" /></li>
          </Col>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-white/20 py-6 text-[0.95rem]">
        <p>© {new Date().getFullYear()} Ridgemain</p><Link href="/admin" prefetch={false} className="hover:underline">Staff sign in</Link>
      </div>
    </footer>
  )
}
