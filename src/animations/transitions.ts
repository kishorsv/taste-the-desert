import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './scroll'

gsap.registerPlugin(ScrollTrigger)

export type ExpandOptions = {
  /** Scale the frame starts at. Default 0.74. */
  from?: number
  start?: string
  end?: string
  /** Extra upward travel of the frame, in vh. Default 5. */
  lift?: number
}

/**
 * SECTION 02 — the "small print grows into the screen" transition.
 * The frame starts inset and scaled down, then expands to almost full viewport
 * as the section is scrolled through — a camera pushing into the landscape.
 */
export function expandFrame(
  frame: HTMLElement | null,
  trigger: HTMLElement | null,
  options: ExpandOptions = {},
): gsap.core.Timeline | null {
  if (!frame || !trigger) return null

  const { from = 0.74, start = 'top 92%', end = 'top 8%', lift = 5 } = options

  if (prefersReducedMotion()) {
    gsap.set(frame, { scale: 1, yPercent: 0, opacity: 1, borderRadius: 0 })
    return null
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  })

  gsap.set(frame, { scale: from, yPercent: lift, opacity: 0.55, transformOrigin: 'center center' })

  tl.to(frame, { opacity: 1, duration: 0.35, ease: 'none' }, 0).to(
    frame,
    { scale: 1, yPercent: 0, ease: 'none', duration: 1 },
    0,
  )

  return tl
}

/**
 * Clip-path reveal used for editorial stills and product plates.
 * Animates `clip-path` + transform only.
 */
export function clipReveal(
  el: HTMLElement | null,
  trigger: HTMLElement | null,
  options: { start?: string; delay?: number; duration?: number; direction?: 'up' | 'down' } = {},
): gsap.core.Tween | null {
  if (!el || !trigger) return null

  const { start = 'top 84%', delay = 0, duration = 1.3, direction = 'up' } = options

  if (prefersReducedMotion()) {
    gsap.set(el, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 })
    return null
  }

  const fromClip = direction === 'up' ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)'

  return gsap.fromTo(
    el,
    { clipPath: fromClip, opacity: 0.2, y: direction === 'up' ? 26 : -26 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: 'expo.out',
      scrollTrigger: { trigger, start, once: true },
    },
  )
}

/**
 * Draws a hairline rule from the centre out — used as a section separator.
 */
export function drawRule(el: HTMLElement | null, trigger: HTMLElement | null, start = 'top 88%'): gsap.core.Tween | null {
  if (!el || !trigger) return null

  if (prefersReducedMotion()) {
    gsap.set(el, { scaleX: 1 })
    return null
  }

  return gsap.fromTo(
    el,
    { scaleX: 0, transformOrigin: 'center center' },
    {
      scaleX: 1,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger, start, once: true },
    },
  )
}

/**
 * Cross-fades the panels of a pinned scene (used by the process story and the
 * horizontal journey so each stage reads as one continuous shot).
 */
export function stageCrossfade(
  scene: HTMLElement | null,
  panels: string,
  total: number,
): gsap.core.Timeline | null {
  if (!scene || total < 2) return null

  const items = gsap.utils.toArray<HTMLElement>(scene.querySelectorAll<HTMLElement>(panels))
  if (items.length < 2) return null

  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
  const fade = prefersReducedMotion() ? 0.4 : 0.9

  items.forEach((item, i) => {
    const position = i / total
    if (i === 0) {
      tl.set(item, { opacity: 1, yPercent: 0, scale: 1 })
      return
    }
    tl.fromTo(
      item,
      { opacity: 0, yPercent: prefersReducedMotion() ? 0 : 6, scale: prefersReducedMotion() ? 1 : 1.04 },
      { opacity: 1, yPercent: 0, scale: 1, duration: fade },
      position,
    )
    tl.to(items[i - 1], { opacity: 0, duration: fade }, position)
  })

  // Hold the final frame.
  tl.to({}, { duration: 1 / total })

  return tl
}

/** Re-exported so sections can refresh after they mount or resize. */
export const refreshScroll = () => ScrollTrigger.refresh()
