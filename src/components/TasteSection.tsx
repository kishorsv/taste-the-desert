import { useRef } from 'react'
import { taste } from '../data/content'
import { DustField } from './art/DustField'
import { GlassDrink } from './art/GlassDrink'
import { gsap } from '../animations/scroll'
import { maskReveal } from '../animations/typography'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useHasFinePointer } from '../hooks/useMediaQuery'

/**
 * SECTION 08 — THE TASTE.
 * Full-screen sensory moment. Three depth planes respond to the pointer:
 * background ±10px, midground ±6px, product ±3px. Disabled on touch devices
 * and under reduced-motion.
 */
export function TasteSection() {
  const rootRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const midRef = useRef<HTMLDivElement>(null)
  const productRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const finePointer = useHasFinePointer()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.taste-line .mask > span', { stagger: 0.1 })

      gsap.fromTo(
        scope.querySelectorAll('.taste-reveal'),
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope, start: 'top 68%', once: true },
        },
      )

      if (reduced || !finePointer) return

      const planes = [
        { el: bgRef.current, x: 10, y: 8 },
        { el: midRef.current, x: 6, y: 5 },
        { el: productRef.current, x: 3, y: 2 },
      ].filter((plane): plane is { el: HTMLDivElement; x: number; y: number } => Boolean(plane.el))

      if (planes.length === 0) return

      const movers = planes.map((plane) => ({
        moveX: gsap.quickTo(plane.el, 'x', { duration: 1, ease: 'power3.out' }),
        moveY: gsap.quickTo(plane.el, 'y', { duration: 1, ease: 'power3.out' }),
        maxX: plane.x,
        maxY: plane.y,
      }))

      const onMove = (event: MouseEvent) => {
        const relX = event.clientX / window.innerWidth - 0.5
        const relY = event.clientY / window.innerHeight - 0.5
        movers.forEach((mover) => {
          mover.moveX(relX * mover.maxX)
          mover.moveY(relY * mover.maxY)
        })
      }

      const onLeave = () => {
        movers.forEach((mover) => {
          mover.moveX(0)
          mover.moveY(0)
        })
      }

      scope.addEventListener('mousemove', onMove, { passive: true })
      scope.addEventListener('mouseleave', onLeave)

      return () => {
        scope.removeEventListener('mousemove', onMove)
        scope.removeEventListener('mouseleave', onLeave)
      }
    },
    [reduced, finePointer],
  )

  return (
    <section
      id={taste.id}
      ref={rootRef}
      className="relative flex h-[100svh] min-h-[600px] w-full flex-col items-center justify-center overflow-hidden bg-ink"
      aria-labelledby="taste-title"
    >
      {/* Depth plane 01 */}
      <div ref={bgRef} className="pointer-events-none absolute inset-[-6%] will-change-transform">
        <div
          className="absolute left-1/2 top-[62%] h-[110vh] w-[110vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(216,30,91,0.26) 0%, rgba(126,27,58,0.12) 42%, rgba(11,8,9,0) 70%)',
          }}
        />
        <DustField className="absolute inset-0" count={24} />
      </div>

      {/* Depth plane 02 */}
      <div ref={midRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <div
          className="absolute -left-[8%] top-[18%] h-[34vh] w-[34vh] rounded-full md:h-[44vh] md:w-[44vh]"
          style={{
            background: 'radial-gradient(circle, rgba(157,184,90,0.14) 0%, rgba(11,8,9,0) 68%)',
            filter: 'blur(18px)',
          }}
        />
        <div
          className="absolute -right-[6%] bottom-[14%] h-[30vh] w-[30vh] rounded-full md:h-[40vh] md:w-[40vh]"
          style={{
            background: 'radial-gradient(circle, rgba(255,61,119,0.18) 0%, rgba(11,8,9,0) 68%)',
            filter: 'blur(22px)',
          }}
        />
      </div>

      {/* Headline */}
      <div className="relative z-20 px-5 text-center">
        <p className="taste-reveal type-label text-[10px] text-sand/60">{taste.eyebrow}</p>
        <h2 id="taste-title" className="taste-line type-display mt-6">
          <span className="mask block">
            <span>TASTE THE WILD.</span>
          </span>
        </h2>
      </div>

      {/* Depth plane 03 — the product */}
      <div
        ref={productRef}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
      >
        <GlassDrink
          className="mt-[16vh] h-[40vh] max-h-[600px] w-auto md:mt-[14vh] md:h-[54vh] md:max-h-[700px]"
          ariaLabel={null}
        />
      </div>

      {/* Supporting copy */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1680px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="taste-reveal type-body max-w-[40ch] text-[14px] md:text-[15px]">{taste.body}</p>

          <ul className="taste-reveal flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Tasting notes">
            {taste.hints.map((hint) => (
              <li key={hint} className="type-label text-[9px] text-cream/45">
                {hint}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
