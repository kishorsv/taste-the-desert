import { useMediaQuery } from './useMediaQuery'

/**
 * True when the visitor has asked the OS for reduced motion.
 * Every animation module in `src/animations` checks this and degrades to
 * simple fades / static states.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
