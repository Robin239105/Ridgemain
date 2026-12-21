import type { SeedService } from '../types.ts'

export const services: SeedService[] = [
  {
    slug: 'burst-pipe-repair',
    trade: 'plumbing',
    title: 'Burst pipe repair',
    summary: 'We stop the water, repair the pipe and check the rest of the run before we leave.',
    intro: `A burst pipe can put a lot of water into a house very quickly, so the first job is always to shut it off. If water is running now, close your main stop valve and call the emergency line. If it's already isolated, you can book a repair window online.`,
    duration: 'Usually 1-3 hours',
    emergency: true,
    jobs: [
      { label: 'Make safe and cap one pipe', low: 90, high: 160 },
      { label: 'Repair a burst pipe we can reach', low: 140, high: 260 },
      { label: 'Repair a pipe behind a wall or under a floor', low: 260, high: 520 },
      { label: 'Replace a damaged run of pipework', low: 380, high: 850 },
    ],
    signs: [
      `Water coming through a ceiling or down a wall`,
      `Pressure drops suddenly at every tap`,
      `A hissing or rushing sound when nothing is switched on`,
      `The water meter keeps turning with all the taps closed`,
      `A pipe that froze overnight and is now thawing`,
    ],
    included: [
      `Isolating the water and draining the affected pipe`,
      `Opening up only as much wall or floor as we need, after asking you`,
      `The pipe, fittings and valves in the agreed price`,
      `A pressure test before anything is covered up`,
      `Photos of the damage and repair for your insurer, if you want them`,
    ],
    steps: [
      { title: 'Stop the water', text: `We close the main valve, or freeze or isolate the pipe if the valve won't hold.` },
      { title: 'Find the split', text: `We trace the wet area back to the pipe, because water often shows up well away from the break.` },
      { title: 'Agree the price', text: `You see the damage and get a fixed price before we start the repair.` },
      { title: 'Repair and test', text: `We replace the failed section, bring the pressure back up slowly and check the joints.` },
    ],
    faqs: [
      { question: 'What should I do while I wait?', answer: `Turn off the main stop valve and open the cold taps to drain the pipes. Keep away from wet sockets, switches and light fittings. Our burst pipe guide covers the rest in order.` },
      { question: 'Do you repair the wall or ceiling afterwards?', answer: `We leave the opening tidy and safe, but plastering and decorating aren't part of the pipe repair price. Leave wet plaster to dry properly before anyone closes it up.` },
      { question: 'Will my insurance cover it?', answer: `Many home policies cover sudden water damage, though the pipe repair itself is often treated separately. Check with your insurer and take photos before you clear up.` },
      { question: 'Is a night visit more expensive?', answer: `Yes. Emergency visits are priced higher than booked ones. If the water is safely off and you can manage until morning, a booked window will cost less.` },
    ],
    body: `## Why pipes burst

Freezing is the best-known cause. Water expands as it turns to ice, pressure builds between the ice and a closed tap, and the pipe splits at its weakest point. You often won't see the leak until it thaws.

Plenty of bursts happen in warm weather too. Old galvanised steel rusts from the inside. Copper can wear thin where water moves fast around a tight bend, and push-fit joints can let go if the pipe was never pushed fully home. A nail through a floorboard can take months to show itself.

## Patch or replace

One clean split in sound pipe needs a short new section and two good joints. If the pipe around it is corroded, a small repair tends to move the problem along to the next weak spot. We'll show you what we've found and price both options if there's a real choice.

Clamps and repair tape have their uses. They'll get you through a night, but we don't leave them buried in a wall as a finished job.

## What changes the price

Access matters most. A pipe under a kitchen sink is quick to reach, while one beneath a tiled shower floor takes careful opening up. Pipe size, material and the length of the damaged section also count.

You can [get a price range](/quote) online. If water is still running, use the [emergency line](/emergency) first.`,
  },
  {
    slug: 'drain-clearing',
    trade: 'plumbing',
    title: 'Drain clearing',
    summary: 'Blocked sinks, toilets and main drains cleared, with a camera check when the cause is unclear.',
    intro: `Most blockages clear in a single visit. When one keeps coming back, there's usually a reason further down the pipe, and we'd sooner find it than charge you to clear it again.`,
    duration: 'Usually 1-2 hours',
    emergency: true,
    jobs: [
      { label: 'Clear a blocked sink, basin or shower', low: 80, high: 150 },
      { label: 'Clear a blocked toilet', low: 95, high: 180 },
      { label: 'Clear a main or outside drain', low: 150, high: 320 },
      { label: 'Camera survey of a drain', low: 140, high: 280 },
      { label: 'Dig up and repair a short section of drain', low: 900, high: 2400 },
    ],
    signs: [
      `Water drains slowly from more than one fitting`,
      `The toilet rises when flushed, then drops slowly`,
      `Gurgling from the shower or bath when another tap runs`,
      `A sewage smell indoors or near an outside cover`,
      `Water sitting around a gully or manhole`,
    ],
    included: [
      `Finding out whether the blockage is local or in the main drain`,
      `Rods, a drain machine or water jetting, whichever suits the pipe`,
      `A flow test once the drain is running`,
      `Cleaning down the area we've worked in`,
      `A plain explanation of what caused it`,
    ],
    steps: [
      { title: 'Locate the blockage', text: `We test each fitting and lift the nearest access cover to see where the water is holding.` },
      { title: 'Clear it', text: `We start with the gentlest method that will work, which matters on old clay or cast-iron pipe.` },
      { title: 'Check the pipe', text: `If it's a repeat problem or we pull out roots, we'll suggest a camera survey and price it first.` },
    ],
    faqs: [
      { question: 'Should I try drain cleaner first?', answer: `We'd leave it. Caustic cleaner rarely shifts a solid blockage, it can damage some pipes, and it leaves whoever opens the drain with a pipe full of chemicals. If you've already used it, please tell us before we start.` },
      { question: 'Who is responsible for a shared drain?', answer: `It depends where you live and where the blockage sits. In many places the water company or city looks after the public sewer, and owners look after pipes on their land. We'll tell you if it looks like someone else's to fix.` },
      { question: 'Do I always need a camera survey?', answer: `No. A one-off blockage from grease or wipes doesn't need one. It's worth paying for when the drain blocks repeatedly, or when you're buying an older house.` },
    ],
    body: `## What blocks a drain

Kitchen drains fail slowly. Fat goes down warm, sets on the pipe wall and collects everything that follows it. In bathrooms it's mostly hair and soap. Toilets block when something goes down that shouldn't, and wet wipes are the usual culprit, including the ones sold as flushable.

Outside, tree roots find their way into old pipe joints looking for water. A cracked or sunken pipe will also hold waste at the low point until it backs up.

## One fitting or the whole house

A single slow basin points to a blockage close by. If the lowest shower or toilet backs up when you run a tap upstairs, the main drain is probably blocked. Stop using water in the house, because every flush will add to what's coming back up.

Sewage carries germs. Keep children and pets away from it, and wear gloves if you have to move anything.

## When clearing isn't enough

Jetting cuts through roots, but they grow back through the same gap. If the camera shows a broken pipe, we'll show you the footage and explain whether a liner or a short dig makes more sense.

For slow drains, [book a visit](/book) that suits you. If waste water is coming up inside, call the [emergency line](/emergency).`,
  },
  {
    slug: 'leak-detection',
    trade: 'plumbing',
    title: 'Leak detection',
    summary: 'We trace hidden leaks with listening, thermal and pressure tests before opening anything up.',
    intro: `A hidden leak gives you a stain or a high bill without telling you where it starts. We narrow it down with tests first, so any opening we make is small and in the right place.`,
    duration: 'Usually 2-4 hours',
    emergency: false,
    jobs: [
      { label: 'Find the source of a visible leak or damp patch', low: 90, high: 180 },
      { label: 'Trace a hidden leak in walls or floors', low: 220, high: 450 },
      { label: 'Trace a leak on an underground supply pipe', low: 300, high: 650 },
      { label: 'Trace and repair a small accessible leak', low: 180, high: 360 },
    ],
    signs: [
      `A water bill that has jumped without a change in use`,
      `A heating system that needs topping up every few days`,
      `A warm patch on a solid floor`,
      `A stain that grows even in dry weather`,
      `Musty smells or lifting floor tiles`,
    ],
    included: [
      `Meter and pressure tests to confirm there is a leak`,
      `Listening equipment, thermal imaging or tracer gas where they help`,
      `A marked location for the suspected leak`,
      `Written findings with photos`,
      `A separate fixed price for the repair`,
    ],
    steps: [
      { title: 'Rule things out', text: `We test the mains, hot water, heating and drains separately to find which one is losing water.` },
      { title: 'Narrow it down', text: `We choose the equipment to suit the pipe and floor, then compare the readings.` },
      { title: 'Show you', text: `You get the likely location and what we'd need to open to reach it.` },
      { title: 'Price the repair', text: `You can have us repair it, or take the findings elsewhere.` },
    ],
    faqs: [
      { question: 'Can I check for a leak myself?', answer: `Yes, if you have a meter. Turn off every tap and appliance, note the reading, then look again after an hour without using water. If it's moved, something is running or leaking. Check the toilets first, because a cistern that trickles into the pan is easy to miss.` },
      { question: 'Can you find the exact spot every time?', answer: `Usually we can get very close. Deep pipes, thick concrete and several leaks at once make it harder, and we'll say so if the readings aren't clear enough to justify opening up.` },
      { question: 'Will you have to dig up the floor?', answer: `Finding the leak doesn't normally involve breaking anything. The repair may, and sometimes a new pipe on a different route costs less than digging.` },
    ],
    body: `## Leak, condensation or rain

Damp has several causes that look alike. A plumbing leak on the mains side carries on in all weather. A waste pipe leak only shows after someone has used the shower or sink. Rain coming through a roof or wall follows the weather, and condensation gathers on cold surfaces in rooms with poor airflow.

That's why we start by asking when the patch gets worse. The answer often saves an hour of testing.

## How we trace it

Water escaping under pressure makes a noise, and a ground microphone can pick it up through a floor. Thermal cameras help with hot pipes and underfloor heating. They show surface temperature, so they can't see through a wall, and we never rely on one alone.

For stubborn leaks we can drain the pipe and fill it with a safe tracer gas. It rises through the floor above the leak, where a detector finds it.

## Why early is cheaper

A pinhole can run for months behind a kitchen unit. By then the pipe is the smaller problem, because timber and plaster have been wet all that time.

If you've noticed a stain or a bill you can't explain, [get a price range](/quote). If the leak is heavy or near electrics, call the [emergency line](/emergency) instead of waiting for a booked window.`,
  },
  {
    slug: 'water-heaters',
    trade: 'plumbing',
    title: 'Water heaters',
    summary: 'Repairs, descaling and replacement for hot water tanks, cylinders and tankless heaters.',
    intro: `No hot water can come down to a cheap thermostat or a tank that's finished. We test the parts that can be repaired before we talk about a new unit, and we size any replacement to how you use hot water.`,
    duration: 'Repairs 1-2 hours, replacement most of a day',
    emergency: true,
    jobs: [
      { label: 'Flush or descale a heater', low: 110, high: 220 },
      { label: 'Repair a thermostat, element or valve', low: 120, high: 280 },
      { label: 'Replace a standard low-pressure cylinder', low: 750, high: 1400 },
      { label: 'Replace a mains-pressure tank or cylinder', low: 1300, high: 2800 },
      { label: 'Fit a tankless water heater', low: 1100, high: 2600 },
    ],
    signs: [
      `Water runs warm, then cold, much sooner than it used to`,
      `Rumbling or popping from the tank`,
      `Rusty water from the hot tap only`,
      `Water around the base of the tank`,
      `A relief valve that keeps dripping`,
    ],
    included: [
      `Testing the heater, controls and safety valves`,
      `A repair price wherever repair is sensible`,
      `Draining and removing the old unit if you replace it`,
      `Setting the temperature and showing you the controls`,
      `Checking expansion and discharge pipework on pressurised systems`,
    ],
    steps: [
      { title: 'Test it', text: `We check the power or gas supply, then the controls and the tank itself.` },
      { title: 'Compare the options', text: `If repair and replacement are both reasonable, we price both.` },
      { title: 'Do the work', text: `We isolate the unit, carry out the repair or swap, and check for leaks.` },
      { title: 'Set it up', text: `We run it up to temperature and test the hot taps with you.` },
    ],
    faqs: [
      { question: 'My tank is leaking. What should I do?', answer: `Turn off the cold water feeding it, then switch off the electricity at the breaker or set the gas control to off, as long as you can reach them without standing in water. Then call us. Don't drain a hot tank yourself.` },
      { question: 'What temperature should hot water be?', answer: `Stored water is normally kept at 60°C or a little above to control bacteria. That can scald, so a mixing valve at the taps is a good idea with children or older people in the house. Local rules vary.` },
      { question: 'Is tankless always better?', answer: `No. It saves space and doesn't run out, but it needs enough gas or electrical supply and can struggle with several showers at once. In hard-water areas it also needs regular descaling.` },
    ],
    body: `## Repair or replace

Elements, thermostats and most valves can be changed. A tank that has rusted through can't be repaired safely, so water coming from the body of the tank means it's time for a new one. Drips from a fitting above it are another matter, and we'll check those first.

## Hard water and scale

Scale settles on heating elements and at the bottom of gas tanks. The heater has to work through that layer before it warms any water, and trapped water boiling beneath it makes the rumbling you hear. A flush can help if it's done before the scale sets into a thick crust.

Many steel tanks also have a sacrificial anode, a metal rod that corrodes so the tank doesn't. Changing a worn anode costs much less than changing the tank.

## Safety on pressurised tanks

Water expands as it heats. Mains-pressure tanks rely on relief valves to deal with that, and those valves must never be capped or plugged, even if they drip. Work on these systems and on gas heaters is restricted to qualified people in many places. It's fair to ask any engineer for their ID or licence before they begin.

If the tank is leaking, use the [emergency line](/emergency). For anything less urgent, [book a visit](/book) and have the make and model ready if you can read the label.`,
  },
  {
    slug: 'boiler-heating-repair',
    trade: 'hvac',
    title: 'Boiler and heating repair',
    summary: 'Fault finding, servicing and replacement for boilers, furnaces and radiators.',
    intro: `When the heating stops, you need to know what's failed and what it will cost. We test before we order parts, and we tell you when an old boiler or furnace isn't worth another repair.`,
    duration: 'Usually 1-3 hours',
    emergency: true,
    jobs: [
      { label: 'Annual boiler or furnace service', low: 80, high: 130 },
      { label: 'Diagnose and repair a common fault', low: 130, high: 340 },
      { label: 'Replace a major part, such as a pump or fan', low: 280, high: 620 },
      { label: 'Clean sludge from a radiator system', low: 380, high: 750 },
      { label: 'Replace a boiler or furnace, like for like', low: 2200, high: 4200 },
    ],
    signs: [
      `No heat, or heat that cuts out after a few minutes`,
      `Radiators that are cold at the bottom`,
      `Boiler pressure that keeps falling`,
      `Banging or whistling when the heating starts`,
      `An error code that returns after a reset`,
    ],
    included: [
      `Checking controls, power and fuel supply before opening the unit`,
      `Testing the suspect part before we replace it`,
      `Combustion and flue checks after work on a gas appliance`,
      `Resetting the controls and running a full heating cycle`,
      `A note of what we found and anything to watch`,
    ],
    steps: [
      { title: 'Listen and test', text: `Tell us what happened and any error code. We test from there.` },
      { title: 'Explain the fault', text: `We show you the failed part and give you a fixed price to put it right.` },
      { title: 'Repair', text: `If the part is on the van we fit it. If it has to be ordered, we agree a return window.` },
      { title: 'Check it is safe', text: `We run the system up to temperature and carry out the safety checks before leaving.` },
    ],
    faqs: [
      { question: 'What if I smell gas?', answer: `Leave the building straight away and don't touch switches or light anything. Call your local gas emergency line from outside. They need to make it safe before we can repair anything.` },
      { question: 'My carbon monoxide alarm has gone off. What now?', answer: `Get everyone outside into fresh air and call the emergency services or local gas emergency line. Get medical help for a headache, dizziness or sickness. Don't use the appliance again until it's been checked.` },
      { question: 'Can I top up the boiler pressure myself?', answer: `On most sealed systems, yes, by following the manual. If you have to keep doing it, water is escaping somewhere or a part has failed, so have it checked.` },
      { question: 'How often should heating be serviced?', answer: `Once a year is the usual manufacturer advice for gas boilers and furnaces. Early autumn is a good time, before the first cold week keeps everyone busy.` },
    ],
    body: `## Common faults, and what they mean

A boiler that loses pressure has a leak or a failed expansion vessel. Radiators that stay cold at the bottom usually hold sludge, while a cold top means trapped air. If a furnace starts and then shuts down, a dirty flame sensor or blocked filter is a likely cause.

In freezing weather, many condensing boilers stop because the outside condensate pipe has iced up. You can thaw a pipe at ground level with warm water, never boiling, and then reset the boiler.

## Things worth checking first

Look at the thermostat batteries and the timer. Make sure the fused switch or breaker hasn't been turned off. On a warm-air system, change the filter if it's grey and clogged.

Leave the casing on. Gas work is legally restricted to registered or licensed people in most places, and you can always ask to see an engineer's ID before they start.

## When replacing makes sense

Age alone isn't a reason to scrap a working boiler. We'd suggest it when parts are no longer made, or when the heat exchanger has failed and the repair costs a large share of a new unit. If that's where you are, a [heat pump](/services) may be worth pricing alongside.

You can [get a price range](/quote) now, or call the [emergency line](/emergency) if you have no heat and someone in the house is vulnerable.`,
  },
  {
    slug: 'air-conditioning',
    trade: 'hvac',
    title: 'Air conditioning',
    summary: 'Repairs, servicing and installation for split units and central air conditioning.',
    intro: `Poor cooling is often caused by dirt, drainage or an electrical part, so we check those before anyone mentions a new system. If you do need one, we size it from the room and the sun it gets.`,
    duration: 'Repairs 1-3 hours, installation from 1 day',
    emergency: true,
    jobs: [
      { label: 'Service one unit or system', low: 90, high: 170 },
      { label: 'Find and repair a fault', low: 140, high: 380 },
      { label: 'Supply and fit a single-room split unit', low: 1300, high: 2600 },
      { label: 'Supply and fit a multi-room split system', low: 3200, high: 7000 },
      { label: 'Replace a central cooling system', low: 3800, high: 8000 },
    ],
    signs: [
      `Air that blows but isn't cold`,
      `Ice on the indoor coil or the copper pipe`,
      `Water dripping from the indoor unit`,
      `The outdoor unit hums but the fan doesn't turn`,
      `A musty smell when it first starts`,
    ],
    included: [
      `Checking filters, coils and airflow`,
      `Clearing and testing the condensate drain`,
      `Electrical checks at the indoor and outdoor units`,
      `Leak testing before any refrigerant is added`,
      `A temperature check once the system is running`,
    ],
    steps: [
      { title: 'Check the basics', text: `We look at the thermostat, filters, power and drainage first.` },
      { title: 'Test the system', text: `We measure temperatures and electrical readings, then refrigerant pressures if they point that way.` },
      { title: 'Agree the work', text: `You get a fixed price, and a straight answer if the unit isn't worth it.` },
      { title: 'Repair and rerun', text: `We leave it running long enough to know it's cooling properly.` },
    ],
    faqs: [
      { question: 'Does it just need more gas?', answer: `Refrigerant isn't used up like fuel. If it's low, it has leaked, and the leak needs finding first. In many countries only qualified people may handle refrigerant.` },
      { question: 'There is ice on the unit. Should I leave it running?', answer: `No. Switch cooling off and let it thaw, with the fan on if your system allows it. Check the filter while you wait. Running it frozen can damage the compressor.` },
      { question: 'Do I need permission for an outdoor unit?', answer: `You might. Flats, listed buildings and homes run by an owners' association often have rules on position and noise. We can give you the unit's dimensions and noise figures for the application.` },
    ],
    body: `## Why cooling drops off

An air conditioner moves heat outside. Anything that slows the air or insulates the coils cuts its output. With a clogged filter, too little warm air crosses the indoor coil, so the coil gets too cold and freezes over.

The outdoor unit needs space too. Leaves, fluff and fence panels pushed up against it trap the heat it's trying to lose. On very hot days, a worn capacitor is a common reason for a unit that hums and won't start.

## Getting the size right

Bigger isn't safer. An oversized unit cools the air quickly and stops before it has taken out much moisture, which leaves a cold, clammy room. We look at floor area, glazing, insulation and which way the windows face.

## Before the next hot spell

Clean or change the filters every month or two while you're using it heavily. Keep plants clear of the outdoor unit and pour a little water through the condensate drain, if you can reach it, to check it runs away.

If you have no cooling in dangerous heat, move older people and small children somewhere cool while you wait. Call the [emergency line](/emergency), or [book a window](/book) if you can manage for now.`,
  },
  {
    slug: 'heat-pumps',
    trade: 'hvac',
    title: 'Heat pumps',
    summary: 'Surveys, installation, servicing and repairs, starting with the heat your home really loses.',
    intro: `A heat pump works well when the house, radiators and controls suit it. We start with a room-by-room heat loss survey, and we'll tell you if insulation or larger radiators should come first.`,
    duration: 'Survey 2-3 hours, installation usually 2-5 days',
    emergency: false,
    jobs: [
      { label: 'Heat loss survey and written design', low: 200, high: 450 },
      { label: 'Annual service', low: 140, high: 260 },
      { label: 'Find and repair a fault', low: 180, high: 550 },
      { label: 'Install an air source heat pump, before any grant', low: 9000, high: 16000 },
    ],
    signs: [
      `Your boiler or furnace is close to the end of its life`,
      `You want one system that can heat and, on some models, cool`,
      `An existing heat pump runs constantly without reaching temperature`,
      `Electricity bills climbed after installation`,
      `The outdoor unit stays covered in thick ice`,
    ],
    included: [
      `Room-by-room heat loss figures`,
      `A check of radiators, pipe sizes and hot water needs`,
      `Advice on where the outdoor unit can go`,
      `Setting up the controls for your home`,
      `A handover that covers day-to-day use`,
    ],
    steps: [
      { title: 'Survey', text: `We measure rooms, windows and insulation, then look at your electrical supply.` },
      { title: 'Design and price', text: `You get the proposed unit, any radiator changes and a fixed price in writing.` },
      { title: 'Install', text: `We protect floors, fit the system and keep you told about any time without heat.` },
      { title: 'Tune', text: `We set the flow temperature and show you what normal running looks like.` },
    ],
    faqs: [
      { question: 'Do heat pumps work in cold weather?', answer: `Yes, when they're sized for it. Output and efficiency fall as it gets colder, so the design has to use your local winter temperature. Very cold climates may call for a cold-climate model or backup heat.` },
      { question: 'Will I need new radiators?', answer: `Some homes need a few larger ones, because heat pumps run best with cooler water than a boiler. The survey tells us which rooms fall short.` },
      { question: 'Can I get a grant?', answer: `There may be national, state or local schemes, and their rules change. Check what's open before you sign anything, as some require approval first. Our online ranges don't include grants.` },
      { question: 'Is ice on the outdoor unit normal?', answer: `A light frost is, and the unit will defrost itself. Thick ice that doesn't clear means it needs looking at.` },
    ],
    body: `## How it heats a house

A heat pump collects warmth from the outside air and raises it to a useful temperature. It uses electricity to move heat, so it can deliver several units of heat for each unit of power. The cooler the water it has to make, the better that ratio gets.

That's why design matters more than the badge on the box. Good insulation and generous radiators let the system run low and steady.

## Is your home suitable?

Many are, including older ones. Before you commit, check that there's space outside with clear airflow and somewhere for a hot water cylinder if your system needs one. Your electrical supply may need work, and planning rules can limit where the unit sits.

Draughty rooms and an uninsulated loft are usually cheaper to deal with than a larger heat pump. If that's the right order for your house, we'll say so in the survey.

## Living with one

Expect gentler heat for longer periods. Turning the thermostat up and down all day tends to cost more, because the system has to work harder to catch up. Clear leaves from the outdoor unit and leave the grille open.

The quickest start is a [price range](/quote). For an installation, we'll always want to survey before confirming a figure.`,
  },
  {
    slug: 'ducts-ventilation',
    trade: 'hvac',
    title: 'Ducts and ventilation',
    summary: 'Leaking ducts, failed fans and stale rooms tested, then repaired where the air is being lost.',
    intro: `A room that never gets warm or a bathroom that never dries often has an airflow problem. We measure what's moving before recommending a repair or a new system.`,
    duration: 'Usually 1-4 hours',
    emergency: false,
    jobs: [
      { label: 'Clean a dryer vent', low: 90, high: 180 },
      { label: 'Replace a bathroom or kitchen extractor', low: 130, high: 280 },
      { label: 'Replace one damaged duct run', low: 280, high: 700 },
      { label: 'Test and seal accessible ductwork', low: 300, high: 750 },
      { label: 'Fit whole-home mechanical ventilation', low: 2800, high: 6500 },
    ],
    signs: [
      `One room is always hotter or colder than the rest`,
      `Bathroom mirrors stay fogged long after a shower`,
      `Black mould in corners or behind furniture`,
      `Dust gathers around supply vents`,
      `Clothes take longer to dry in a vented dryer`,
    ],
    included: [
      `Airflow readings at the vents or fan`,
      `A check of accessible ducts for gaps, kinks and crushed sections`,
      `Sealing joints with mastic or suitable foil tape`,
      `Making sure extract air goes outdoors and not into a roof space`,
    ],
    steps: [
      { title: 'Measure', text: `We take airflow readings and ask which rooms bother you.` },
      { title: 'Follow the duct', text: `We check the run from fan or air handler to the vent, including the outside outlet.` },
      { title: 'Fix the loss', text: `We price the repair, carry it out and take the same readings again.` },
    ],
    faqs: [
      { question: 'Do my ducts need cleaning?', answer: `Often they don't. It's worth doing after building work, a pest problem or if there's mould or heavy debris inside. We'll look first and show you what's there.` },
      { question: 'Can ventilation cure mould?', answer: `It helps when moisture from daily life is the cause. If water is getting in through a leak or a roof, that has to be repaired first.` },
      { question: 'Why does extraction need replacement air?', answer: `A fan can only pull out what can get in. It needs a gap under the door or another inlet. In homes with an open-flued fire or boiler, a strong fan can also draw fumes back inside, so we check for that.` },
    ],
    body: `## Where the air goes

In homes with ducted heating or cooling, ducts often run through an attic or crawl space. A loose joint up there heats or cools a space nobody uses. Flexible duct is easily crushed by stored boxes, and a kink can starve the room at the end of the run.

Extractor fans have their own weak points. Some are too small for the length of duct behind them. Others were never connected to the outside, so they push damp air into the loft, where it settles on cold timber.

## Damp rooms

Cooking, washing and drying clothes put water into the air. It condenses on the coldest surface it finds. A fan that runs on after you've left the bathroom will move much more moisture than one that stops with the light.

Newer, tighter homes may suit a continuous system. A heat recovery unit warms incoming air with the heat from outgoing air, though it only works well with careful duct design and regular filter changes.

## One safety point

Dryer lint burns easily. If a vented dryer is taking longer than it used to, stop and clear the vent before using it again.

Tell us which rooms are causing trouble when you [book a visit](/book). If you're still weighing up the work, [get a price range](/quote).`,
  },
  {
    slug: 'roof-repair',
    trade: 'roofing',
    title: 'Roof repair',
    summary: 'Leaks, slipped tiles and storm damage traced and repaired, with photos of what we find.',
    intro: `Water rarely drips straight down from the hole it came in by. We trace the leak from inside and out, photograph the damage and repair the cause. When the weather makes a repair unsafe, we'll cover it as soon as conditions allow.`,
    duration: 'Usually 2-6 hours',
    emergency: true,
    jobs: [
      { label: 'Replace a few slipped or broken tiles', low: 150, high: 380 },
      { label: 'Temporary weatherproof cover', low: 180, high: 450 },
      { label: 'Repair chimney or wall flashing', low: 350, high: 850 },
      { label: 'Rebed or refix ridge tiles', low: 450, high: 1100 },
      { label: 'Repair or reline a roof valley', low: 500, high: 1300 },
    ],
    signs: [
      `A ceiling stain that darkens after rain`,
      `Tiles, slates or shingles on the ground`,
      `Daylight showing in the loft where there's no vent`,
      `Loose metal or cracked mortar around a chimney`,
      `Damp timber or insulation under the roof`,
    ],
    included: [
      `An inspection inside the roof space where there's safe access`,
      `Photos of the damage and the finished repair`,
      `Tiles, slates or shingles matched as closely as we can`,
      `Ladders and standard access in the agreed price`,
      `Clearing broken material from the roof and garden`,
    ],
    steps: [
      { title: 'Make it safe', text: `We cover the opening if weather is due, or keep off the roof until conditions are safe.` },
      { title: 'Trace the leak', text: `We follow water marks from inside, then check the joints and coverings above.` },
      { title: 'Show and price', text: `You see the photos and agree a fixed price before the repair.` },
      { title: 'Repair', text: `We fix the covering and whatever let the water past it.` },
    ],
    faqs: [
      { question: 'Can you come out while it is raining?', answer: `We can visit, help limit damage inside and look from the ground or loft. Whether anyone goes on the roof depends on the wind, rain and light. Safety decides that.` },
      { question: 'Can I put a tarpaulin on it myself?', answer: `Please don't climb up. Wet roofs are slippery and storm-damaged ones may not hold you. Put a container under the drip and move what you can out of the way.` },
      { question: 'Will the new tiles match?', answer: `We look for the same size and profile, including reclaimed ones. New material will usually look cleaner than weathered tiles for a while.` },
      { question: 'Do you need scaffolding?', answer: `Sometimes, for height, steep pitches or longer jobs. If it's needed, we put it in the fixed price before you decide.` },
    ],
    body: `## Where roofs let water in

The middle of a roof is usually its strongest part. Leaks tend to start where something interrupts it: a chimney, a valley, a skylight or the edge against a wall. Flashing lifts, mortar cracks and debris pushes water sideways under the covering.

Single slipped slates have their own story. Often the nail has rusted away while the slate is still sound. One or two are easy to refix, but slates slipping all over the roof point to fixings that are failing together.

## Finding the cause

We start in the loft when we can. Water runs along timbers and drips from a low point, so a stain above the window may begin beside the chimney. Condensation can look like a leak too, especially on cold mornings when it hasn't rained.

## Sealant isn't a roof repair

A smear of sealant may hold for a short time, then trap water behind it. We use it where a detail calls for it and replace damaged flashing or tiles where that's what has failed.

If water is coming in now, stay off the roof and call the [emergency line](/emergency). For a slipped tile in dry weather, you can [book a visit](/book) and send us the details in the notes.`,
  },
  {
    slug: 'roof-replacement',
    trade: 'roofing',
    title: 'Roof replacement',
    summary: 'Full strip and re-roof in slate, tile, shingle or metal, priced after a proper inspection.',
    intro: `Replacing a roof is a big spend, so we first check whether repairs would do. If the covering or its fixings have reached the end, we'll set out the materials, ventilation and access in one written price.`,
    duration: 'Usually 3-10 working days',
    emergency: false,
    jobs: [
      { label: 'Re-roof a porch or small extension', low: 1500, high: 3500 },
      { label: 'Re-roof a terraced house', low: 5500, high: 9500 },
      { label: 'Re-roof a semi-detached house', low: 7500, high: 13000 },
      { label: 'Re-roof a detached house', low: 11000, high: 22000 },
    ],
    signs: [
      `Slates or tiles keep slipping in different places`,
      `Shingles are curling or losing their granules`,
      `The same roof has needed repeated repairs`,
      `The roof underlay is torn or brittle across large areas`,
      `The roofline sags, which needs checking soon`,
    ],
    included: [
      `Removing the old covering and disposing of the waste`,
      `Inspecting the timber or deck once it's exposed`,
      `New underlay, fixings and flashings to suit the covering`,
      `Roof ventilation worked out as part of the job`,
      `Keeping the open roof weathertight overnight`,
      `A final walk-round with photos of the areas you can't see`,
    ],
    steps: [
      { title: 'Inspect', text: `We check the roof outside and in, then tell you whether repair is still reasonable.` },
      { title: 'Choose and price', text: `We compare suitable materials and put the full scope in writing.` },
      { title: 'Strip and check', text: `We remove the covering and show you any damaged timber before replacing it.` },
      { title: 'Build it back', text: `We fit the new roof in stages and clear the site as we go.` },
    ],
    faqs: [
      { question: 'What if you find rotten timber?', answer: `We can't see all of it until the roof is open. The written price will say what timber work is included and how extra work is priced. We won't go beyond it without your agreement.` },
      { question: 'Can we stay in the house?', answer: `Usually, yes. It will be noisy and dusty, and you should cover or move things stored in the loft. We'll agree access and keep walkways protected.` },
      { question: 'Do I need permission?', answer: `A like-for-like roof may need building approval or a permit, depending on where you live. Conservation areas, listed buildings and changes of material often have extra rules. We'll cover this before work is scheduled.` },
      { question: 'What if the old roof contains asbestos?', answer: `It must not be broken or disturbed. We'd arrange testing first, then separate removal under local rules if it's confirmed.` },
    ],
    body: `## Is it time?

A few missing tiles don't mean a new roof. We look at whether the problem is local or general. Worn nails, brittle underlay and crumbling tiles across several slopes are signs that each repair will be followed by another.

Asphalt shingles generally wear out sooner than slate or clay. Weather makes a difference too. Strong sun dries shingles, hail bruises them, and salt air is hard on ordinary steel fixings.

## Choosing a material

Start with what the structure was built to carry. Replacing light slate with heavy concrete tiles may mean strengthening the roof. The pitch also limits your choices, because every tile has a minimum angle at which it sheds water properly.

Then think about repairs. A common tile is easier to match years from now than an unusual colour or profile.

## Ventilation counts

A new, tighter covering can cause condensation if the roof space can't breathe. Air normally needs a way in low down and a way out near the top. We check insulation at the eaves so it doesn't block that route.

## Getting a reliable price

Our online range gives you a sensible starting point. Size, pitch and access can move the final figure, so we always inspect before fixing it. [Get your range](/quote), then [book an inspection](/book) when you're ready.`,
  },
  {
    slug: 'flat-roofing',
    trade: 'roofing',
    title: 'Flat roofing',
    summary: 'Repairs and new coverings for extensions, garages, dormers and larger flat roofs.',
    intro: `Flat roofs should have a slight fall so rain can run off. When one leaks, we check the drainage and deck as well as the surface, because a new covering won't last on wet boards.`,
    duration: 'Repairs 1-4 hours, new roof 1-4 days',
    emergency: false,
    jobs: [
      { label: 'Patch a split, blister or failed joint', low: 180, high: 420 },
      { label: 'New covering on a single garage', low: 900, high: 2000 },
      { label: 'New covering on a house extension', low: 1800, high: 4200 },
      { label: 'New covering on a large flat roof or loft dormer', low: 4000, high: 9000 },
    ],
    signs: [
      `Water still sitting on the roof two days after rain`,
      `Splits or bubbles in the surface`,
      `Damp where the flat roof meets the house wall`,
      `A ceiling that sags or feels soft`,
      `Edges or trims lifting in the wind`,
    ],
    included: [
      `Checking the covering, outlets and wall flashings`,
      `A moisture check of the deck where we suspect damage`,
      `Repairs in a material that works with the existing roof`,
      `New edge trims and upstands when we replace the covering`,
      `Testing the drainage and removing our waste`,
    ],
    steps: [
      { title: 'Check the layers', text: `We inspect the surface and, if needed, open a small area to see the deck and insulation.` },
      { title: 'Recommend', text: `We tell you whether a patch is worthwhile and price any larger job separately.` },
      { title: 'Prepare', text: `We dry, repair or replace the base before the new covering goes down.` },
      { title: 'Seal and finish', text: `We form the joints, edges and wall details, then check the outlet.` },
    ],
    faqs: [
      { question: 'Which flat roof material is best?', answer: `It depends on the roof. Rubber is quick on simple shapes with few joints. Reinforced bitumen is tough and easy to patch. Liquid systems suit awkward details, but need the right temperature and a dry surface.` },
      { question: 'Can you cover the old roof?', answer: `Sometimes, if the deck is dry and sound and local rules allow another layer. We won't cover wet insulation, because the damp stays trapped and rots the boards.` },
      { question: 'Can I put a terrace on it?', answer: `Don't assume so. The structure must carry people and furniture, and you'd need suitable edge protection. A structural check and permission may be required.` },
    ],
    body: `## Why flat roofs leak

Most trouble starts at an edge. The covering has to turn up a wall, wrap around an outlet and meet a trim, and each change of direction is a place for movement to open a joint. The open middle of the roof often looks fine.

Standing water adds weight and finds small defects. It can come from a blocked outlet, a deck that has sagged or a roof laid without enough fall. We need to know which before suggesting a new surface.

## Patch or new covering

A recent roof with a single split is worth patching. An older one with cracks in several places probably isn't. Soft boards change the job too, since they need to come out whichever covering you choose.

If the roof is being replaced, ask about insulation. It's the easiest time to add it, and in some places building rules require an upgrade. Tapered insulation can also create a better fall.

## Simple upkeep

Keep leaves away from the outlet and look at the roof from an upstairs window after heavy rain. Don't walk on it to check. A weak deck can look solid from above.

You can [get a price range](/quote) using the approximate size. If water is already coming through, call the [emergency line](/emergency) so we can talk about limiting the damage.`,
  },
  {
    slug: 'gutters',
    trade: 'roofing',
    title: 'Gutters',
    summary: 'Gutters and downpipes cleaned, repaired or replaced so rain ends up where it should.',
    intro: `An overflowing gutter can soak a wall, rot timber and look like a roof leak from inside. We clear the run, check its fall and test the downpipe before suggesting new parts.`,
    duration: 'Usually 1-3 hours',
    emergency: false,
    jobs: [
      { label: 'Clear gutters and downpipes', low: 80, high: 180 },
      { label: 'Reseal joints or refix a loose section', low: 90, high: 220 },
      { label: 'Replace the gutter on one side', low: 250, high: 600 },
      { label: 'Replace gutters around the whole house', low: 650, high: 1800 },
    ],
    signs: [
      `Water spills over the front edge in rain`,
      `Green or dark streaks down an outside wall`,
      `Drips continue from a joint after rain stops`,
      `Plants are growing in the gutter`,
      `A section sags or has pulled away`,
    ],
    included: [
      `Clearing debris by hand or gutter vacuum`,
      `Flushing the run and checking the downpipe flows`,
      `Checking brackets, joints and fall`,
      `Before and after photos of the parts out of view`,
      `Bagging the debris and taking it away`,
    ],
    steps: [
      { title: 'Look along the run', text: `We check for blockages, sagging brackets and places where water misses the gutter.` },
      { title: 'Clear it', text: `We remove the debris before flushing, so it doesn't end up packed into the downpipe.` },
      { title: 'Test and repair', text: `We run water through, then price any joints or brackets that need attention.` },
    ],
    faqs: [
      { question: 'How often should gutters be cleaned?', answer: `Once a year suits many homes, usually after the leaves have fallen. If you have overhanging trees, you may need two visits.` },
      { question: 'Are gutter guards worth it?', answer: `They can cut down on large leaves, but fine debris still gets through or settles on top. They need checking too. We wouldn't fit them to a gutter that has the wrong fall.` },
      { question: 'Can you reach above a conservatory?', answer: `Often, with a vacuum pole or suitable access. Mention it when you book so we bring the right equipment.` },
    ],
    body: `## Small part, big effect

A roof gathers a lot of water. If the gutter can't carry it, the overflow lands on the same stretch of wall each time it rains. Brick gets damp, painted timber starts to rot and soil can wash away beside the foundations.

Inside, you may see a stain near the top of an outside wall. It's easy to blame the roof, so we check both.

## Blocked, or badly set?

A blockage usually makes water spill close to the debris or behind the downpipe. If a clean gutter still overflows, look at the slope and size. Brackets can loosen, and a long run may be sending more water to one downpipe than it can take.

Joints leak when their rubber seals harden or the sections move. New seals help on a sound gutter. If plastic has gone brittle or metal has rusted through, replacement is a better use of the money.

## Cold and storm-prone places

In freezing weather, blocked gutters fill with ice and can pull free under the weight. They can make ice at the roof edge worse, although heat escaping into the loft is normally the main cause of ice dams.

Clear them before the stormy season where you live. Falls from ladders are serious, so if you're unsure, leave it to us and [book a window](/book). You can also [get a price range](/quote) first.`,
  },
]
