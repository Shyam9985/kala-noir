import React, { useState } from 'react'
import HeroSection from '../sections/HeroSection'
import StudioDescriptionSection from '../sections/StudioDescriptionSection'
import ServicesSection from '../sections/ServicesSection'
import HygieneSectionPreview from '../sections/HygieneSectionPreview'
import TattooWorksSectionPreview from '../sections/TattooWorksSectionPreview'
import ArtistsSection from '../sections/ArtistsSection'
import GetInTouchSectionPreview from '../sections/GetInTouchSectionPreview'
import AboutSectionPreview from '../sections/AboutSectionPreview'
import GoogleReviewsSection from '../sections/GoogleReviewsSection'
import Lightbox from '../components/ui/Lightbox'

const Home = () => {
  const [lightboxImage, setLightboxImage] = useState(null)

  const handleImageClick = (tattoo) => {
    setLightboxImage(tattoo)
  }

  const closeLightbox = () => {
    setLightboxImage(null)
  }

  return (
    <div className="min-h-screen overflow-x-clip max-w-full">
      <HeroSection />
      <StudioDescriptionSection />
      <ServicesSection />
      <HygieneSectionPreview />
      <TattooWorksSectionPreview onImageClick={handleImageClick} />
      <ArtistsSection />
      <GoogleReviewsSection />
      <GetInTouchSectionPreview />
      <AboutSectionPreview />
      <Lightbox image={lightboxImage} onClose={closeLightbox} />
    </div>
  )
}

export default Home
