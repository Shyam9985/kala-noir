import React, { useEffect, useState } from 'react'
import Button from '../components/ui/Button'

// Hero images from public/assets - responsive breakpoints
const heroImages = {
  sm: '/assets/hero-sm.jpeg',
  md: '/assets/hero.png',
  lg: '/assets/hero.png',
}

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 md:pt-24 overflow-hidden">
      {/* Background Image - Responsive */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-bg-responsive"
        style={{
          '--hero-sm': `url(${heroImages.sm})`,
          '--hero-md': `url(${heroImages.md})`,
          '--hero-lg': `url(${heroImages.lg})`,
        }}
      >
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80"></div>
      </div>

      {/* Content with staggered animations */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 
          className={`text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-light mb-4 md:mb-6 animate-float transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10 md:-translate-x-20'
          }`}
          style={{ transitionDelay: '0s' }}
        >
          KALANOIR
        </h1>
        <p 
          className={`text-xl md:text-2xl lg:text-3xl font-body text-muted mb-8 md:mb-12 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 md:translate-x-20'
          }`}
          style={{ transitionDelay: '0.3s' }}
        >
          Born in black , living in kalanoir.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full px-4">
          <a 
            href="#get-in-touch" 
            className={`transition-all duration-1000 w-full sm:w-auto ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10 md:-translate-x-20'
            }`}
            style={{ transitionDelay: '0.6s' }}
          >
            <Button variant="primary" className="w-full sm:w-auto">
              Book Appointment
            </Button>
          </a>
          <a 
            href="#tattoo-works" 
            className={`transition-all duration-1000 w-full sm:w-auto ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 md:translate-x-20'
            }`}
            style={{ transitionDelay: '0.8s' }}
          >
            <Button variant="secondary" className="w-full sm:w-auto">
              View Tattoo Works
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
