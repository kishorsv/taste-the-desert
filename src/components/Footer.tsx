import { useRef } from 'react'
import { brand, footer } from '../data/content'
import { revealGroup } from '../animations/scroll'
import { maskReveal } from '../animations/typography'
import { useGsapContext } from '../hooks/useGsapContext'
import { scrollToSection } from '../hooks/useLenis'
import { useReducedMotion } from '../hooks/useReducedMotion'

/** Minimal editorial footer — the campaign sign-off. */
export function Footer() {
  const rootRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.footer-mark .mask > span', { stagger: 0.08, start: 'top 92%' })
      revealGroup(scope, '.footer-reveal', { y: 20, stagger: 0.07, start: 'top 92%' })
    },
    [reduced],
  )

  return (
    <footer
      ref={rootRef}
      className="relative border-t border-cream/10 bg-ink px-5 pb-10 pt-[12vh] sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="footer-mark type-display serif max-w-[12ch] text-cream">
              <span className="mask block">
                <span>Taste</span>
              </span>
              <span className="mask block">
                <span>the desert.</span>
              </span>
            </p>
            <p className="footer-reveal type-body mt-6 max-w-[32ch] text-[14px]">{brand.tagline}</p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} className="md:col-span-3" aria-label={column.title}>
              <h2 className="footer-reveal type-label text-[9px] text-sand/55">{column.title}</h2>
              <ul className="mt-6 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.target} className="footer-reveal">
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.target)}
                      className="link-line text-[14px] text-cream/70 transition-colors duration-500 hover:text-cream"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="footer-reveal type-label text-[9px] text-cream/35">
            © {brand.year} {brand.name}. Crafted in the wild.
          </p>

          <ul className="footer-reveal flex flex-wrap gap-x-7 gap-y-3">
            {footer.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-line type-label text-[9px] text-cream/50 transition-colors duration-500 hover:text-cream"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="footer-reveal type-label mt-6 text-[9px] text-cream/22">{footer.legal}</p>
      </div>
    </footer>
  )
}
