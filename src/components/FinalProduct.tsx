import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { finalProduct } from '../data/content'
import { GlassDrink } from './art/GlassDrink'
import { gsap, revealGroup } from '../animations/scroll'
import { maskReveal } from '../animations/typography'
import { useGsapContext } from '../hooks/useGsapContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../hooks/useLenis'

/**
 * SECTION 09 — THE BOTTLE.
 * A single spotlight, a single object. The frame reads as a campaign still:
 * near-black room, one warm cone of light, the drink lit from behind.
 */
export function FinalProduct() {
  const rootRef = useRef<HTMLElement>(null)
  const glassRef = useRef<HTMLDivElement>(null)
  const beamRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGsapContext(
    rootRef,
    (scope) => {
      maskReveal(scope, '.product-line .mask > span', { stagger: 0.1 })
      revealGroup(scope, '.product-reveal', { y: 26, stagger: 0.08, start: 'top 74%' })

      if (reduced) {
        gsap.set(glassRef.current, { opacity: 1, scale: 1, y: 0 })
        gsap.set(beamRef.current, { opacity: 1 })
        return
      }

      // Product plate reveal + slow scale as the section passes
      gsap.fromTo(
        glassRef.current,
        { opacity: 0, scale: 0.92, yPercent: 4 },
        {
          opacity: 1,
          scale: 1.06,
          yPercent: -2,
          ease: 'none',
          scrollTrigger: { trigger: scope, start: 'top 82%', end: 'bottom top', scrub: true },
        },
      )

      // The spotlight widens as you approach the product
      gsap.fromTo(
        beamRef.current,
        { opacity: 0.35, scale: 0.9 },
        {
          opacity: 1,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: scope, start: 'top 90%', end: 'center center', scrub: true },
        },
      )
    },
    [reduced],
  )

  return (
    <section
      id={finalProduct.id}
      ref={rootRef}
      className="relative overflow-hidden bg-ink pb-[16vh] pt-[16vh] md:pb-[20vh] md:pt-[20vh]"
      aria-labelledby="product-title"
    >
      {/* Spotlight cone */}
      <div ref={beamRef} className="pointer-events-none absolute inset-x-0 top-0 h-[76%] will-change-transform">
        <div
          className="absolute left-1/2 top-0 h-full w-full max-w-[1400px] -translate-x-1/2"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,227,176,0.16) 0%, rgba(11,8,9,0) 78%)',
            clipPath: 'polygon(41% 0%, 59% 0%, 100% 100%, 0% 100%)',
          }}
        />
        <div
          className="absolute left-1/2 top-[46%] h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,61,119,0.24) 0%, rgba(126,27,58,0.1) 46%, rgba(11,8,9,0) 72%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1680px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <p className="product-reveal type-label text-[10px] text-sand/60">{finalProduct.eyebrow}</p>

        <h2 id="product-title" className="product-line type-display mt-7">
          {finalProduct.headline.map((line) => (
            <span key={line} className="mask block">
              <span>{line}</span>
            </span>
          ))}
        </h2>

        <div
          ref={glassRef}
          className="relative my-[6vh] flex justify-center will-change-transform md:my-[8vh]"
          data-cursor="VIEW"
        >
          <div
            className="absolute bottom-[4%] left-1/2 h-[10%] w-[62%] -translate-x-1/2 rounded-[50%]"
            style={{ background: 'radial-gradient(ellipse, rgba(216,30,91,0.28) 0%, rgba(11,8,9,0) 72%)' }}
          />
          <GlassDrink
            className="h-[40vh] max-h-[620px] w-auto md:h-[54vh] md:max-h-[720px]"
            ariaLabel="A glass of cold-pressed prickly pear, lit by a single warm spotlight"
          />
        </div>

        <p className="product-reveal type-body max-w-[38ch] text-[14px] md:text-[15px]">{finalProduct.body}</p>

        <div className="product-reveal mt-9 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
          <button
            type="button"
            data-cursor="EXPLORE"
            onClick={() => scrollToSection('closing')}
            className="cta"
          >
            <span>{finalProduct.primaryCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('journey')}
            className="link-line type-label text-[9.5px] text-cream/60 transition-colors duration-500 hover:text-cream"
          >
            {finalProduct.secondaryCta}
          </button>
        </div>
      </div>
    </section>
  )
}
