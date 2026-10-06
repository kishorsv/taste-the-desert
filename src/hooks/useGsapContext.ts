import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'

/**
 * Runs a GSAP setup function inside a `gsap.context` scoped to `scopeRef` and
 * reverts it on unmount. Every section uses this so ScrollTriggers, tweens and
 * inline styles are always cleaned up — no duplicated instances, no leaks.
 *
 * The setup function may return a cleanup callback (for imperative listeners);
 * GSAP invokes it when the context is reverted.
 */
export function useGsapContext<T extends HTMLElement>(
  scopeRef: RefObject<T>,
  setup: (scope: T) => void | (() => void),
  deps: unknown[] = [],
): void {
  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope) return

    const context = gsap.context(() => setup(scope), scope)
    return () => context.revert()
    // `setup` is recreated every render by design; the deps array is the contract.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

