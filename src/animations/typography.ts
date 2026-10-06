import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './scroll'

gsap.registerPlugin(ScrollTrigger)

export type MaskRevealOptions = {
  start?: string
  stagger?: number
  duration?: number
  delay?: number
  /** Distance the inner span travels from, in % of its own height. */
  from?: number
  once?: boolean
}

/**
 * Reveals typography line-by-line.
 *
 * Markup contract:
 *   <span class="mask"><span>LINE OF TYPE</span></span>
 *
 * The outer element clips, the inner element travels — no layout-affecting
 * properties are animated.
 */
export function maskReveal(
  scope: HTMLElement | null,
  selector = '.mask > span',
  options: MaskRevealOptions = {},
): gsap.core.Tween | null {
  if (!scope) return null

  const lines = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll<HTMLElement>(selector))
  if (lines.length === 0) return null

  const { start = 'top 82%', stagger = 0.09, duration = 1.15, delay = 0, from = 112, once = true } = options

  if (prefersReducedMotion()) {
    gsap.set(lines, { yPercent: 0, opacity: 1 })
    return gsap.fromTo(
      lines,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        scrollTrigger: { trigger: scope, start, once },
      },
    )
  }

  gsap.set(lines, { yPercent: from })

  return gsap.to(lines, {
    yPercent: 0,
    duration,
    delay,
    stagger,
    ease: 'expo.out',
    scrollTrigger: { trigger: scope, start, once },
  })
}

/**
 * Character-level reveal for short, high-impact words (section eyebrows, the
 * final CTA). Splits on render — no GSAP SplitText plugin required.
 */
export function charReveal(
  scope: HTMLElement | null,
  selector = '.char-reveal',
  options: MaskRevealOptions = {},
): gsap.core.Tween | null {
  if (!scope) return null

  const chars = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll<HTMLElement>(selector))
  if (chars.length === 0) return null

  const { start = 'top 84%', stagger = 0.02, duration = 0.9, once = true } = options

  if (prefersReducedMotion()) {
    gsap.set(chars, { opacity: 1, yPercent: 0 })
    return null
  }

  return gsap.fromTo(
    chars,
    { opacity: 0, yPercent: 60 },
    {
      opacity: 1,
      yPercent: 0,
      duration,
      stagger,
      ease: 'expo.out',
      scrollTrigger: { trigger: scope, start, once },
    },
  )
}

/** Slow, looping drift for object typography (e.g. the floating section index). */
export function driftText(el: HTMLElement | null, amount = 10, duration = 6): gsap.core.Tween | null {
  if (!el || prefersReducedMotion()) return null

  return gsap.to(el, {
    yPercent: amount,
    duration,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
  })
}
