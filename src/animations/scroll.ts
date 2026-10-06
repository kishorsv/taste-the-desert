import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/** Reads the OS preference directly — usable outside React (e.g. in timelines). */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export type RevealOptions = {
  /** Distance travelled on the y axis (px). Default 40. */
  y?: number
  /** Distance travelled on the x axis (px). Default 0. */
  x?: number
  duration?: number
  stagger?: number
  delay?: number
  /** ScrollTrigger start position. Default 'top 78%'. */
  start?: string
  /** Optional scale-in, e.g. 0.96. */
  scale?: number
  /** Play once (default) or re-run every time it enters the viewport. */
  once?: boolean
}

/**
 * Fades + slides every element matching `selector` inside `scope` when the scope
 * scrolls into view. GPU-friendly (transform + opacity only).
 */
export function revealGroup(
  scope: HTMLElement | null,
  selector: string,
  options: RevealOptions = {},
): gsap.core.Tween | null {
  if (!scope) return null

  const targets = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll<HTMLElement>(selector))
  if (targets.length === 0) return null

  const {
    y = 40,
    x = 0,
    duration = 1.05,
    stagger = 0.1,
    delay = 0,
    start = 'top 78%',
    scale,
    once = true,
  } = options

  const reduce = prefersReducedMotion()

  const from: gsap.TweenVars = { opacity: 0, y, x }
  const to: gsap.TweenVars = {
    opacity: 1,
    y: 0,
    x: 0,
    duration,
    delay,
    stagger,
    ease: 'power3.out',
    scrollTrigger: { trigger: scope, start, once },
  }

  if (reduce) {
    // Keep the scroll trigger (so nothing is left stranded at opacity 0) but
    // collapse the travel to a short fade. The reduced values are applied
    // *after* the spread so they are not overwritten by `to`.
    return gsap.fromTo(targets, { opacity: 0 }, { ...to, opacity: 1, y: 0, x: 0, duration: 0.45, stagger: 0.04 })
  }

  if (scale !== undefined) {
    from.scale = scale
    to.scale = 1
  }

  return gsap.fromTo(targets, from, to)
}

/**
 * Depth parallax. `speed` roughly matches the camera model used in the hero:
 * 0.15 (background) → 0.85 (foreground). Positive values drift up on scroll.
 */
export function parallaxLayer(
  el: HTMLElement | null,
  speed: number,
  trigger: HTMLElement | null,
  range: { start?: string; end?: string } = {},
): gsap.core.Tween | null {
  if (!el || !trigger) return null
  if (prefersReducedMotion()) return null

  const travel = speed * 100

  return gsap.fromTo(
    el,
    { yPercent: -travel / 2 },
    {
      yPercent: travel / 2,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: range.start ?? 'top bottom',
        end: range.end ?? 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  )
}

/** Fades an element out as a section leaves the top of the viewport. */
export function fadeOutOnExit(el: HTMLElement | null, trigger: HTMLElement | null): gsap.core.Tween | null {
  if (!el || !trigger) return null

  return gsap.to(el, {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger,
      start: 'bottom 82%',
      end: 'bottom 28%',
      scrub: true,
    },
  })
}

/**
 * Shared ScrollTrigger cleanup. Called from every section's `useLayoutEffect`
 * return so unmounting never leaves orphaned triggers behind.
 */
export function killTriggersFor(scope: HTMLElement | null): void {
  if (!scope) return
  ScrollTrigger.getAll()
    .filter((trigger) => trigger.trigger && scope.contains(trigger.trigger as Node))
    .forEach((trigger) => trigger.kill())
}
