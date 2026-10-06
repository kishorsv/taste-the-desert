import { useRef } from 'react'
import { ingredients, type HorizontalTone } from '../data/content'
import { LandscapePlate, type PlateMotif } from './art/LandscapePlate'
import { gsap } from '../animations/scroll'
import { maskReveal } from '../animations/typography'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

const VISUALS: { tone: HorizontalTone; motif: PlateMotif }[] = [
  { tone: 'magenta', motif: 'fruit' },
  { tone: 'lime', motif: 'sprig' },
  { tone: 'ink', motif: 'ice' },
  { tone: 'sand', motif: 'cactus' },
]

/**
 * SECTION 07 — INGREDIENTS.
 * Four ingredients told as an editorial spread: alternating full-height plates,
 * oversized type, and a short line that does the work of a paragraph.
 */
export function Ingredients() {
  const rootRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.ing-title .mask > span', { stagger: 0.1 })

      gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('.ing-row')).forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: reduced ? 0 : 52 },
          {
            opacity: 1,
            y: 0,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 84%', once: true },
          },
        )
      })
    },
    [reduced],
  )

  return (
    <section
      id={ingredients.id}
      ref={rootRef}
      className="relative bg-ink pb-[14vh] pt-[16vh] md:pb-[16vh] md:pt-[20vh]"
      aria-labelledby="ingredients-title"
    >
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
        <p className="type-label text-[10px] text-sand/60">{ingredients.eyebrow}</p>

        <h2 id="ingredients-title" className="ing-title type-display mt-7 max-w-[16ch]">
          <span className="mask block">
            <span>FOUR THINGS.</span>
          </span>
          <span className="mask block">
            <span>NOTHING ELSE.</span>
          </span>
        </h2>

        <div className="mt-[10vh]">
          {ingredients.items.map((item, index) => {
            const visual = VISUALS[index]
            const flipped = index % 2 === 1

            return (
              <article key={item.name} className="ing-row group border-t border-cream/10 py-10 md:py-14">
                <div
                  className={`flex flex-col gap-8 md:items-center md:gap-12 ${
                    flipped ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  <div className="md:w-[42%]">
                    <div
                      className="relative h-[30vh] w-full overflow-hidden bg-brown-deep md:h-[40vh]"
                      data-cursor="VIEW"
                    >
                      <LandscapePlate
                        tone={visual.tone}
                        motif={visual.motif}
                        className="h-full w-full transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    </div>
                  </div>

                  <div className="md:w-[58%]">
                    <div className="flex items-baseline gap-5">
                      <span className="type-index text-magenta">{item.index}</span>
                      <span className="rule hidden flex-1 md:block" />
                    </div>

                    <h3 className="type-title mt-5">{item.name}</h3>

                    <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
                      {item.words.map((word) => (
                        <span key={word} className="serif text-[clamp(1.1rem,1.5vw,1.5rem)] text-cream/75">
                          {word}
                        </span>
                      ))}
                    </p>

                    <p className="type-body mt-5 max-w-[42ch] text-[14px] md:text-[15px]">{item.note}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
