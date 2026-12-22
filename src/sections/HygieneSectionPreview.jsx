import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'

const HygieneSectionPreview = () => {
  return (
    <ScrollSection id="hygiene" className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="Hygiene & Safety" 
            subtitle="Our Commitment"
          />
        </AnimatedElement>
        <div className="max-w-4xl mx-auto">
          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <div className="space-y-6 text-muted font-body text-base md:text-lg leading-relaxed mb-8">
              <p>
                At Kalanoir, hygiene and safety are our top priorities. We follow the highest standards of sterilization 
                and cleanliness to ensure your safety and well-being.
              </p>
              <p>
                Our studio maintains strict protocols including autoclave sterilization, single-use disposable materials, 
                and comprehensive sanitization procedures. Every piece of equipment is properly sterilized, and all 
                materials are opened in front of you to guarantee a safe, professional experience.
              </p>
              <p>
                We believe that exceptional artistry and uncompromising hygiene go hand in hand. Your health and safety 
                are never compromised.
              </p>
            </div>
          </AnimatedElement>

          <div className="text-center">
            <Link to="/hygiene">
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

export default HygieneSectionPreview
