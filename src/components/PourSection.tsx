import { useRef } from 'react'
import { pour } from '../data/content'
import { GlassDrink } from './art/GlassDrink'
import { LandscapePlate } from './art/LandscapePlate'
import { gsap } from '../animations/scroll'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * SECTION 06 — THE POUR.
 * The desert dissolves into a dark studio. The glass grows toward the viewer,
 * the ice shifts, the light changes — a product film built from transforms.
 */
export function PourSection() {
  const rootRef = useRef<HTMLElement>(null)
  const landscapeRef = useRef<HTMLDivElement>(null)
  const darkRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const glassRef = useRef<HTMLDivElement>(null)
  const iceRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      // NOTE: `.pour-line` *is* the clipping mask, so the travelling element is
      // its direct child. Querying `.pour-line .mask > span` silently matches
      // nothing and the headline reveal never runs.
      const headline = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('.pour-line > span'))
      const steps = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('.pour-step'))

      if (headline.length === 0 || steps.length === 0) {
        throw new Error('PourSection: expected .pour-line / .pour-step markup is missing')
      }

      if (reduced) {
        gsap.set([landscapeRef.current, darkRef.current], { opacity: 0 })
        gsap.set(darkRef.current, { opacity: 1 })
        gsap.set(headline, { yPercent: 0 })
        gsap.set(steps, { opacity: 1 })
        return
      }

      gsap.set(headline, { yPercent: 110 })
      gsap.set(steps, { opacity: 0.25 })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: '+=160%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      // Background: desert landscape → dark cinematic environment
      timeline
        .fromTo(landscapeRef.current, { opacity: 1, scale: 1.06 }, { opacity: 0, scale: 1.16, duration: 0.55 }, 0)
        .to(darkRef.current, { opacity: 1, duration: 0.55 }, 0)

      // The drink moves closer and becomes larger
      timeline.fromTo(
        glassRef.current,
        { scale: 0.9, yPercent: 7 },
        { scale: 1.17, yPercent: -3, duration: 1, ease: 'power1.in' },
        0,
      )

      // Ice / glass highlight layer shifts independently for depth
      timeline.fromTo(iceRef.current, { yPercent: 4, opacity: 0.5 }, { yPercent: -6, opacity: 1, duration: 1 }, 0)

      // Light change
      timeline.fromTo(
        glowRef.current,
        { opacity: 0.22, scale: 0.88 },
        { opacity: 1, scale: 1.34, duration: 1 },
        0,
      )

      // Headline + steps
      timeline.to(headline, { yPercent: 0, duration: 0.5, stagger: 0.07, ease: 'expo.out' }, 0.28)
      timeline.to(steps, { opacity: 1, duration: 0.4, stagger: 0.08 }, 0.4)
    },
    [reduced],
  )

  return (
    <section
      id={pour.id}
      ref={rootRef}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
      aria-labelledby="pour-title"
    >
      <div ref={landscapeRef} className="absolute inset-0 will-change-transform">
        <LandscapePlate tone="dusk" motif="pour" className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/70" />
      </div>

      <div ref={darkRef} className="absolute inset-0 bg-ink opacity-0 will-change-[opacity]">
        <div className="grain absolute inset-0" />
      </div>

      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[86vh] w-[86vh] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255,61,119,0.34) 0%, rgba(126,27,58,0.16) 44%, rgba(11,8,9,0) 72%)',
        }}
      />

      <div ref={glassRef} className="absolute inset-0 flex items-center justify-center will-change-transform">
        <GlassDrink className="h-[44vh] max-h-[660px] w-auto md:h-[64vh] md:max-h-[780px]" />
      </div>

      <div ref={iceRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <div
          className="absolute left-1/2 top-[22%] h-[40vh] w-[40vh] -translate-x-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,227,176,0.12) 0%, rgba(11,8,9,0) 66%)',
          }}
        />
      </div>

      <div className="relative z-20 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-12">
        <p className="type-label text-[10px] text-sand/60">{pour.eyebrow}</p>

        <div>
          <h2 id="pour-title" className="type-display" aria-label={pour.headline.join(' ')}>
            {pour.headline.map((line) => (
              <span key={line} className="pour-line mask block">
                <span aria-hidden="true">{line}</span>
              </span>
            ))}
          </h2>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="type-body max-w-[40ch] text-[14px] md:text-[16px]">{pour.body}</p>

            <ol className="flex flex-wrap items-center gap-x-6 gap-y-3" aria-label="Pouring steps">
              {pour.steps.map((step) => (
                <li key={step} className="pour-step type-label text-[9px] text-cream/70">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
