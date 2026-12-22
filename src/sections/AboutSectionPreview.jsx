import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import siteConfig from '../config/siteConfig'

const AboutSectionPreview = () => {
  return (
    <ScrollSection id="about" className="py-section px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="About Kalanoir" 
            subtitle="Our Story"
          />
        </AnimatedElement>
        <div className="max-w-4xl mx-auto">
          {/* the studio's statement, followed by the story behind it */}
          <AnimatedElement animation="fadeInUp" delay={0.15}>
            <p className="mb-8 text-center font-heading text-xl font-semibold leading-relaxed text-light md:text-2xl">
              {siteConfig.business.description}
            </p>
          </AnimatedElement>
          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <div className="space-y-6 text-muted font-body text-base md:text-lg leading-relaxed mb-8">
              <p>
                Kalanoir was born from that vision. The name reflects our philosophy: "Kala," meaning art in Sanskrit,
                and "Noir," representing the depth, mystery, and sophistication of our work.
              </p>
              <p>
                We believe a tattoo should be a meaningful expression of who you are, not just a decoration: permanent
                art that reflects your unique identity. Our studio combines professional expertise with artistic vision,
                so every piece is thoughtfully designed, crafted with precision and purpose, and made to stand the test
                of time.
              </p>
            </div>
          </AnimatedElement>

          <div className="text-center">
            <Link to="/about">
              <Button variant="secondary">
                View More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </ScrollSection>
  )
}

export default AboutSectionPreview
