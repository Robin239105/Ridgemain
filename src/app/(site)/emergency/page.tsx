import type { Metadata } from 'next'
import Link from 'next/link'
import { AreaName, AreaSelect, CallButton } from '@/components/Area'
import { Picture } from '@/components/ui'
import { getAreas, getSettings, photo } from '@/lib/data'

export const metadata: Metadata = { title: '24-hour emergency line', description: 'Burst pipe, no heating or a roof letting water in. Call your local Ridgemain line at any hour.', alternates: { canonical: '/emergency' } }
const advice = [
  ['Burst or leaking pipe', ['Turn the stop tap clockwise until the water stops.', 'Open the cold taps to drain what’s left in the pipes.', 'If water is near sockets or lights, switch off the power at the main board, but only if you can reach it with dry hands and dry feet.']],
  ['No heating or hot water', ['Check the thermostat, the timer and that the power is on.', 'If the pressure gauge reads low, note the number and tell us.', 'Gather everyone in one room and close the doors.']],
  ['Water through the ceiling', ['Move people and belongings out from under it.', 'Put a bucket under the drip. Stay clear if the ceiling is bulging.', 'Keep off the roof. Wet tiles are dangerous even for roofers.']],
] as const

export default async function Emergency() {
  const [areas, settings] = await Promise.all([getAreas(), getSettings()])
  return (
    <>
      <section className="bg-alarm text-white"><div className="wrap grid gap-10 pt-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="lg:pb-20">
          <h1 className="h-page max-w-[14ch]">Call now, any hour</h1>
          <p className="mt-5 max-w-[46ch] text-lg">Tell us what’s happening and your address. We’ll talk you through making it safe while someone gets ready to come.</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-2 text-lg">Your line: <AreaSelect id="emergency-area" /></p>
          <CallButton className="btn btn-white mt-3 min-h-18 px-7 text-[clamp(1.4rem,3vw,2rem)] font-bold tabular-nums" />
        </div>
        <Picture photo={photo(settings.emergencyImage)} priority sizes="(min-width: 64rem) 36rem, 100vw" className="gable aspect-[5/4] lg:aspect-auto" />
      </div></section>
      <section className="border-b border-line bg-[#fff6e0]"><p className="wrap py-6 text-lg"><strong>Smell gas?</strong> Don’t call us first. Open the windows, leave the building, then ring your local gas emergency number from outside. Don’t touch light switches.</p></section>
      <section className="section wrap"><h2 className="h-section">While you wait</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-3">{advice.map(([title, steps]) => <div key={title}><h3 className="text-xl">{title}</h3><ol className="mt-4 grid list-decimal gap-3 pl-5 marker:font-bold marker:text-alarm">{steps.map((s) => <li key={s}>{s}</li>)}</ol></div>)}</div>
        <Link href="/guides/burst-pipe" className="link mt-10 inline-block">Read the full burst pipe guide</Link>
      </section>
      <section className="wrap pb-24"><h2 className="h-section">Every emergency line</h2>
        <ul className="mt-8 grid gap-x-16 md:grid-cols-2">{areas.map((a) => <li key={a.id} className="flex items-center justify-between gap-4 border-t border-line py-4"><span className="text-xl font-semibold">{a.city}</span><CallButton slug={a.slug} className="link inline-flex items-center gap-2 py-2 tabular-nums" /></li>)}</ul>
        <p className="mt-8 text-muted">Not urgent? <Link href="/book" className="link">Book a visit in <AreaName /></Link> and skip the same-day rate.</p>
      </section>
    </>
  )
}
