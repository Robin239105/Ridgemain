/** Shape of the starter content that src/seed/index.ts loads into the CMS. */
export type Trade = 'plumbing' | 'hvac' | 'roofing'

export interface SeedImage {
  /** File inside src/seed/images, e.g. "burst-pipe.jpg" */
  file: string
  alt: string
  /** Photographer and source, e.g. "Jane Doe / Unsplash" */
  credit: string
  sourceUrl: string
}

export interface SeedService {
  slug: string
  trade: Trade
  title: string
  /** One sentence, max 110 characters, used on cards */
  summary: string
  /** Two or three sentences for the page header */
  intro: string
  /** Image key: equals the slug, file is `${slug}.jpg` */
  duration: string
  emergency: boolean
  /** Quote-form choices. Prices are whole GBP, before area and urgency adjustments. */
  jobs: { label: string; low: number; high: number }[]
  signs: string[]
  included: string[]
  steps: { title: string; text: string }[]
  faqs: { question: string; answer: string }[]
  /** Markdown, 180-280 words, with ## headings */
  body: string
}

export interface SeedArea {
  slug: string
  city: string
  country: string
  /** Two sentences specific to housing stock and climate in this city */
  intro: string
  /** Markdown, 150-220 words, with ## headings, truly specific to this city */
  body: string
  districts: string[]
  localIssues: { trade: Trade; title: string; text: string }[]
}

export interface SeedReview {
  name: string
  area: string
  service: string
  rating: 4 | 5
  text: string
  date: string
}

export interface SeedGuide {
  slug: string
  trade: Trade
  title: string
  summary: string
  /** Markdown, 450-650 words */
  body: string
}

export interface SeedLegal {
  slug: string
  title: string
  summary: string
  /** Markdown */
  body: string
}

export interface SeedProject {
  title: string
  /** Key in images.ts */
  image: string
  service: string
  area: string
  duration: string
  problem: string
  solution: string
}

export interface SeedPlan {
  name: string
  summary: string
  /** Whole GBP a month */
  price: number
  included: string[]
}
