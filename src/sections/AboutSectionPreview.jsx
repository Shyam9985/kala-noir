import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'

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
          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <div className="space-y-6 text-muted font-body text-base md:text-lg leading-relaxed mb-8">
              <p>
                Kalanoir was born from a vision to create a space where tattoo artistry meets intentional design. 
                The name "Kalanoir" reflects our philosophy—"Kala," meaning art in Sanskrit, and "Noir," representing the depth, mystery, and sophistication of our work.
              </p>
              <p>
                We believe every tattoo should be a meaningful expression of the individual, not just a decoration. At Kalanoir, 
                each piece is thoughtfully designed to tell a story, crafted with precision and purpose.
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
