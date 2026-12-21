export const trades = {
  plumbing: {
    name: 'Plumbing',
    system: 'Water',
    title: 'Plumbing',
    intro: 'Leaks, blocked drains and hot water. We find the cause first, show you, and agree the price before any pipe is cut.',
  },
  hvac: {
    name: 'Heating & cooling',
    system: 'Air',
    title: 'Heating and cooling',
    intro: 'Boilers, heat pumps, air conditioning and the ducts between them. We repair what can be repaired and size new systems to the rooms you live in.',
  },
  roofing: {
    name: 'Roofing',
    system: 'Roof',
    title: 'Roofing',
    intro: 'Slipped tiles, worn-out flat roofs and gutters that overflow. You get photos of what we find up there before you decide anything.',
  },
} as const
export type Trade = keyof typeof trades
export const tradeKeys = Object.keys(trades) as Trade[]
export const isTrade = (value: string): value is Trade => value in trades
