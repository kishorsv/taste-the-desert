import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { hero } from '../data/content'
import { CactusCluster } from './art/CactusCluster'
import { DesertBackdrop } from './art/DesertBackdrop'
import { DustField } from './art/DustField'
import { GlassDrink } from './art/GlassDrink'
import { heroIntro, heroScroll, type HeroRefs } from '../animations/hero'
import { gsap } from '../animations/scroll'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../hooks/useLenis'
import { useIsDesktop } from '../hooks/useMediaQuery'

type HeroProps = {
  /** Flipped to `true` by the preloader when the curtain starts lifting. */
  start: boolean
}

export function Hero({ start }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const cameraRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const midRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const productRef = useRef<HTMLDivElement>(null)
  const foreRef = useRef<HTMLDivElement>(null)
  const typographyRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const wordARef = useRef<HTMLSpanElement>(null)
  const wordBRef = useRef<HTMLSpanElement>(null)
  const wordCRef = useRef<HTMLSpanElement>(null)
  const lineARef = useRef<HTMLSpanElement>(null)
  const lineBRef = useRef<HTMLSpanElement>(null)
  const lineCRef = useRef<HTMLSpanElement>(null)
  const supportRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)

  const reduced = useReducedMotion()
  const isDesktop = useIsDesktop()

  const collect = useCallback((): HeroRefs | null => {
    const root = rootRef.current
    const camera = cameraRef.current
    if (!root || !camera) return null

    const words = [wordARef.current, wordBRef.current, wordCRef.current].filter(Boolean) as HTMLElement[]
    const lines = [lineARef.current, lineBRef.current, lineCRef.current].filter(Boolean) as HTMLElement[]

    return {
      root,
      camera,
      bg: bgRef.current,
      mid: midRef.current,
      glow: glowRef.current,
      product: productRef.current,
      fore: foreRef.current,
      typography: typographyRef.current,
      words,
      lines,
      support: supportRef.current,
      scrollCue: scrollCueRef.current,
    }
  }, [])

  /* Paint-safe initial state — runs before the browser paints. */
  useLayoutEffect(() => {
    const refs = collect()
    if (!refs) return

    const layers = [refs.bg, refs.mid, refs.glow, refs.product, refs.fore].filter(Boolean) as HTMLElement[]
    gsap.set(layers, { opacity: 0 })
    gsap.set([refs.support, refs.scrollCue, labelRef.current].filter(Boolean) as HTMLElement[], {
      opacity: 0,
    })

    if (!reduced) gsap.set(refs.lines, { yPercent: 112 })
  }, [collect, reduced])

  /* Entrance — fires once the loader hands over. */
  useEffect(() => {
    if (!start) return
    const refs = collect()
    if (!refs) return

    const timeline = heroIntro(refs, reduced)
    const label = labelRef.current
    const timeout = window.setTimeout(() => {
      if (label) gsap.fromTo(label, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.15 })
    }, 320)

    return () => {
      window.clearTimeout(timeout)
      timeline.kill()
    }
  }, [start, reduced, collect])

  /* Scroll camera — pinned, scrubbed, killed on unmount. */
  useEffect(() => {
    const refs = collect()
    if (!refs) return

    const context = gsap.context(() => {
      heroScroll(refs, reduced)
    }, refs.root)

    return () => context.revert()
  }, [collect, reduced])

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink"
      aria-labelledby="hero-title"
    >
      <h1 id="hero-title" className="sr-only">
        Taste the Desert — a taste born from the wild.
      </h1>

      {/* ============================ CAMERA ============================ */}
      <div ref={cameraRef} className="absolute inset-0 will-change-transform">
        {/* ---------- BACKGROUND (0.15x) ---------- */}
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <DesertBackdrop tone="night" className="h-full w-full scale-[1.06]" sun />
          {hero.media.poster ? (
            <img
              src={hero.media.poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
              decoding="async"
            />
          ) : null}
          {hero.media.video && isDesktop ? (
            <video
              className="absolute inset-0 h-full w-full object-cover opacity-70"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={hero.media.poster ?? undefined}
              aria-hidden="true"
            >
              {hero.media.videoWebm ? <source src={hero.media.videoWebm} type="video/webm" /> : null}
              <source src={hero.media.video} type="video/mp4" />
            </video>
          ) : null}
          <div className="vignette absolute inset-0" />
        </div>

        {/* ---------- MIDGROUND (0.35x) ---------- */}
        <div ref={midRef} className="absolute inset-0 will-change-transform">
          <CactusCluster className="absolute -left-[8%] bottom-[-6%] h-[58%] w-auto md:-left-[4%] md:h-[70%]" />
          <CactusCluster
            flip
            className="absolute -right-[10%] bottom-[-8%] h-[50%] w-auto md:-right-[3%] md:h-[62%]"
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-[42%]"
            style={{
              background:
                'linear-gradient(to top, rgba(11,8,9,0.96) 0%, rgba(11,8,9,0.5) 44%, rgba(11,8,9,0) 100%)',
            }}
          />
        </div>

        {/* ---------- PRODUCT GLOW ---------- */}
        <div ref={glowRef} className="pointer-events-none absolute inset-0 will-change-transform">
          <div
            className="absolute left-1/2 top-[54%] h-[86vh] w-[86vh] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[76vh] md:w-[76vh]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,61,119,0.34) 0%, rgba(126,27,58,0.16) 42%, rgba(11,8,9,0) 72%)',
            }}
          />
        </div>

        {/* ---------- PRODUCT (0.65x) ---------- */}
        <div ref={productRef} className="absolute inset-0 flex items-center justify-center will-change-transform">
          <GlassDrink className="h-[34vh] max-h-[560px] w-auto translate-y-[3vh] md:h-[62vh] md:max-h-[780px] md:translate-y-0" />
        </div>

        {/* ---------- FOREGROUND (0.85x) ---------- */}
        <div ref={foreRef} className="pointer-events-none absolute inset-0 will-change-transform">
          <DustField className="absolute inset-0 overflow-hidden" count={30} />
          <div
            className="absolute -bottom-[14%] -left-[14%] hidden h-[46%] w-[46%] rounded-full md:block"
            style={{
              background: 'radial-gradient(circle, rgba(20,12,10,0.9) 0%, rgba(11,8,9,0) 68%)',
              filter: 'blur(28px)',
            }}
          />
          <div
            className="absolute -bottom-[10%] -right-[12%] hidden h-[42%] w-[42%] rounded-full md:block"
            style={{
              background: 'radial-gradient(circle, rgba(24,16,14,0.88) 0%, rgba(11,8,9,0) 66%)',
              filter: 'blur(30px)',
            }}
          />
        </div>

        <div className="grain vignette-strong pointer-events-none absolute inset-0" />
      </div>
      {/* ======================= TYPOGRAPHY (1x) ======================= */}
      <div ref={typographyRef} className="pointer-events-none absolute inset-0 z-30">
        {/*
          Mobile legibility scrim. The glass layer sits *above* the midground
          gradient, so without this the bottom copy prints straight over the
          drink. Desktop keeps the copy clear of the glass instead.
        */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] md:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(11,8,9,0.97) 0%, rgba(11,8,9,0.88) 46%, rgba(11,8,9,0) 100%)',
          }}
        />

        <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-between gap-6 px-5 pb-8 pt-[88px] sm:px-8 md:block md:px-0 md:pb-0 md:pt-0">
          {/* Headline — the words the glass sits between */}
          <div aria-hidden="true" className="flex flex-col md:contents">
            <span ref={wordARef} className="mask md:absolute md:left-[3.5vw] md:top-[17vh] lg:left-[4vw]">
              <span ref={lineARef} className="type-hero block">
                {hero.words.a}
              </span>
            </span>

            <span
              ref={wordBRef}
              className="mask md:absolute md:right-[3.5vw] md:top-[17vh] md:text-right lg:right-[4vw]"
            >
              <span ref={lineBRef} className="type-hero block">
                {hero.words.b}
              </span>
            </span>

            <span
              ref={wordCRef}
              className="mask md:absolute md:bottom-[23vh] md:right-[3.5vw] md:text-right lg:right-[4vw]"
            >
              <span ref={lineCRef} className="type-hero block">
                {hero.words.c}
              </span>
            </span>
          </div>

          {/* Bottom block */}
          <div className="flex flex-col gap-7 md:contents">
            {/*
              On mobile the kicker belongs with the bottom copy, not floating in
              the middle of the frame where the glass sits. From `md` up it is
              pulled back out to the top-centre position.
            */}
            <p
              ref={labelRef}
              className="type-label text-left text-[9px] text-sand/70 md:absolute md:left-1/2 md:top-[9vh] md:-translate-x-1/2 md:text-center"
            >
              {hero.label}
            </p>

            <div
              ref={supportRef}
              className="max-w-[330px] md:absolute md:bottom-[7vh] md:left-[3.5vw] md:w-[300px] lg:left-[4vw] lg:w-[340px]"
            >
              <div className="rule mb-4 hidden md:block" />
              <p className="type-label text-[9px] leading-[2.1] text-cream/50">
                {hero.description.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="type-body mt-4 hidden text-[12.5px] leading-[1.75] text-cream/45 lg:block">
                {hero.support}
              </p>
              <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <button
                  type="button"
                  data-cursor="EXPLORE"
                  onClick={() => scrollToSection(hero.primaryCta.target)}
                  className="cta"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection(hero.secondaryCta.target)}
                  className="link-line type-label text-[9.5px] text-cream/60 transition-colors duration-500 hover:text-cream"
                >
                  {hero.secondaryCta.label}
                </button>
              </div>
            </div>

            {/* Scroll cue */}
            <div
              ref={scrollCueRef}
              className="flex items-center justify-center gap-3 md:absolute md:bottom-[7vh] md:left-1/2 md:-translate-x-1/2 md:flex-col"
            >
              <span className="type-label text-[9px] text-cream/35">{hero.scrollHint}</span>
              <span className="relative block h-10 w-px overflow-hidden bg-cream/15 md:h-14">
                <span className="scroll-line absolute inset-0 block bg-magenta" />
              </span>
              <ArrowDown className="h-3 w-3 text-cream/35 md:hidden" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

