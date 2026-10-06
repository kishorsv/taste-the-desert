import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Fake cinematic camera.
 *
 * Every layer of the hero moves at its own rate relative to scroll. The numbers
 * below are the multipliers used to derive travel distance — nothing here
 * animates layout properties, only transform + opacity.
 */
export const cameraDepth = {
  background: 0.15,
  midground: 0.35,
  product: 0.65,
  foreground: 0.85,
  typography: 1,
} as const

export type HeroRefs = {
  root: HTMLElement
  camera: HTMLElement
  bg: HTMLElement | null
  mid: HTMLElement | null
  glow: HTMLElement | null
  product: HTMLElement | null
  fore: HTMLElement | null
  typography: HTMLElement | null
  /** Outer clipping elements — moved apart during the scroll phase. */
  words: HTMLElement[]
  /** Inner travelling elements — revealed on load. */
  lines: HTMLElement[]
  support: HTMLElement | null
  scrollCue: HTMLElement | null
}

/**
 * ENTRANCE — staggered, deliberately unhurried.
 * Timing follows the brief: background 1.2s, product 1.4s, headline 1.0s,
 * supporting content 0.8s.
 */
export function heroIntro(refs: HeroRefs, reduced: boolean): gsap.core.Timeline {
  const supporting = [refs.support, refs.scrollCue].filter(Boolean) as HTMLElement[]

  if (reduced) {
    const simple = gsap.timeline({ defaults: { ease: 'power2.out' } })
    simple.set(refs.root, { autoAlpha: 1 })
    simple.fromTo(refs.camera, { opacity: 0 }, { opacity: 1, duration: 0.7 })
    simple.fromTo(refs.lines, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.06 }, 0.1)
    simple.fromTo(supporting, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.06 }, 0.35)
    return simple
  }

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

  tl.set(refs.root, { autoAlpha: 1 })

  // 1. atmospheric background
  if (refs.bg) {
    tl.fromTo(
      refs.bg,
      { opacity: 0, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
      0,
    )
  }

  // 2. desert environment settles in
  if (refs.mid) {
    tl.fromTo(
      refs.mid,
      { opacity: 0, yPercent: 7 },
      { opacity: 1, yPercent: 0, duration: 1.2, ease: 'power2.out' },
      0.18,
    )
  }

  if (refs.glow) {
    tl.fromTo(
      refs.glow,
      { opacity: 0, scale: 0.82 },
      { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' },
      0.3,
    )
  }

  // 3. the glass arrives
  if (refs.product) {
    tl.fromTo(
      refs.product,
      { opacity: 0, scale: 0.88, yPercent: 6 },
      { opacity: 1, scale: 1, yPercent: 0, duration: 1.4, ease: 'expo.out' },
      0.4,
    )
  }

  if (refs.fore) {
    tl.fromTo(
      refs.fore,
      { opacity: 0, yPercent: 5 },
      { opacity: 1, yPercent: 0, duration: 1.4, ease: 'power2.out' },
      0.55,
    )
  }

  // 4. headline — masked line reveal, 1.0s
  tl.fromTo(
    refs.lines,
    { yPercent: 112 },
    { yPercent: 0, duration: 1, stagger: 0.09, ease: 'expo.out' },
    0.25,
  )

  // 5. supporting content — 0.8s
  tl.fromTo(
    supporting,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
    1.05,
  )

  return tl
}

/**
 * SCROLL CAMERA — pins the hero and scrubs a seven-phase "move into the drink".
 * Returns `null` under reduced-motion so the page simply scrolls normally.
 */
export function heroScroll(refs: HeroRefs, reduced: boolean): gsap.core.Timeline | null {
  if (reduced) return null

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: refs.root,
      start: 'top top',
      end: '+=170%',
      scrub: 1,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })

  /** PHASE 1 — the headline drifts apart. */
  const [wordA, wordB, wordC] = refs.words
  if (wordA) tl.to(wordA, { xPercent: -10, yPercent: -8, opacity: 0.3, duration: 0.72 }, 0)
  if (wordB) tl.to(wordB, { xPercent: 11, yPercent: -5, opacity: 0.26, duration: 0.72 }, 0)
  if (wordC) tl.to(wordC, { xPercent: 9, yPercent: 10, opacity: 0.3, duration: 0.72 }, 0)

  /** PHASE 4 — background travels slowest (0.15x). */
  if (refs.bg) tl.to(refs.bg, { scale: 1.18, y: '2.4vh', duration: 1 }, 0)

  /** PHASE 2/4 — midground cacti at 0.35x, on their own depth plane. */
  if (refs.mid) tl.to(refs.mid, { scale: 1.1, y: '-3.4vh', duration: 1 }, 0)

  /** The light behind the glass blooms as the camera pushes in. */
  if (refs.glow) tl.to(refs.glow, { opacity: 0.95, scale: 1.32, duration: 1 }, 0)

  /** PHASE 2/3 — the glass scales 1 → 1.2 and the camera moves into the drink. */
  if (refs.product) tl.to(refs.product, { scale: 1.2, y: '-6vh', duration: 1, ease: 'power1.in' }, 0)

  /** PHASE 5 — foreground at 0.85x. */
  if (refs.fore) tl.to(refs.fore, { scale: 1.06, y: '-4.6vh', duration: 1 }, 0)

  /** PHASE 6 — headline fades. */
  if (refs.typography) tl.to(refs.typography, { opacity: 0, y: '-5vh', duration: 0.34 }, 0.6)

  if (refs.scrollCue) tl.to(refs.scrollCue, { opacity: 0, duration: 0.14 }, 0.1)

  /** PHASE 7 — the whole frame keeps pushing so the hand-off reads as one move. */
  tl.to(refs.camera, { yPercent: -3, scale: 1.03, duration: 0.24, ease: 'power1.in' }, 0.76)

  return tl
}
