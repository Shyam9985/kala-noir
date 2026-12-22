import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import TattooCard from '../components/cards/TattooCard'
import Button from '../components/ui/Button'
import Lightbox from '../components/ui/Lightbox'
import tattoosData from '../config/tattoos.json'

const TattooWorksPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [displayedTattoos, setDisplayedTattoos] = useState([])
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    if (selectedCategory === 'all') {
      const allTattoos = tattoosData.categories
        .filter(cat => cat.tattoos)
        .flatMap(cat => cat.tattoos)
      setDisplayedTattoos(allTattoos)
    } else {
      const category = tattoosData.categories.find(cat => cat.id === selectedCategory)
      setDisplayedTattoos(category?.tattoos || [])
    }
  }, [selectedCategory])

  const handleImageClick = (tattoo) => {
    setLightboxImage(tattoo)
  }

  const closeLightbox = () => {
    setLightboxImage(null)
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <main className="flex-grow pt-20 md:pt-24">
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <SectionHeader 
                title="Tattoo Works" 
                subtitle="Our Portfolio"
              />
            </AnimatedElement>

            {/* Filter Buttons */}
            <AnimatedElement animation="fadeIn" delay={0.2}>
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {tattoosData.categories.map((category, index) => (
                  <AnimatedElement
                    key={category.id}
                    animation="scaleIn"
                    delay={0.3 + (index * 0.05)}
                  >
                    <button
                      onClick={() => setSelectedCategory(category.id)}
                      className={`min-h-[44px] px-4 md:px-6 py-2 rounded-button font-body text-sm md:text-base transition-all duration-300 hover-scale ${
                        selectedCategory === category.id
                          ? 'bg-gold text-black hover-glow shadow-lg shadow-gold/30'
                          : 'bg-darker text-muted hover:text-light border border-darker hover:border-gold'
                      }`}
                    >
                      {category.title}
                    </button>
                  </AnimatedElement>
                ))}
              </div>
            </AnimatedElement>

            {/* Tattoo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {displayedTattoos.map((tattoo, index) => (
                <AnimatedElement 
                  key={tattoo.id}
                  animation="fadeInScale" 
                  delay={0.3 + (index % 4) * 0.1}
                  className="hover-lift"
                >
                  <TattooCard 
                    tattoo={tattoo}
                    onImageClick={handleImageClick}
                  />
                </AnimatedElement>
              ))}
            </div>

            {displayedTattoos.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted font-body text-lg">
                  No tattoos found in this category.
                </p>
              </div>
            )}

            <div className="text-center mt-12">
              <Link to="/">
                <Button variant="secondary">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </ScrollSection>
      </main>
      <Lightbox image={lightboxImage} onClose={closeLightbox} />
    </div>
  )
}

export default TattooWorksPage
