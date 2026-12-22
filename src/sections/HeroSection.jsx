import React, { Suspense, lazy, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import use3DSupport from '../hooks/use3DSupport'
import siteConfig from '../config/siteConfig'

// three.js is only downloaded when the interactive hero is actually shown
const InkReveal = lazy(() => import('../three/InkReveal'))

const PHOTO = '/assets/hero-sm.jpeg'

/**
 * Static version of the ink reveal: the studio photo seen through a fixed
 * ink-splash shape. Used with reduced motion, on low-power devices, or
 * without WebGL.
 */
const StaticReveal = () => {
  const splash = [
    'radial-gradient(ellipse 34% 42% at 50% 46%, #000 55%, transparent 72%)',
    'radial-gradient(ellipse 16% 20% at 31% 30%, #000 40%, transparent 70%)',
    'radial-gradient(ellipse 14% 18% at 70% 66%, #000 40%, transparent 70%)',
    'radial-gradient(ellipse 9% 11% at 76% 28%, #000 35%, transparent 70%)',
  ].join(', ')
  return (
    <>
      {/* faint photo under the "ink", matching the interactive version */}
      <div
        className="absolute inset-0 bg-cover opacity-[0.11]"
        style={{ backgroundImage: `url(${PHOTO})`, backgroundPosition: '50% 58%', filter: 'grayscale(0.45)' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url(${PHOTO})`,
          backgroundPosition: '50% 58%',
          filter: 'grayscale(0.45) sepia(0.15) brightness(0.8)',
          maskImage: splash,
          WebkitMaskImage: splash,
        }}
        aria-hidden="true"
      />
    </>
  )
}

const HeroSection = () => {
  const { enabled, ready } = use3DSupport()
  const [hasHover, setHasHover] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    setHasHover(window.matchMedia('(hover: hover)').matches)
    const t = setTimeout(() => setShown(true), 50)
    return () => clearTimeout(t)
  }, [])

  const reveal = (delay) => ({
    className: `transition-all duration-[1200ms] ease-out ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`,
    style: { transitionDelay: `${delay}s` },
  })

  return (
    <section id="home" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-black">
      {/* background: interactive ink reveal, or its static version */}
      {ready && enabled && (
        <Suspense fallback={null}>
          <InkReveal className="absolute inset-0" />
        </Suspense>
      )}
      {ready && !enabled && <StaticReveal />}

      {/* dark halo behind the text so it stays readable over the photo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_56%_at_50%_53%,rgba(10,10,10,0.86)_0%,rgba(10,10,10,0.6)_50%,transparent_82%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black" />

      {/* content */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1
          {...reveal(0.25)}
          className={`${reveal(0.25).className} font-heading font-bold text-light leading-none text-[13vw] sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.14em] mr-[-0.14em]`}
        >
          KALANOIR
        </h1>

        <div {...reveal(0.45)} className={`${reveal(0.45).className} mt-5 sm:mt-7 flex items-center gap-4`}>
          <span className="h-px w-10 sm:w-16 bg-gold/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-10 sm:w-16 bg-gold/70" />
        </div>

        <p {...reveal(0.6)} className={`${reveal(0.6).className} mt-4 sm:mt-6 font-heading text-lg sm:text-2xl text-light/85`}>
          {siteConfig.business.tagline}
        </p>

        {/* studio statement (used to be its own block under the hero) */}
        <div {...reveal(0.75)} className={`${reveal(0.75).className} mt-6 max-w-xl sm:mt-8 sm:max-w-2xl`}>
          <p className="font-heading text-sm font-semibold leading-relaxed text-light sm:text-lg md:text-xl">
            {siteConfig.business.description}
          </p>
          <p className="mx-auto mt-3 max-w-xl font-body text-xs leading-relaxed text-light/60 sm:text-sm md:text-base">
            At Kalanoir, we believe in creating permanent art that reflects your unique identity. Our studio combines
            professional expertise with artistic vision to deliver tattoos that stand the test of time.
          </p>
        </div>

        <div
          {...reveal(0.95)}
          className={`${reveal(0.95).className} pointer-events-auto mt-7 sm:mt-9 flex w-full max-w-xs sm:max-w-none flex-col sm:flex-row gap-4 justify-center`}
        >
          <Link to="/book-appointment" className="w-full sm:w-auto">
            <Button variant="solid" className="w-full sm:w-auto sm:px-8" tabIndex={-1}>
              Book Appointment
            </Button>
          </Link>
          <a href="#tattoo-works" className="w-full sm:w-auto">
            <Button variant="glass" className="w-full sm:w-auto sm:px-8" tabIndex={-1}>
              View Tattoo Works
            </Button>
          </a>
        </div>
      </div>

      {/* hint */}
      {ready && enabled && (
        <p
          {...reveal(1.4)}
          className={`${reveal(1.4).className} pointer-events-none absolute bottom-8 inset-x-0 z-10 text-center font-body text-[11px] uppercase tracking-[0.35em] text-light/40`}
        >
          {hasHover ? 'Move to reveal' : 'Touch to reveal'}
        </p>
      )}
    </section>
  )
}

export default HeroSection
