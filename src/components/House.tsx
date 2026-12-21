'use client'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { tradeKeys, trades, type Trade } from '@/lib/trades'

const HouseScene = dynamic(() => import('./HouseScene'), { ssr: false })

const captions: Record<Trade, string> = {
  plumbing: 'In from the street main, up the wall, out to every tap.',
  hvac: 'Drawn in outside, moved through ducts, let out room by room.',
  roofing: 'Tiles, battens and membrane. Each layer covers for the one above.',
}

/** No WebGL means the still picture stays. */
class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function House() {
  const [trade, setTrade] = useState<Trade>('plumbing')
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const reduce = useReducedMotion() ?? false
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [])

  return (
    <div>
      <div ref={box} className="relative h-[min(92vw,26rem)] lg:h-[34rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/house.webp" alt="Cutaway model of a house showing its water pipes, air ducts and roof layers" className={`absolute inset-0 size-full object-contain transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`} />
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`}>
          <Fallback><HouseScene trade={trade} still={reduce || paused} visible={visible} onReady={() => setReady(true)} /></Fallback>
        </div>
        {!reduce && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play animation' : 'Pause animation'} className="absolute right-0 bottom-2 grid size-11 place-items-center rounded-full bg-white/80 hover:bg-white">
            {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          </button>
        )}
      </div>
      <div role="group" aria-label="Show a system in the model" className="mt-3 grid grid-cols-3 gap-2">
        {tradeKeys.map((t) => (
          <button key={t} type="button" aria-pressed={t === trade} onClick={() => setTrade(t)}
            className="min-h-12 rounded-[10px] border-[1.5px] border-ink/25 px-2 font-bold hover:border-ink aria-pressed:border-main aria-pressed:bg-main aria-pressed:text-white">{trades[t].system}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-[3.2em]">{captions[trade]} <Link href={`/services/${trade}`} className="link whitespace-nowrap">{trades[trade].name}</Link></p>
    </div>
  )
}
