import { useRef } from 'react'
import { horizontal } from '../data/content'
import { LandscapePlate, type PlateMotif } from './art/LandscapePlate'
import { gsap } from '../animations/scroll'
import { useGsapContext } from '../hooks/useGsapContext'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'

const MOTIFS: PlateMotif[] = ['cactus', 'sprig', 'fruit', 'ice', 'pour', 'glass']

/**
 * SECTION 05 — THE JOURNEY.
 * Desktop: vertical scroll drives a pinned horizontal track.
 * Mobile / tablet: the same story becomes a vertical scroll — never forced.
 */
export function HorizontalStory() {
  const rootRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const isDesktop = useIsDesktop()
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      const track = trackRef.current
      if (!track || !isDesktop || reduced) return

      const distance = () => Math.max(track.scrollWidth - window.innerWidth, 1)

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.4}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: scope,
              start: 'top top',
              end: () => `+=${distance() + window.innerHeight * 0.4}`,
              scrub: true,
            },
          },
        )
      }
    },
    [isDesktop, reduced],
  )

  return (
    <section
      id={horizontal.id}
      ref={rootRef}
      className="relative isolate w-full overflow-hidden bg-ink lg:h-[100svh]"
      aria-labelledby="journey-title"
    >
      {/* `pt` clears the fixed nav; the track's `pt` clears this header. */}
      <header className="relative z-20 mx-auto max-w-[1680px] px-5 pb-4 pt-[14vh] sm:px-8 lg:absolute lg:inset-x-0 lg:top-0 lg:px-12 lg:pt-[10vh]">
        <p className="type-label text-[10px] text-sand/60">{horizontal.eyebrow}</p>
        <h2 id="journey-title" className="type-title mt-4 max-w-[18ch]">
          Six frames, one long afternoon.
        </h2>
      </header>

      {/*
        Desktop: the track reserves the header band (`pt`) and the progress bar
        band (`pb`) so a card can never slide underneath either of them.
        Cards fill that band with `lg:h-full`, letting the artwork take the
        remaining height after the caption — no fixed magic numbers.
      */}
      <div
        ref={trackRef}
        className="flex w-full flex-col gap-14 px-5 pb-[12vh] pt-8 sm:px-8 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-12 lg:pb-[13vh] lg:pt-[32vh] lg:will-change-transform"
      >
        {horizontal.items.map((item, index) => (
          <article
            key={item.index}
            className="flex w-full shrink-0 flex-col lg:h-full lg:w-[38vw] lg:max-w-[620px] lg:justify-end"
          >
            <div
              className="relative h-[40vh] w-full overflow-hidden bg-brown-deep lg:h-auto lg:min-h-0 lg:flex-1"
              data-cursor="VIEW"
            >
              <LandscapePlate tone={item.tone} motif={MOTIFS[index]} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/25 to-ink/45" />
              <span className="type-index absolute left-5 top-5 text-[10px] text-cream/55">{item.index}</span>
            </div>

            <div className="mt-6 lg:mt-8">
              <h3 className="type-title">{item.title}</h3>
              <p className="type-body mt-3 max-w-[34ch] text-[14px] md:text-[15px]">{item.line}</p>
            </div>
          </article>
        ))}

        <div className="hidden w-[36vw] shrink-0 flex-col justify-center lg:flex">
          <span className="type-display serif text-cream/90">A taste born</span>
          <span className="type-display serif-italic text-magenta">from the wild.</span>
        </div>
      </div>

      {/* Horizontal progress (desktop) */}
      <div className="pointer-events-none absolute bottom-[7vh] left-12 right-12 z-20 hidden lg:block">
        <span className="relative block h-px w-full overflow-hidden bg-cream/12">
          <span ref={progressRef} className="absolute inset-0 origin-left scale-x-0 bg-magenta" />
        </span>
      </div>
    </section>
  )
}
