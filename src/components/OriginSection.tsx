import { useRef } from 'react'
import { origin } from '../data/content'
import { LandscapePlate } from './art/LandscapePlate'
import { expandFrame, drawRule } from '../animations/transitions'
import { maskReveal } from '../animations/typography'
import { gsap, revealGroup } from '../animations/scroll'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * SECTION 02 — ORIGIN.
 * A small frame opens into a wide cinematic landscape as the section is
 * scrolled: the camera pulls back and the desert fills the screen.
 */
export function OriginSection() {
  const rootRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const plateRef = useRef<HTMLDivElement>(null)
  const ruleRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.origin-line .mask > span', { stagger: 0.1 })
      revealGroup(scope, '.origin-reveal', { y: 28, stagger: 0.09 })
      drawRule(ruleRef.current, scope)

      expandFrame(frameRef.current, scope, { from: 0.72, lift: 6 })

      if (!reduced && plateRef.current) {
        gsap.fromTo(
          plateRef.current,
          { scale: 1.04 },
          {
            scale: 1.14,
            ease: 'none',
            scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }
    },
    [reduced],
  )

  return (
    <section
      id={origin.id}
      ref={rootRef}
      className="relative overflow-hidden bg-ink pb-[16vh] pt-[16vh] md:pb-[20vh] md:pt-[22vh]"
      aria-labelledby="origin-title"
    >
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <p className="origin-reveal type-label text-[10px] text-sand/60">{origin.eyebrow}</p>

        <h2 id="origin-title" className="origin-line type-display mt-8 max-w-[15ch] md:mt-12">
          {origin.statement.map((line) => (
            <span key={line} className="mask block">
              <span>{line}</span>
            </span>
          ))}
        </h2>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <div ref={ruleRef} className="rule md:col-span-5 md:self-start" />
          <p className="origin-reveal type-body max-w-[46ch] text-[15px] md:col-span-6 md:col-start-7 md:text-[16px]">
            {origin.body}
          </p>
        </div>
      </div>

      {/* Wide cinematic plate */}
      <div className="mt-[10vh] px-3 sm:px-5 lg:px-8">
        <div
          ref={frameRef}
          className="relative mx-auto h-[46vh] w-full max-w-[1680px] overflow-hidden bg-brown-deep will-change-transform md:h-[72vh]"
        >
          <div ref={plateRef} className="absolute inset-[-8%] will-change-transform">
            <LandscapePlate tone="dawn" motif="cactus" className="h-full w-full" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/40" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
            <p className="type-label text-[9px] text-cream/55">{origin.caption}</p>
            <p className="type-label hidden text-[9px] text-cream/40 sm:block" aria-hidden="true">
              02 / 10
            </p>
          </div>
        </div>
      </div>

      {/* Facts */}
      <div className="mx-auto mt-[10vh] max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-1 gap-8 border-t border-cream/10 pt-10 sm:grid-cols-3">
          {origin.facts.map((fact) => (
            <div key={fact.label} className="origin-reveal">
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="serif block text-[clamp(2rem,3.4vw,3.25rem)] leading-none text-cream">
                  {fact.value}
                </span>
                <span className="type-label mt-3 block text-[9px] text-sand/55">{fact.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
