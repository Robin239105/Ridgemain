import { siFacebook, siInstagram, siYoutube } from 'simple-icons'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { getAreas, getLegalPages, getServices, getSettings, servicePath } from '@/lib/data'
import { tradeKeys, trades } from '@/lib/trades'
import { CallButton } from './Area'
import { CookieSettingsButton } from './Consent'
import { Logo } from './Logo'

const company = [['/work', 'Our work'], ['/care-plans', 'Care plans'], ['/reviews', 'Reviews'], ['/guides', 'Guides'], ['/faq', 'Questions'], ['/about', 'About'], ['/contact', 'Contact']] as const

const Col = ({ title, href, children }: { title: string; href?: string; children: ReactNode }) => (
  <div>
    <h2 className="text-lg">{href ? <Link href={href} className="hover:underline">{title}</Link> : title}</h2>
    <ul className="mt-3 text-white/80 [&_a]:inline-block [&_a]:py-1.5 [&_a]:hover:text-white [&_a]:hover:underline">{children}</ul>
  </div>
)

export async function Footer() {
  const [settings, services, areas, legal] = await Promise.all([getSettings(), getServices(), getAreas(), getLegalPages()])
  const social = [[settings.facebook, siFacebook], [settings.instagram, siInstagram], [settings.youtube, siYoutube]] as const
  return (
    <footer className="bg-main-deep text-white">
      <div className="wrap">
        <div className="grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <Logo />
            <p className="mt-4 max-w-[46ch] text-lg text-white/80">Plumbing, heating, cooling and roofing from one local crew.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CallButton className="btn btn-white" />
            <Link href="/book" className="btn border-white/50 hover:bg-white hover:text-main-deep">Book a visit</Link>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/20 py-14 md:grid-cols-3 lg:grid-cols-5">
          {tradeKeys.map((t) => (
            <Col key={t} title={trades[t].name} href={`/services/${t}`}>{services.filter((s) => s.trade === t).map((s) => <li key={s.id}><Link href={servicePath(s)}>{s.title}</Link></li>)}</Col>
          ))}
          <Col title="Areas" href="/areas">{areas.map((a) => <li key={a.id}><Link href={`/areas/${a.slug}`}>{a.city}</Link></li>)}</Col>
          <Col title="Company">{company.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</Col>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-white/20 py-6">
          <ul className="flex flex-wrap gap-x-6 text-[0.95rem] text-white/80 [&_a]:inline-block [&_a]:py-1.5 [&_a]:hover:text-white [&_a]:hover:underline">
            {legal.map((l) => <li key={l.id}><Link href={`/legal/${l.slug}`}>{l.title}</Link></li>)}
            <li><CookieSettingsButton className="py-1.5 hover:text-white hover:underline" /></li>
          </ul>
          <ul className="flex gap-2">
            {social.map(([href, icon]) => href && (
              <li key={icon.slug}><a href={href} target="_blank" rel="noreferrer" aria-label={`Ridgemain on ${icon.title}`} className="grid size-11 place-items-center rounded-full border border-white/40 hover:bg-white hover:text-main-deep">
                <svg viewBox="0 0 24 24" className="size-4.5 fill-current" aria-hidden><path d={icon.path} /></svg>
              </a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bg-black/20">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1 py-5 text-[0.95rem]">
          <p>© {new Date().getFullYear()} Ridgemain. All rights reserved.</p>
          <p>Developed by <a href="https://alaminrobin.com" target="_blank" rel="noopener" className="link">Al Amin Robin</a></p>
        </div>
      </div>
    </footer>
  )
}
