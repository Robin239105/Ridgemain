import type { SeedArea } from '../types.ts'

export const areas: SeedArea[] = [
  {
    slug: 'london',
    city: 'London',
    country: 'United Kingdom',
    intro: `Much of London's housing is Victorian or Edwardian, and a lot of it has since been split into flats, so pipework and roofs are often shared or altered. The water is hard, the clay soil moves with the seasons, and short, heavy downpours test old gutters.`,
    districts: ['Islington', 'Hackney', 'Camden', 'Walthamstow', 'Greenwich', 'Peckham', 'Clapham', 'Wimbledon', 'Ealing', 'Richmond'],
    localIssues: [
      { trade: 'plumbing', title: 'Lead supply pipes', text: `Homes built before 1970 may still have a lead pipe between the street and the kitchen tap. Look for dull grey pipe that's soft and shows bright metal when gently scratched. Replacing your section won't help fully if the water company's side is lead too, so ask about both.` },
      { trade: 'hvac', title: 'Limescale in combi boilers', text: `London's hard water leaves scale in the small heat exchanger that makes hot water in a combi. Taps that swing between hot and cold are an early sign. The part can often be cleaned or changed without replacing the boiler.` },
      { trade: 'roofing', title: 'Slate and hidden valley gutters', text: `On older terraces, original Welsh slates often outlast the nails that hold them. Many of these houses also have a butterfly roof behind the front parapet, with one central valley gutter. When that blocks, water goes straight into the top floor.` },
    ],
    body: `## Working on London homes

A Victorian terrace may have had a century of plumbing added to it. We regularly plan for lead beside copper beside plastic, and stop valves hidden under a hallway floor. In a converted flat, the valve that controls your water could be in a neighbour's cupboard. It's worth finding out before you need it.

London clay shrinks in dry summers and swells again when it's wet. That movement can open joints in old clay drains, and street trees make use of the gap. If a drain blocks each autumn, a camera check will tell you more than another clearance.

## Access and permission

Tell us about parking restrictions, controlled hours and any building concierge when you book. For roofs, narrow terraces with no side access may need scaffolding on the pavement, which requires a licence from the council.

If you're in a leasehold flat, the roof and main pipes may belong to the freeholder. Check who has to approve the work first. Conservation areas can also limit changes to slate, chimneys and outdoor units.

Ready to start? [Get a price range](/quote) for your job, or [book a two-hour window](/book).`,
  },
  {
    slug: 'manchester',
    city: 'Manchester',
    country: 'United Kingdom',
    intro: `Manchester has long rows of red-brick terraces, interwar semis in the suburbs and converted mills near the centre. Frequent rain keeps roofs and gutters busy, while the city's soft water is kinder to boilers than to old lead pipes.`,
    districts: ['Didsbury', 'Chorlton', 'Withington', 'Levenshulme', 'Fallowfield', 'Ancoats', 'Salford', 'Stretford', 'Sale', 'Prestwich'],
    localIssues: [
      { trade: 'plumbing', title: 'Shared drains behind terraces', text: `Many terraces drain through one pipe running along the back of the row. A blockage two doors down can come up in your yard. Shared drains are normally the water company's responsibility in England, so we check that before you pay for a repair.` },
      { trade: 'hvac', title: 'Frozen condensate pipes', text: `Condensing boilers send water outside through a small plastic pipe. In a cold snap it can freeze and shut the boiler down, usually with a gurgling sound. A wider, insulated pipe with less of its length outdoors is the lasting answer.` },
      { trade: 'roofing', title: 'Leaks where the back addition joins', text: `Terraces often have a narrow rear extension with its own roof meeting the main one. The valley and flashing there carry a lot of rain. Moss washes into the valley, slows the water and pushes it under the slates.` },
    ],
    body: `## Rain finds the weak spots

Manchester's rain is often steady, and that's hard on brickwork. A gutter that drips in one place keeps the same patch of wall wet for days. On a solid brick terrace there's no cavity to stop the damp, so it can reach the plaster inside.

We'd check gutters, pointing and flashing before treating a damp wall from indoors. North-facing roofs also hold moss. It should be removed by hand or with gentle treatment, as pressure washing can strip the surface from tiles.

## Soft water, older pipes

The city's supply comes largely from upland reservoirs. You won't see much limescale in a kettle, but soft water can dissolve more lead from old pipes. Water companies treat the supply to reduce this. Replacing the lead is still the permanent fix.

## Terraces, semis and mill flats

Back alleys can be gated, so leave us the code. In a mill conversion, find out whether the building has a shared heating system, because the managing agent may need to isolate it.

You can [check your price range](/quote) online. If rain is already coming through, call the [emergency line](/emergency).`,
  },
  {
    slug: 'dublin',
    city: 'Dublin',
    country: 'Ireland',
    intro: `Dublin runs from Georgian and Victorian brick near the canals to large estates built in the second half of the last century. Mild, damp winters and wind off the Irish Sea mean moisture is a bigger everyday problem than deep cold.`,
    districts: ['Rathmines', 'Ranelagh', 'Drumcondra', 'Phibsborough', 'Stoneybatter', 'Clontarf', 'Blackrock', 'Dundrum', 'Tallaght', 'Swords'],
    localIssues: [
      { trade: 'plumbing', title: 'Weak showers fed from the attic', text: `Many Dublin houses feed the bathroom from a cold water tank in the attic, so pressure depends on height. A pump on that stored water can help. It must not be connected directly to the mains, and an uninsulated attic tank also needs frost protection.` },
      { trade: 'hvac', title: 'Heating that has no zones', text: `Older systems often heat the whole house and the hot water together from a single timer. Separate controls for upstairs, downstairs and the cylinder let you heat what you're using. It's a sensible step to price before replacing a working boiler.` },
      { trade: 'roofing', title: 'Wind-lifted ridges near the bay', text: `Exposed houses in places like Clontarf take the wind straight off Dublin Bay. Old mortar under ridge tiles cracks and lets them rock. Mechanically fixed ridges hold without relying on mortar alone.` },
    ],
    body: `## Older brick, newer estates

In Rathmines or Phibsborough, a repair may start with working out what's original. Old lead pipe, solid walls and slate roofs all need a careful approach. Many period houses are protected structures, so check with the council before changing the outside or altering original features.

Later estates bring different work. Concrete roof tiles are heavy but durable, and the felt beneath them often perishes first at the eaves. That lets rain running off the tiles soak the timber behind the gutter.

## Damp, heat and fresh air

Dublin houses can feel cold because they're damp. Closing every vent makes that worse. We'd look for leaks first, then make sure bathroom and kitchen fans push air outside.

If you're considering a heat pump, insulation and radiator sizes come before the choice of model. Grants may be available, though the rules and approval steps change, so check them before work starts.

## Before we arrive

Your outside stop valve is usually under a small cover near the front boundary. See if you can find it. Then [book a time](/book) or [ask us a question](/contact) if you're not sure who you need.`,
  },
  {
    slug: 'toronto',
    city: 'Toronto',
    country: 'Canada',
    intro: `Toronto homes range from narrow brick semis downtown to postwar bungalows and suburban two-storeys, most with a basement. Temperatures cross freezing again and again through winter, which is hard on pipes, masonry and roof edges.`,
    districts: ['The Annex', 'Riverdale', 'Leslieville', 'The Beaches', 'Parkdale', 'High Park', 'Leaside', 'North York', 'Scarborough', 'Etobicoke'],
    localIssues: [
      { trade: 'plumbing', title: 'Frozen pipes and basement backups', text: `Pipes in outside walls and unheated crawl spaces are the first to freeze. In summer the risk moves to the basement, when a cloudburst overloads the sewer. A backwater valve can stop sewage flowing back in, but you mustn't run water while it's closed.` },
      { trade: 'hvac', title: 'Furnace vents buried in snow', text: `High-efficiency furnaces breathe through plastic pipes on an outside wall. Drifting snow can block them and shut the furnace off. Keep both pipes clear after a storm, and make sure your carbon monoxide alarms work.` },
      { trade: 'roofing', title: 'Ice dams at the eaves', text: `Heat leaking into the attic melts snow, and the water refreezes at the cold roof edge. The ice then traps more water, which works up under the shingles. Sealing attic air leaks, adding insulation and keeping the vents open treat the cause.` },
    ],
    body: `## Freeze, thaw, repeat

One long cold spell is easier on a house than twenty small thaws. Water gets into a crack, freezes and makes it wider. You'll see the results in chimney brick, flashing and outdoor taps. Shut off the indoor valve to each outside tap in autumn, then open the tap to drain it.

If a pipe has frozen, leave the tap slightly open and warm the pipe gently from the tap end. Never use a torch. Call if you can't reach it, because the split may only show once it thaws.

## Under the house

Older streets still have clay sewer pipes, and mature maples send roots into the joints. Some houses also have lead or galvanized water lines. The city deals with its side of the property line, so we'll find out what's in the ground before pricing yours.

## Roofs that suit the street

Many downtown semis have a flat or low-slope section hidden behind the front gable. It needs a different covering from the shingles beside it. Snow can also hide damage, so an accurate roof inspection may have to wait for a safe, clear day.

[Get your range](/quote) online, or use the [emergency page](/emergency) if you've lost heat.`,
  },
  {
    slug: 'austin',
    city: 'Austin',
    country: 'United States',
    intro: `Austin has older pier-and-beam bungalows near the center and slab-foundation homes across its newer neighborhoods. Long, hot summers, spring hail and the occasional hard freeze each put a different part of the house under strain.`,
    districts: ['Hyde Park', 'East Austin', 'Travis Heights', 'Zilker', 'Barton Hills', 'Tarrytown', 'Crestview', 'Allandale', 'Mueller', 'Circle C Ranch'],
    localIssues: [
      { trade: 'plumbing', title: 'Hard water and slab leaks', text: `Mineral-rich water leaves scale in water heaters, and it can be harder still on private wells. Beneath the house, expansive clay moves as it dries and gets wet, which strains pipes under the slab. A warm patch on the floor or a running meter is worth testing.` },
      { trade: 'hvac', title: 'Cooling equipment in a hot attic', text: `Many air handlers and ducts sit in attics that get far hotter than the rooms below. Leaky ducts waste cooled air up there. A blocked condensate drain can also overflow through the ceiling, so check that the drain pan and its float switch work.` },
      { trade: 'roofing', title: 'Hail and sun on shingles', text: `Hail can bruise an asphalt shingle without making a hole. Granules come loose and the sun then ages the exposed patch faster. Look for dented vents and gutters from the ground, take dated photos and get the roof inspected before you sign a repair contract.` },
    ],
    body: `## Built for heat, caught by cold

Summer is when most cooling systems show their weak points. Dirty coils, tired capacitors and leaking ducts may pass unnoticed in April, then fail during the first long run of hot days. Book a service in spring if you can.

Freezes are less common, which is why some homes aren't ready for them. Pipes in attics and outside walls need insulation. Learn where your main shut-off is, cover the hose bibs and drain irrigation lines before a hard freeze.

## The ground matters

East of the Balcones fault, deep clay is common. To the west there's often shallow soil over limestone. Clay can move a foundation and the drains beneath it, while rock makes digging a new pipe slower. We take that into account before fixing a price.

## After a storm

Be wary of anyone who knocks on the door and wants a signature the same day. You have time to compare written scopes. In Texas, a contractor can't act as your public adjuster on a claim for a roof they're also working on.

Start with a [price range](/quote), or [book an inspection](/book) when the weather has passed.`,
  },
  {
    slug: 'sydney',
    city: 'Sydney',
    country: 'Australia',
    intro: `Sydney has inner-city terraces with iron roofs, Federation and interwar homes under terracotta, and apartment blocks close to the sea. Humid summers, salt air and sudden storms shape the work as much as the age of the building.`,
    districts: ['Paddington', 'Newtown', 'Balmain', 'Marrickville', 'Bondi', 'Mosman', 'Manly', 'Chatswood', 'Parramatta', 'Cronulla'],
    localIssues: [
      { trade: 'plumbing', title: 'Tree roots and flexible hoses', text: `Older suburbs still have earthenware sewer pipes, and tree roots get in through the joints. Indoors, check the braided hoses beneath sinks and toilets. If the braid is rusty, frayed or bulging, turn the water off and have the hose replaced.` },
      { trade: 'hvac', title: 'Salt damage to outdoor units', text: `Near the beach, salt settles on condenser fins and corrodes the metal. Cooling drops as the fins break down. Choose a unit with coastal protection, keep it out of direct spray where possible and rinse it gently as the manual advises.` },
      { trade: 'roofing', title: 'Terracotta tiles and old mortar', text: `Terracotta tiles can stay sound long after the mortar under the ridge caps has cracked. Loose caps let storm rain in and can come off in high wind. Rebedding and flexible pointing often solve it without replacing the tiles.` },
    ],
    body: `## Salt near the coast

In Bondi, Manly or Cronulla, ordinary steel doesn't last as it would further inland. Roof screws, gutter brackets and air conditioner casings all suffer. We look at the fixing material as well as the part itself, because mixing the wrong metals can make corrosion worse.

Rain washes some salt away, but sheltered areas under eaves stay coated. That's often where rust begins.

## When the storms arrive

Sydney storms can drop a lot of water in a short time. Box gutters on terraces and additions have little margin if leaves block the outlet. An overflow should send water outside where you'll see it. If yours doesn't have one, ask us to check.

Clear gutters before summer. In bushfire-prone suburbs near bushland, dry leaves in the roof valleys are a fire risk too.

## Units and shared buildings

In a strata building, pipes inside walls, the roof and outside faces may be common property. Speak to your strata manager before booking permanent work. An outdoor air conditioning unit will usually need approval.

If a hose or pipe has burst, shut off the water and call the [emergency line](/emergency). Otherwise, [choose a two-hour window](/book) that suits you.`,
  },
]
