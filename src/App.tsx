import { useCallback, useState } from 'react'
import { CustomCursor } from './components/CustomCursor'
import { FinalCTA } from './components/FinalCTA'
import { FinalProduct } from './components/FinalProduct'
import { Footer } from './components/Footer'
import { FruitFeature } from './components/FruitFeature'
import { FruitStory } from './components/FruitStory'
import { Hero } from './components/Hero'
import { HorizontalStory } from './components/HorizontalStory'
import { Ingredients } from './components/Ingredients'
import { Navigation } from './components/Navigation'
import { OriginSection } from './components/OriginSection'
import { PourSection } from './components/PourSection'
import { Preloader } from './components/Preloader'
import { TasteSection } from './components/TasteSection'
import { ScrollTrigger } from './animations/scroll'
import { scrollToSection, useLenis } from './hooks/useLenis'

/**
 * TASTE THE DESERT
 * A taste born from the wild.
 *
 * Cinema-first scroll journey: 01 hero → 02 origin → 03 the fruit →
 * 04 prickly pear → 05 the journey → 06 the pour → 07 ingredients →
 * 08 the taste → 09 the bottle → 10 the close.
 */
export default function App() {
  const [booted, setBooted] = useState(false)

  // Smooth scrolling is locked while the loader is up, then released.
  useLenis(booted)

  // Stable identity so the preloader effect never re-runs.
  const handleReveal = useCallback(() => {
    setBooted(true)
    // Make sure every pinned section measures against the final layout.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-ink antialiased">
      <button
        type="button"
        onClick={() => scrollToSection('origin')}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-ink"
      >
        Skip to content
      </button>

      {/* The loader owns its own unmount so the curtain animation can finish. */}
      <Preloader onReveal={handleReveal} />

      <CustomCursor />
      <Navigation />

      <main id="main">
        <Hero start={booted} />
        <OriginSection />
        <FruitStory />
        <FruitFeature />
        <HorizontalStory />
        <PourSection />
        <Ingredients />
        <TasteSection />
        <FinalProduct />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}
