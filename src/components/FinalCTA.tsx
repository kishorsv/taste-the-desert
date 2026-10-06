import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { finalCta } from '../data/content'
import { GlassDrink } from './art/GlassDrink'
import { gsap } from '../animations/scroll'
import { maskReveal } from '../animations/typography'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../hooks/useLenis'

/**
 * SECTION 10 — FINAL CTA.
 * The product lingers, then the room goes dark and only the words are left.
 */
export function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null)
  const glassRef = useRef<HTMLDivElement>(null)
  const dimRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.closing-line .mask > span', { stagger: 0.12, start: 'top 74%' })

      if (reduced) {
        gsap.set(ctaRef.current, { opacity: 1, y: 0 })
        return
      }

      // The product stays for a beat, then fades into the dark.
      gsap.fromTo(
        glassRef.current,
        { opacity: 0.34, scale: 1.02 },
        {
          opacity: 0,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: scope, start: 'top 78%', end: 'center 42%', scrub: true },
        },
      )

      // Background gradually becomes darker.
      gsap.fromTo(
        dimRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: scope, start: 'top 60%', end: 'bottom bottom', scrub: true },
        },
      )

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope, start: 'center 68%', once: true },
        },
      )
    },
    [reduced],
  )

  return (
    <section
      id={finalCta.id}
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink py-[18vh]"
      aria-labelledby="closing-title"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div ref={glassRef} className="will-change-transform">
          <GlassDrink className="h-[72vh] max-h-[860px] w-auto" ariaLabel={null} />
        </div>
      </div>

      <div ref={dimRef} className="pointer-events-none absolute inset-0 bg-ink opacity-0">
        <div className="grain absolute inset-0" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <h2 id="closing-title" className="type-hero" aria-label={`${finalCta.words.join(' ')}`}>
          {finalCta.words.map((word) => (
            <span key={word} className="closing-line mask block">
              <span aria-hidden="true">{word}</span>
            </span>
          ))}
        </h2>

        <p className="type-label mt-10 text-[9px] text-sand/55">{finalCta.note}</p>

        <div ref={ctaRef} className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
          <button
            type="button"
            data-cursor="EXPLORE"
            onClick={() => scrollToSection(finalCta.cta.target)}
            className="cta"
          >
            <span>{finalCta.cta.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="link-line type-label text-[9.5px] text-cream/55 transition-colors duration-500 hover:text-cream"
          >
            BACK TO THE TOP
          </button>
        </div>
      </div>
    </section>
  )
}
