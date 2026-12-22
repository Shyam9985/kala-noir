import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import ServiceCard from '../components/cards/ServiceCard'

const ServicesSection = () => {
  const allServices = [
    {
      title: 'Custom Tattoos',
      description: 'Unique designs tailored to your vision. We work with you to create original artwork that reflects your story.'
    },
    {
      title: 'Fine Line',
      description: 'Delicate, precise linework perfect for minimalist designs and intricate details.'
    },
    {
      title: 'Blackwork',
      description: 'Bold geometric and abstract designs using solid black ink for striking visual impact.'
    },
    {
      title: 'Color Tattoos',
      description: 'Vibrant, long-lasting color work that brings your design to life with rich pigments.'
    },
    {
      title: 'Realism',
      description: 'Photorealistic tattoos that capture every detail with stunning accuracy.'
    },
    {
      title: 'Cover-ups',
      description: 'Transform existing tattoos into new designs with expert cover-up techniques.'
    }
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We discuss your vision, placement, size, and design ideas. This is where we understand what you want to create.'
    },
    {
      step: '02',
      title: 'Design Approval',
      description: 'Our artists create a custom design based on your consultation. You review and approve before we proceed.'
    },
    {
      step: '03',
      title: 'Tattoo Session',
      description: 'On the day of your appointment, we ensure you\'re comfortable and create your tattoo with precision and care.'
    },
    {
      step: '04',
      title: 'Aftercare Support',
      description: 'We provide detailed aftercare instructions and are available 24/7 for any questions during healing.'
    }
  ]

  return (
    <ScrollSection id="services" className="py-section px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="Our Services" 
            subtitle="What We Offer"
          />
        </AnimatedElement>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 md:mb-16">
          {allServices.map((service, index) => (
            <AnimatedElement 
              key={index}
              animation="scaleIn" 
              delay={0.1 + (index * 0.05)}
              className="h-full"
            >
              <ServiceCard {...service} />
            </AnimatedElement>
          ))}
        </div>

        {/* Process Section */}
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <div className="mt-16">
            <SectionHeader 
              title="Our Process" 
              subtitle="How It Works"
            />
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8 md:space-y-12">
                {processSteps.map((item, index) => (
                  <AnimatedElement 
                    key={index}
                    animation={index % 2 === 0 ? "slideInLeft" : "slideInRight"}
                    delay={0.1 + (index * 0.05)}
                    className="flex flex-col md:flex-row gap-6"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-gold rounded-full flex items-center justify-center">
                        <span className="text-black font-heading font-bold text-xl md:text-2xl">
                          {item.step}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-3">
                        {item.title}
                      </h3>
                      <p className="text-muted font-body text-base md:text-lg leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </AnimatedElement>
                ))}
              </div>
            </div>
          </div>
        </AnimatedElement>

      </div>
    </ScrollSection>
  )
}

export default ServicesSection
