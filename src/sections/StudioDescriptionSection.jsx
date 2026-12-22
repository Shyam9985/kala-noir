import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'

const StudioDescriptionSection = () => {
  return (
    <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-4xl mx-auto text-center">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <p className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-light mb-6 leading-relaxed">
            Where artistry meets intention. Every tattoo tells a story, and we're here to help you tell yours.
          </p>
        </AnimatedElement>
        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <p className="text-base md:text-lg font-body text-muted leading-relaxed max-w-3xl mx-auto">
            At Kalanoir, we believe in creating permanent art that reflects your unique identity. 
            Our studio combines professional expertise with artistic vision to deliver tattoos that stand the test of time.
          </p>
        </AnimatedElement>
      </div>
    </ScrollSection>
  )
}

export default StudioDescriptionSection
