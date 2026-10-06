import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useHasFinePointer } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'

type CursorState = 'default' | 'hover' | 'label'

/**
 * Desktop-only custom cursor. The dot tracks tightly, the ring lags behind, and
 * any element carrying `data-cursor="VIEW" | "EXPLORE"` expands the ring into a
 * filled label. Never mounted on touch devices or under reduced-motion.
 */
export function CustomCursor() {
  const fine = useHasFinePointer()
  const reduced = useReducedMotion()
  const enabled = fine && !reduced

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<CursorState>('default')
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!enabled) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.body.classList.add('has-custom-cursor')
    gsap.set([dot, ring], { opacity: 0 })

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' })

    let visible = false

    const onMove = (event: MouseEvent) => {
      if (!visible) {
        visible = true
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
      }
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)
    }

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target || typeof target.closest !== 'function') return

      const labelled = target.closest<HTMLElement>('[data-cursor]')
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? 'VIEW')
        setState('label')
        return
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select, label')
      setLabel('')
      setState(interactive ? 'hover' : 'default')
    }

    const onLeave = () => {
      visible = false
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" data-state={state} aria-hidden="true">
        <span className="cursor-label">{state === 'label' ? label : ''}</span>
      </div>
    </>
  )
}
