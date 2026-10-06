import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/** Module-level singleton so navigation / CTAs can drive the smoother. */
let lenisInstance: Lenis | null = null

export const getLenis = (): Lenis | null => lenisInstance

/**
 * Scrolls to a section id using Lenis when available, otherwise falls back to
 * native smooth scrolling (reduced-motion, or very old browsers).
 */
export function scrollToSection(id: string, offset = -72): void {
  const target = document.getElementById(id)
  if (!target) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 1.5 })
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export function scrollToTop(): void {
  if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.5 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function stopScroll(): void {
  lenisInstance?.stop()
  document.documentElement.classList.add('lenis-stopped')
}

export function startScroll(): void {
  lenisInstance?.start()
  document.documentElement.classList.remove('lenis-stopped')
}

/**
 * Boots Lenis and wires it into the GSAP ticker + ScrollTrigger.
 * Handles refresh on font load and resize, and tears everything down on unmount.
 *
 * @param enabled pass `false` while a blocking overlay (the preloader) is open.
 */
export function useLenis(enabled = true): void {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      // Respect the preference: keep native scrolling, just keep ST in sync.
      ScrollTrigger.refresh()
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
    })

    lenisInstance = lenis

    lenis.on('scroll', () => ScrollTrigger.update())

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('orientationchange', onResize)

    let cancelled = false
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh()
      })
    }

    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
      window.removeEventListener('orientationchange', onResize)
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisInstance = null
    }
  }, [reduced])

  useEffect(() => {
    if (!enabled) {
      lenisInstance?.stop()
      return
    }
    lenisInstance?.start()
    ScrollTrigger.refresh()
  }, [enabled])
}
