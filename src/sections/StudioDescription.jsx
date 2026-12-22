import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'

const StudioDescription = () => {
  return (
    <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <p className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-light mb-6 leading-relaxed">
            Where artistry meets intention. Every design tells a story, every line carries meaning.
          </p>
        </AnimatedElement>
        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <p className="text-base md:text-lg font-body text-muted leading-relaxed max-w-3xl mx-auto">
            At Kalanoir, we don't just create tattoos—we craft permanent expressions of identity. 
            Our studio is a sanctuary for those who seek meaningful art, where every piece is born from 
            collaboration, precision, and a deep respect for the craft.
          </p>
        </AnimatedElement>
      </div>
    </ScrollSection>
  )
}

export default StudioDescription
