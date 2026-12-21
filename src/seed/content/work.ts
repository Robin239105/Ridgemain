import type { SeedPlan, SeedProject } from '../types.ts'

// Sample jobs. Replace them with your own work and photos.
export const projects: SeedProject[] = [
  { title: 'A shower that kept finding the hallway', image: 'work-shower', service: 'leak-detection', area: 'toronto', duration: '4 days',
    problem: 'Water was coming through the hall ceiling, but only after long showers.', solution: 'A pressure test cleared the pipes, so we opened the tray and found a failed waste seal. We replaced the waste, dried the joists and refitted the shower on a new base.' },
  { title: 'New shingles before storm season', image: 'work-shingles', service: 'roof-replacement', area: 'austin', duration: '2 days',
    problem: 'Hail had bruised most of the south side, and two patches were already letting water in.', solution: 'We stripped the roof to the deck, replaced four soft boards, then laid new underlay, flashing and shingles.' },
  { title: 'Cooling one bright living room', image: 'work-split-unit', service: 'air-conditioning', area: 'sydney', duration: '1 day',
    problem: 'Afternoon sun made the room too hot to use, and the owners didn’t want ducts through the ceiling.', solution: 'We sized a single split unit to the room and ran the pipework inside the panelled wall. The outdoor unit sits on rubber feet, away from the bedroom.' },
  { title: 'Pipework for a new bathroom wall', image: 'work-first-fix', service: 'burst-pipe-repair', area: 'london', duration: '3 days',
    problem: 'A lead pipe split behind the tiles. Once the wall was open, the rest turned out to be just as old.', solution: 'We capped the split the same day, then ran new insulated pipes and wastes to both basins before the wall was closed.' },
  { title: 'Slipped tiles on a windy corner', image: 'work-tiles', service: 'roof-repair', area: 'manchester', duration: 'Half a day',
    problem: 'Every storm moved a few more tiles near the edge of the roof.', solution: 'The edge clips had never been fitted. We replaced eleven tiles and clipped the whole edge, so the wind can’t lift it again.' },
  { title: 'Hot water that reaches the second shower', image: 'work-bathroom', service: 'water-heaters', area: 'dublin', duration: '1 day',
    problem: 'The new ensuite ran cold whenever someone used the main bathroom.', solution: 'The old cylinder was too small for two showers. We fitted a larger one and balanced the pressure between the rooms.' },
]

export const plans: SeedPlan[] = [
  { name: 'Heating care', price: 14, summary: 'For a boiler, furnace, heat pump or air conditioner that has to get through the season.',
    included: ['One full service a year', 'Safety checks with written results', 'A reminder when the service is due', 'No same-day surcharge on heating or cooling visits'] },
  { name: 'Heating and plumbing care', price: 22, summary: 'For homes where the pipes are as old as the heating.',
    included: ['Everything in Heating care', 'A yearly check of valves, seals and visible pipes', 'Stop tap tested and labelled', 'No same-day surcharge on plumbing visits'] },
  { name: 'Whole house care', price: 34, summary: 'For owners who want one visit to cover the ridge, the main and everything between.',
    included: ['Everything in Heating and plumbing care', 'A yearly roof check with photos', 'Gutters cleared once a year', 'No same-day surcharge on any visit'] },
]
