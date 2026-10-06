import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { brand, navigation } from '../data/content'
import { scrollToSection, scrollToTop } from '../hooks/useLenis'

/**
 * Minimal editorial navigation.
 * Transparent over the hero, then a dark translucent bar with a blur once the
 * visitor starts scrolling — and it tightens up while doing so.
 */
export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setScrolled(window.scrollY > 48)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (target: string) => {
    setOpen(false)
    // Let the overlay begin closing before the smooth scroll takes over.
    window.setTimeout(() => scrollToSection(target), 10)
  }

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 border-b transition-all duration-700 ease-cinematic',
          scrolled
            ? 'border-cream/10 bg-ink/75 py-3 backdrop-blur-xl'
            : 'border-transparent bg-transparent py-5 sm:py-7',
        ].join(' ')}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={scrollToTop}
            className="type-label text-[9px] text-cream/90 transition-all duration-700 ease-cinematic hover:text-cream sm:text-[10px]"
            style={{ letterSpacing: scrolled ? '0.22em' : '0.3em' }}
            aria-label={`${brand.wordmark} — back to top`}
          >
            {brand.wordmark}
          </button>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {navigation.links.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => go(link.target)}
                className="link-line type-label text-[10px] text-cream/60 transition-colors duration-500 hover:text-cream"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(navigation.cta.target)}
              data-cursor="EXPLORE"
              className="cta hidden py-3 text-[10px] md:inline-flex"
              aria-label={`${navigation.cta.label} — jump to the bottle`}
            >
              <span>{navigation.cta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors duration-500 hover:border-magenta hover:text-cream md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ y: '-102%' }}
            animate={{ y: 0 }}
            exit={{ y: '-102%' }}
            transition={{ duration: 0.75, ease: [0.16, 0.84, 0.28, 1] }}
            className="grain fixed inset-0 z-40 flex flex-col justify-center bg-ink px-7 pb-14 pt-28 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {[...navigation.links, navigation.cta].map((link, i) => (
                <motion.button
                  key={link.target}
                  type="button"
                  onClick={() => go(link.target)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24 + i * 0.07, duration: 0.7, ease: [0.16, 0.84, 0.28, 1] }}
                  className="type-display serif border-b border-cream/10 py-5 text-left"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="type-label mt-12 text-[10px] text-sand/60"
            >
              {brand.tagline}
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
