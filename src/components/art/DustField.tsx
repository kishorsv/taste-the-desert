import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type DustFieldProps = {
  /** Number of motes. Keep modest — this is a continuous animation. */
  count?: number
  className?: string
}

const seed = (i: number, salt: number) => {
  const value = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return value - Math.floor(value)
}

/**
 * Atmospheric dust. Slow, low-opacity motes drifting upward — the cheapest way
 * to make a dark plate feel like air rather than a flat background.
 * Fully disabled under prefers-reduced-motion.
 */
export function DustField({ count = 30, className }: DustFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container || reduced) return

    const motes = Array.from(container.children) as HTMLElement[]
    const tweens = motes.map((mote, i) => {
      const duration = 9 + seed(i, 3) * 12
      return gsap.to(mote, {
        y: -(60 + seed(i, 5) * 150),
        x: `+=${(seed(i, 7) - 0.5) * 70}`,
        opacity: 0.05 + seed(i, 9) * 0.35,
        duration,
        delay: seed(i, 11) * 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        paused: true,
      })
    })

    // Only run the loop while the layer is on screen.
    let observer: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          const shouldPlay = entry.isIntersecting
          tweens.forEach((tween) => (shouldPlay ? tween.resume() : tween.pause()))
        },
        { threshold: 0 },
      )
      observer.observe(container)
    } else {
      tweens.forEach((tween) => tween.resume())
    }

    return () => {
      observer?.disconnect()
      tweens.forEach((tween) => tween.kill())
      gsap.set(motes, { clearProps: 'all' })
    }
  }, [count, reduced])

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const size = 1 + seed(i, 1) * 3.2
        return (
          <span
            key={i}
            className="absolute rounded-full bg-sand"
            style={{
              left: `${seed(i, 2) * 100}%`,
              top: `${20 + seed(i, 4) * 80}%`,
              width: `${size}px`,
              height: `${size}px`,
              opacity: 0.08 + seed(i, 6) * 0.22,
              willChange: 'transform, opacity',
            }}
          />
        )
      })}
    </div>
  )
}
