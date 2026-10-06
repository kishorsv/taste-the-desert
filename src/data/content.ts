/**
 * TASTE THE DESERT — single source of truth for all site copy.
 *
 * Every string rendered on the page lives here so the editorial voice can be
 * tuned in one place. Optional `image` / `video` fields let real photography or
 * film be dropped in without touching component code (see `public/README.md`).
 */

export type OptionalMedia = {
  /** e.g. '/images/origin-desert.avif' — swaps the SVG art layer for a still. */
  image?: string | null
  /** e.g. '/videos/origin.mp4' — plays behind the still when present. */
  video?: string | null
  /** WebM source, preferred by modern browsers. */
  videoWebm?: string | null
  /** Poster frame used before / instead of a video. */
  poster?: string | null
}

export type NavLink = {
  label: string
  target: string
}

export const brand = {
  name: 'Taste the Desert',
  wordmark: 'TASTE THE DESERT',
  tagline: 'A taste born from the wild.',
  year: 2026,
}

export const navigation: { links: NavLink[]; cta: NavLink } = {
  links: [
    { label: 'Origin', target: 'origin' },
    { label: 'Fruit', target: 'fruit' },
    { label: 'Taste', target: 'taste' },
  ],
  cta: { label: 'Discover', target: 'final-product' },
}

export const preloader = {
  lines: ['TASTE', 'THE', 'DESERT'],
  note: 'A TASTE BORN FROM THE WILD',
  status: 'POURING THE DESERT',
}

/* -------------------------------------------------------------------------- */
/* 01 — HERO                                                                   */
/* -------------------------------------------------------------------------- */

export const hero = {
  id: 'hero',
  label: 'COLD-PRESSED • PRICKLY PEAR • DESERT BOTANICALS',
  words: {
    a: 'TASTE',
    b: 'THE',
    c: 'DESERT',
  },
  support:
    'A refreshing expression of the wild — crafted from the vibrant character of prickly pear.',
  description: [
    'COLD-PRESSED PRICKLY PEAR.',
    'PICKED AT FIRST LIGHT,',
    'POURED OVER ICE FOR',
    'THE HOTTEST HOURS.',
  ],
  primaryCta: { label: 'DISCOVER THE TASTE', target: 'final-product' },
  secondaryCta: { label: 'EXPLORE THE STORY', target: 'origin' },
  scrollHint: 'SCROLL',
  media: {
    video: null,
    videoWebm: null,
    poster: null,
  } as OptionalMedia,
}

/* -------------------------------------------------------------------------- */
/* 02 — ORIGIN                                                                 */
/* -------------------------------------------------------------------------- */

export const origin = {
  id: 'origin',
  eyebrow: '02 — FROM THE DESERT',
  statement: ['BORN WHERE THE', 'SUN MEETS THE WILD.'],
  body: 'Between heat and silence the desert keeps its own rhythm. We follow it — slow mornings, long light, and fruit ripening under a sky that never softens.',
  facts: [
    { value: '12H', label: 'OF UNBROKEN SUN' },
    { value: '04AM', label: 'FIRST PICK' },
    { value: 'ZERO', label: 'ADDED ANYTHING' },
  ],
  caption: 'SONORAN LIGHT — 05:40',
  image: null as string | null,
}

/* -------------------------------------------------------------------------- */
/* 03 — THE FRUIT (pinned process story)                                       */
/* -------------------------------------------------------------------------- */

export type StoryStage = OptionalMedia & {
  index: string
  title: string
  line: string
}

export const story = {
  id: 'fruit',
  eyebrow: '03 — THE FRUIT',
  title: 'THE FRUIT',
  intro: 'Four movements. One continuous scene.',
  stages: [
    {
      index: '01',
      title: 'HARVEST',
      line: 'Hand-picked at first light, while the air is still cool and the spines still hold the night.',
      image: null,
    },
    {
      index: '02',
      title: 'PRESS',
      line: 'Cold-pressed, slowly, to keep the fruit vivid instead of cooked into something polite.',
      image: null,
    },
    {
      index: '03',
      title: 'POUR',
      line: 'Over ice, unhurried. The colour arrives before the taste does.',
      image: null,
    },
    {
      index: '04',
      title: 'TASTE',
      line: 'Bright, wild, and unmistakably desert — a landscape in a glass.',
      image: null,
    },
  ] as StoryStage[],
}

/* -------------------------------------------------------------------------- */
/* 04 — PRICKLY PEAR FEATURE                                                   */
/* -------------------------------------------------------------------------- */

export const fruit = {
  id: 'prickly-pear',
  eyebrow: '04 — PRICKLY PEAR',
  statement: 'VIBRANT BY NATURE.',
  body: 'Bright, refreshing and unmistakably wild, prickly pear brings a vivid character to every pour.',
  notes: [
    { label: 'BODY', value: 'Silken, faintly tart' },
    { label: 'AROMA', value: 'Melon, fig, wet stone' },
    { label: 'COLOUR', value: 'Crimson to deepest magenta' },
  ],
}

/* -------------------------------------------------------------------------- */
/* 05 — HORIZONTAL STORY                                                       */
/* -------------------------------------------------------------------------- */

export type HorizontalTone =
  | 'sand'
  | 'dusk'
  | 'magenta'
  | 'ink'
  | 'rose'
  | 'lime'
  | 'dawn'
  | 'night'

export type HorizontalItem = OptionalMedia & {
  index: string
  title: string
  line: string
  tone: HorizontalTone
}

export const horizontal = {
  id: 'journey',
  eyebrow: '05 — THE JOURNEY',
  items: [
    {
      index: '01',
      title: 'DESERT',
      line: 'Sand, silence, and a horizon that refuses to end.',
      tone: 'sand',
      image: null,
    },
    {
      index: '02',
      title: 'HARVEST',
      line: 'A pair of gloves, a steady hand, and the first cool hour.',
      tone: 'dusk',
      image: null,
    },
    {
      index: '03',
      title: 'FRUIT',
      line: 'Ripe, heavy, and never quite as calm as it looks.',
      tone: 'magenta',
      image: null,
    },
    {
      index: '04',
      title: 'ICE',
      line: 'Cold enough to wake the whole drink up.',
      tone: 'ink',
      image: null,
    },
    {
      index: '05',
      title: 'POUR',
      line: 'Slow. Crimson. Deliberate.',
      tone: 'rose',
      image: null,
    },
    {
      index: '06',
      title: 'TASTE',
      line: 'Something wild, finally understood.',
      tone: 'lime',
      image: null,
    },
  ] as HorizontalItem[],
}

/* -------------------------------------------------------------------------- */
/* 06 — THE POUR                                                               */
/* -------------------------------------------------------------------------- */

export const pour = {
  id: 'pour',
  eyebrow: '06 — THE POUR',
  headline: ['POUR SOMETHING', 'WILD.'],
  body: 'Ice first. Then the fruit. Then a slow pour that turns the glass crimson and the room quiet.',
  steps: ['ICE', 'FRUIT', 'A SLOW HAND', 'DUSK'],
}

/* -------------------------------------------------------------------------- */
/* 07 — INGREDIENTS                                                            */
/* -------------------------------------------------------------------------- */

export type Ingredient = OptionalMedia & {
  index: string
  name: string
  words: string[]
  note: string
}

export const ingredients = {
  id: 'ingredients',
  eyebrow: '07 — INSIDE THE GLASS',
  title: 'FOUR THINGS. NOTHING ELSE.',
  items: [
    {
      index: '01',
      name: 'PRICKLY PEAR',
      words: ['Vivid.', 'Wild.', 'Naturally expressive.'],
      note: 'Harvested from mature paddles at the edge of the Sonoran flats.',
      image: null,
    },
    {
      index: '02',
      name: 'LIME',
      words: ['Bright.', 'Fresh.', 'Sharp.'],
      note: 'A single hard squeeze that keeps the sweetness honest.',
      image: null,
    },
    {
      index: '03',
      name: 'ICE',
      words: ['Cold.', 'Clear.', 'Uncompromising.'],
      note: 'Large, slow-melting cubes so the colour never dilutes away.',
      image: null,
    },
    {
      index: '04',
      name: 'DESERT BOTANICALS',
      words: ['Quiet.', 'Earthy.', 'Unexpected.'],
      note: 'A restrained botanical lift — dry, green, faintly smoky.',
      image: null,
    },
  ] as Ingredient[],
}

/* -------------------------------------------------------------------------- */
/* 08 — TASTE EXPERIENCE                                                       */
/* -------------------------------------------------------------------------- */

export const taste = {
  id: 'taste',
  eyebrow: '08 — THE TASTE',
  headline: 'TASTE THE WILD.',
  body: 'Close your eyes. Warm air on the skin, cold glass in the hand, and a colour that tastes like dusk.',
  hints: ['BRIGHT', 'BOTANICAL', 'COLD', 'WILD'],
}

/* -------------------------------------------------------------------------- */
/* 09 — FINAL PRODUCT                                                          */
/* -------------------------------------------------------------------------- */

export const finalProduct = {
  id: 'final-product',
  eyebrow: '09 — THE BOTTLE',
  headline: ['ONE SIP.', 'A WHOLE LANDSCAPE.'],
  body: 'Cold-pressed prickly pear, poured over ice. Best at the end of a long, hot day.',
  primaryCta: 'DISCOVER THE TASTE',
  secondaryCta: 'FOLLOW THE JOURNEY',
}

/* -------------------------------------------------------------------------- */
/* 10 — FINAL CTA                                                              */
/* -------------------------------------------------------------------------- */

export const finalCta = {
  id: 'closing',
  words: ['TASTE', 'THE', 'DESERT.'],
  cta: { label: 'DISCOVER THE TASTE', target: 'final-product' },
  note: 'A TASTE BORN FROM THE WILD',
}

/* -------------------------------------------------------------------------- */
/* FOOTER                                                                      */
/* -------------------------------------------------------------------------- */

export const footer = {
  columns: [
    {
      title: 'EXPLORE',
      links: [
        { label: 'Origin', target: 'origin' },
        { label: 'The Fruit', target: 'fruit' },
        { label: 'The Journey', target: 'journey' },
      ] as NavLink[],
    },
    {
      title: 'TASTE',
      links: [
        { label: 'Ingredients', target: 'ingredients' },
        { label: 'The Pour', target: 'pour' },
        { label: 'The Bottle', target: 'final-product' },
      ] as NavLink[],
    },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Journal', href: 'https://example.com' },
    { label: 'Contact', href: 'mailto:hello@tastethedesert.example' },
  ],
  legal: 'Drink responsibly. Best served cold.',
}



