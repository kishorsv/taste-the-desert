import { useRef } from 'react'
import { fruit } from '../data/content'
import { PricklyPear } from './art/PricklyPear'
import { gsap } from '../animations/scroll'
import { maskReveal } from '../animations/typography'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * SECTION 04 — PRICKLY PEAR.
 * An immersive full-bleed moment: the fruit drifts, the light behind it shifts
 * as you scroll, and the copy reveals line by line. Movement stays subtle.
 */
export function FruitFeature() {
  const rootRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const fruitRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.fruit-line .mask > span', { stagger: 0.1 })

      // Copy + notes
      gsap.fromTo(
        scope.querySelectorAll('.fruit-reveal'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope, start: 'top 72%', once: true },
        },
      )

      if (reduced) return

      // Subtle, continuous life in the fruit.
      gsap.to(fruitRef.current, {
        rotation: 3.2,
        duration: 11,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
      gsap.to(fruitRef.current, {
        yPercent: -3.5,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      // Depth: the light behind the fruit grows + drifts as the section passes.
      gsap.fromTo(
        glowRef.current,
        { scale: 0.86, opacity: 0.55, yPercent: 6 },
        {
          scale: 1.14,
          opacity: 1,
          yPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    [reduced],
  )

  return (
    <section
      id={fruit.id}
      ref={rootRef}
      className="relative overflow-hidden bg-ink py-[16vh] md:py-[20vh]"
      aria-labelledby="fruit-title"
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[92vh] w-[92vh] -translate-x-1/2 -translate-y-1/2 rounded-full lg:left-[70%]"
        style={{
          background:
            'radial-gradient(circle, rgba(216,30,91,0.3) 0%, rgba(126,27,58,0.14) 44%, rgba(11,8,9,0) 72%)',
        }}
      />

      <div className="relative mx-auto grid max-w-[1680px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        <div className="lg:col-span-5">
          <p className="fruit-reveal type-label text-[10px] text-sand/60">{fruit.eyebrow}</p>

          <h2 id="fruit-title" className="fruit-line type-display mt-7">
            <span className="mask block">
              <span>VIBRANT</span>
            </span>
            <span className="mask block">
              <span>BY NATURE.</span>
            </span>
          </h2>

          <p className="fruit-reveal type-body mt-8 max-w-[42ch] text-[15px] md:text-[16px]">
            {fruit.body}
          </p>

          <dl className="fruit-reveal mt-12 border-t border-cream/10">
            {fruit.notes.map((note) => (
              <div key={note.label} className="flex items-baseline justify-between gap-6 border-b border-cream/10 py-4">
                <dt className="type-label text-[9px] text-sand/55">{note.label}</dt>
                <dd className="type-label text-right text-[9px] text-cream/70">{note.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="flex justify-center lg:justify-end">
            <div ref={fruitRef} className="will-change-transform" data-cursor="VIEW">
              <PricklyPear
                className="h-[42vh] w-auto max-h-[560px] md:h-[54vh] lg:h-[68vh] lg:max-h-[760px]"
                ariaLabel="Prickly pear fruit, one whole and one sliced open"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
