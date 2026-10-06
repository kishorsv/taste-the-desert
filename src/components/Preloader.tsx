import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { preloader } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

type PreloaderProps = {
  /** Fired the moment the curtain starts lifting, so the hero intro can overlap. */
  onReveal: () => void
}

/**
 * Minimal cinematic loader. Deliberately short — if the page is already warm it
 * gets out of the way immediately.
 */
export function Preloader({ onReveal }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    document.body.style.overflow = 'hidden'

    const release = () => {
      document.body.style.overflow = ''
    }

    if (reduced) {
      release()
      onReveal()
      setHidden(true)
      return
    }

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.pre-word > span')
      const tl = gsap.timeline({
        defaults: { ease: 'expo.out' },
        onComplete: () => setHidden(true),
      })

      tl.set(root, { autoAlpha: 1 })
        .fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
        .fromTo(words, { yPercent: 118 }, { yPercent: 0, duration: 1, stagger: 0.08 }, 0.1)
        // `preloader.note` is rendered `sr-only` for assistive tech, so it is
        // deliberately never tweened — only the visible status line animates.
        .fromTo('.pre-status', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.6)
        .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.15, ease: 'power2.inOut' }, 0.3)
        .to({}, { duration: 0.25 })
        .addLabel('lift')
        .call(() => {
          release()
          onReveal()
        }, undefined, 'lift')
        .to('.pre-status, .pre-bar', { opacity: 0, duration: 0.45, ease: 'power2.in' }, 'lift')
        .to(
          words,
          { yPercent: -118, duration: 0.85, stagger: 0.05, ease: 'power3.inOut' },
          'lift+=0.05',
        )
        .to(
          root,
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' },
          'lift+=0.35',
        )
    }, root)

    return () => {
      release()
      ctx.revert()
    }
  }, [onReveal, reduced])

  if (hidden) return null

  return (
    <div
      ref={rootRef}
      className="grain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      role="status"
      aria-live="polite"
      aria-label={`${preloader.status}`}
    >
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <p className="sr-only">{preloader.note}</p>

        <p className="type-title serif" aria-hidden="true">
          {preloader.lines.map((line) => (
            <span key={line} className="pre-word mask block">
              <span>{line}</span>
            </span>
          ))}
        </p>

        <div className="pre-bar mt-6 h-px w-[180px] overflow-hidden bg-cream/15 sm:w-[260px]">
          <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-magenta" />
        </div>

        <span className="pre-status type-label mt-4 text-[9px] text-sand/45">{preloader.status}</span>
      </div>
    </div>
  )
}
