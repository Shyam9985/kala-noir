import React, { useState } from 'react'
import HeroSection from '../sections/HeroSection'
import ServicesSection from '../sections/ServicesSection'
import ProcessSection from '../sections/ProcessSection'
import HygieneSectionPreview from '../sections/HygieneSectionPreview'
import TattooWorksSectionPreview from '../sections/TattooWorksSectionPreview'
import ArtistsSection from '../sections/ArtistsSection'
import GetInTouchSectionPreview from '../sections/GetInTouchSectionPreview'
import AboutSectionPreview from '../sections/AboutSectionPreview'
import GoogleReviewsSection from '../sections/GoogleReviewsSection'
import Lightbox from '../components/ui/Lightbox'

const Home = () => {
  // the photo open in the viewer, and (optionally) the set it belongs to, e.g. one artist's work
  const [lightbox, setLightbox] = useState({ image: null, collection: null })

  const handleImageClick = (tattoo, collection = null) => {
    setLightbox({ image: tattoo, collection })
  }

  const closeLightbox = () => {
    setLightbox({ image: null, collection: null })
  }

  return (
    <div className="min-h-screen overflow-x-clip max-w-full">
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <HygieneSectionPreview />
      <TattooWorksSectionPreview onImageClick={handleImageClick} />
      <ArtistsSection onImageClick={handleImageClick} />
      <GoogleReviewsSection />
      <GetInTouchSectionPreview />
      <AboutSectionPreview />
      <Lightbox image={lightbox.image} collection={lightbox.collection} onClose={closeLightbox} />
    </div>
  )
}

export default Home
