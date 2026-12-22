import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'

const AboutSection = () => {
  const stats = [
    { number: '500+', label: 'Tattoos Created' },
    { number: '5+', label: 'Years Experience' },
    { number: '100%', label: 'Original Designs' },
    { number: '24/7', label: 'Aftercare Support' },
  ]

  return (
    <ScrollSection id="about" className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="About Kalanoir" 
            subtitle="Our Story"
          />
        </AnimatedElement>
        <div className="max-w-4xl mx-auto">
          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <div className="space-y-6 text-muted font-body text-base md:text-lg leading-relaxed mb-12">
              <p>
              Kalanoir was born from a vision to create a space where tattoo artistry meets intentional design. 
              The name “Kalanoir” reflects our philosophy—“Kala,” meaning art in Sanskrit, and “Noir,” representing the depth, mystery, and sophistication of our work.</p>
              <p>
                We believe every tattoo should be a meaningful expression of the individual, not just a decoration. At Kalanoir, 
                each piece is thoughtfully designed to tell a story, crafted with precision and purpose.
              </p>
              <p>
                Our studio is built on the core principles of originality, uncompromising hygiene, and artistic excellence. 
                We follow the highest safety and sterilization standards, ensuring a clean, professional, and comfortable environment where creativity 
                and care go hand in hand.
              </p>
            </div>
          </AnimatedElement>

          {/* Philosophy */}
          <AnimatedElement animation="fadeInUp" delay={0.3}>
            <div className="mb-12">
              <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-8 text-center">
                Our Philosophy
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: 'Original Designs Only',
                    desc: 'We create custom designs tailored to your vision. No templates, no copying—just original art that tells your story.'
                  },
                  {
                    title: 'Hygiene & Safety',
                    desc: 'Sterile equipment, single-use needles, and strict hygiene protocols ensure your safety is never compromised.'
                  },
                  {
                    title: 'Consultation-First',
                    desc: 'Every project begins with a detailed consultation to understand your vision, placement, and expectations before we create.'
                  }
                ].map((item, index) => (
                  <AnimatedElement 
                    key={index}
                    animation="scaleIn" 
                    delay={0.1 + (index * 0.05)}
                    className="bg-black rounded-card p-6 border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
                  >
                    <h4 className="text-xl font-heading font-semibold text-light mb-3">
                      {item.title}
                    </h4>
                    <p className="text-muted font-body text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </AnimatedElement>
                ))}
              </div>
            </div>
          </AnimatedElement>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedElement 
                key={index}
                animation="fadeInUp" 
                delay={0.15 + (index * 0.05)}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gold mb-2 animate-pulse-slow">
                  {stat.number}
                </p>
                <p className="text-muted font-body text-sm md:text-base">
                  {stat.label}
                </p>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </div>
    </ScrollSection>
  )
}

export default AboutSection
