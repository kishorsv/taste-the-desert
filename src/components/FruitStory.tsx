import { useRef } from 'react'
import { story, type HorizontalTone } from '../data/content'
import { LandscapePlate, type PlateMotif } from './art/LandscapePlate'
import { gsap } from '../animations/scroll'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

const STAGE_VISUALS: { tone: HorizontalTone; motif: PlateMotif }[] = [
  { tone: 'dusk', motif: 'cactus' },
  { tone: 'rose', motif: 'sprig' },
  { tone: 'magenta', motif: 'pour' },
  { tone: 'ink', motif: 'glass' },
]

/**
 * SECTION 03 — THE FRUIT.
 * One pinned scene, four movements. Harvest → Press → Pour → Taste cross-fade
 * as a single continuous shot rather than four separate cards.
 */
export function FruitStory() {
  const rootRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      const panels = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('.story-panel'))
      const texts = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('.story-text'))
      const marks = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('.story-mark'))
      const progress = scope.querySelector<HTMLElement>('.story-progress')
      const total = panels.length

      if (total === 0) return

      gsap.set(panels, { opacity: 0 })
      gsap.set(marks, { opacity: 0.28 })

      // Under reduced motion the cross-fading copy is not rendered at all (the
      // stages render as a readable stack instead), so `texts` is empty here —
      // touching it would hand GSAP an empty array and an `undefined` element.
      if (reduced) {
        gsap.set(panels, { opacity: 1 })
        gsap.set(marks, { opacity: 1 })
        return
      }

      if (texts.length === 0) return

      gsap.set(texts, { opacity: 0, y: 22 })
      gsap.set(panels[0], { opacity: 1 })
      gsap.set(texts[0], { opacity: 1, y: 0 })
      gsap.set(marks[0], { opacity: 1 })

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: `+=${total * 95}%`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      for (let i = 1; i < total; i += 1) {
        const at = i - 0.34
        timeline
          .to(panels[i - 1], { opacity: 0, duration: 0.34 }, at)
          .to(panels[i], { opacity: 1, duration: 0.34 }, at)
          .to(texts[i - 1], { opacity: 0, y: -20, duration: 0.26 }, at)
          .to(texts[i], { opacity: 1, y: 0, duration: 0.4 }, at + 0.06)
          .to(marks[i - 1], { opacity: 0.28, duration: 0.34 }, at)
          .to(marks[i], { opacity: 1, duration: 0.34 }, at)
      }

      // Hold on the final frame so "TASTE" lands.
      timeline.to({}, { duration: 1 }, total - 1)

      if (progress) {
        timeline.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: total, ease: 'none' }, 0)
      }
    },
    [reduced],
  )

  return (
    <section
      id={story.id}
      ref={rootRef}
      className={
        // With reduced motion there is no cross-fade, so the section grows to
        // fit all four stages as a readable stack instead of pinning a viewport.
        reduced
          ? 'relative w-full overflow-hidden bg-ink'
          : 'relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink'
      }
      aria-labelledby="story-title"
    >
      {/* Panels */}
      <div className="absolute inset-0">
        {story.stages.map((stage, index) => (
          <div key={stage.index} className="story-panel absolute inset-0 opacity-0 will-change-[opacity]">
            <LandscapePlate
              tone={STAGE_VISUALS[index].tone}
              motif={STAGE_VISUALS[index].motif}
              className="h-full w-full"
            />
            {/* Light enough that the plate artwork still reads through it. */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/30 to-ink/55" />
          </div>
        ))}
        <div className="grain vignette absolute inset-0" />
      </div>

      {/*
        Chrome. `pt-24`/`lg:pt-28` clears the fixed navigation bar so the
        eyebrow is never hidden underneath it.
      */}
      <div
        className={[
          'relative z-10 flex flex-col justify-between gap-10 p-5 pt-24 sm:p-8 sm:pt-24 lg:p-12 lg:pt-28',
          reduced ? 'min-h-[100svh]' : 'h-full',
        ].join(' ')}
      >
        <header>
          <p className="type-label text-[10px] text-sand/60">{story.eyebrow}</p>
          <h2 id="story-title" className="type-display mt-4">
            {story.title}
          </h2>
        </header>

        {/* Reduced motion: every stage reads as its own block, in order. */}
        {reduced ? (
          <ol className="flex flex-col gap-8 sm:gap-10" aria-label="Process stages">
            {story.stages.map((stage, index) => (
              <li key={stage.index} className="max-w-[46ch]">
                <span className="type-index text-magenta">{stage.index}</span>
                <h3 className="type-title mt-3">{stage.title}</h3>
                <p className="type-body mt-3 max-w-[38ch] text-[14px] sm:text-[15px]">{stage.line}</p>
                {index < story.stages.length - 1 ? (
                  <span className="rule mt-6 block" aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}

        <div className="flex items-end justify-between gap-6">
          <p className="type-label max-w-[22ch] text-[9px] leading-[2] text-cream/40">{story.intro}</p>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="relative hidden h-px w-[110px] overflow-hidden bg-cream/15 sm:block lg:w-[160px]">
              <span className="story-progress absolute inset-0 origin-left scale-x-0 bg-magenta" />
            </span>
            {/* Decorative tick marks — the stage copy itself carries the meaning. */}
            <ol className="flex items-center gap-3 sm:gap-4" aria-hidden="true">
              {story.stages.map((stage) => (
                <li key={stage.index} className="story-mark type-index text-[10px] text-cream/30">
                  {stage.index}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Stage copy — cross-fades with the plates (motion only) */}
      {!reduced ? (
        <div className="pointer-events-none absolute inset-0 z-20">
          {story.stages.map((stage) => (
            <div
              key={stage.index}
              className="story-text absolute bottom-[26vh] left-5 max-w-[min(30ch,88vw)] opacity-0 sm:left-8 lg:left-12"
            >
              <span className="type-index text-magenta">{stage.index}</span>
              <h3 className="type-title mt-3">{stage.title}</h3>
              <p className="type-body mt-4 max-w-[34ch] text-[14px] sm:text-[15px]">{stage.line}</p>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}
