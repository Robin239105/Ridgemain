'use client'
import { ChevronDown, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { tradeKeys, trades, type Trade } from '@/lib/trades'
import { AreaSelect, CallButton } from './Area'
import { Logo } from './Logo'

type MenuService = { trade: Trade; slug: string; title: string }
const links = [['/areas', 'Areas'], ['/work', 'Work'], ['/care-plans', 'Plans'], ['/reviews', 'Reviews'], ['/contact', 'Contact']] as const
/** Phones have room for the full list. On wider screens these are in the footer. */
const moreLinks = [['/guides', 'Guides'], ['/faq', 'Questions'], ['/about', 'About']] as const

function ServiceLists({ services, onPick }: { services: MenuService[]; onPick: () => void }) {
  return tradeKeys.map((trade) => (
    <div key={trade}>
      <Link href={`/services/${trade}`} onClick={onPick} className="link inline-block py-1 text-lg">{trades[trade].name}</Link>
      <ul className="mt-1">
        {services.filter((s) => s.trade === trade).map((s) => (
          <li key={s.slug}><Link href={`/services/${trade}/${s.slug}`} onClick={onPick} className="block py-1.5 hover:underline">{s.title}</Link></li>
        ))}
      </ul>
    </div>
  ))
}

export function Header({ services }: { services: MenuService[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeAll = () => { setOpen(false); dialog.current?.close() }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => !menu.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  const current = (href: string) => (pathname.startsWith(href) ? 'page' as const : undefined)
  const navItem = 'flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 font-semibold hover:bg-sky aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center gap-2">
        <Link href="/" onClick={closeAll} aria-label="Ridgemain home" className="mr-3 flex"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">
          <div ref={menu}>
            <button type="button" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen(!open)} className={`${navItem} gap-1`}>
              Services<ChevronDown aria-hidden className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            <div id="services-menu" hidden={!open} className="absolute inset-x-0 top-full border-y border-line bg-white shadow-[0_24px_40px_-24px_rgb(16_35_28/0.35)]">
              <div className="wrap grid grid-cols-[1fr_1fr_1fr_auto] gap-8 py-9">
                <ServiceLists services={services} onPick={closeAll} />
                <Link href="/services" onClick={closeAll} className="btn btn-line self-start">All services</Link>
              </div>
            </div>
          </div>
          {links.map(([href, label]) => <Link key={href} href={href} aria-current={current(href)} className={navItem}>{label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <AreaSelect id="header-area" className="max-sm:hidden" />
          <CallButton className="btn px-3 text-alarm hover:bg-alarm hover:text-white max-xl:hidden" />
          <Link href="/book" onClick={closeAll} className="btn btn-main min-h-11 gap-1 px-4 max-[23rem]:hidden">Book<span className="max-sm:sr-only">a visit</span></Link>
          <button type="button" aria-label="Open menu" onClick={() => dialog.current?.showModal()} className="grid size-11 place-items-center rounded-lg hover:bg-sky lg:hidden"><Menu aria-hidden /></button>
        </div>
      </div>
      <dialog ref={dialog} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink lg:hidden">
        <div className="wrap flex h-[4.5rem] items-center justify-between border-b border-line">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={closeAll} className="grid size-11 place-items-center rounded-lg hover:bg-sky"><X aria-hidden /></button>
        </div>
        <nav aria-label="Mobile" className="wrap grid gap-8 py-8">
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3"><ServiceLists services={services} onPick={closeAll} /></div>
          <ul className="border-t border-line pt-4">
            {([['/book', 'Book a visit'], ['/quote', 'Get a price'], ...links, ...moreLinks] as const).map(([href, label]) => (
              <li key={href}><Link href={href} onClick={closeAll} aria-current={current(href)} className="flex min-h-12 items-center text-xl font-semibold">{label}</Link></li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3"><AreaSelect id="menu-area" /><CallButton /></div>
        </nav>
      </dialog>
    </header>
  )
}

/** Always within thumb reach on phones. */
export function MobileBar() {
  const pathname = usePathname()
  const quoting = pathname === '/quote' || pathname === '/book'
  return (
    <div className="sticky bottom-0 z-30 flex gap-2 border-t border-line bg-white p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <CallButton label="Emergency call" className="btn btn-alarm flex-1 px-3" />
      {!quoting && <Link href="/quote" className="btn btn-main flex-1 px-3">Get a price</Link>}
    </div>
  )
}
