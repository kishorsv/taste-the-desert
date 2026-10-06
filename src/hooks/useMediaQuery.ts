import { useEffect, useState } from 'react'

/**
 * Subscribes to a CSS media query and re-renders when it changes.
 * Returns `false` during SSR / before the first effect on the client.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const mql = window.matchMedia(query)
    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches)

    setMatches(mql.matches)
    mql.addEventListener('change', handleChange)
    return () => mql.removeEventListener('change', handleChange)
  }, [query])

  return matches
}

/** Convenience breakpoint helpers that match the Tailwind config. */
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)')
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')
export const useIsTouch = () => useMediaQuery('(hover: none), (pointer: coarse)')
export const useHasFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')
