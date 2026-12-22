import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'

const HygienePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const hygienePractices = [
    {
      title: 'Personal Hygiene',
      description: 'Our artists maintain strict personal hygiene standards, including regular hand sanitization with surgical spirit before touching any equipment or client.'
    },
    {
      title: 'Material Hygiene',
      description: 'All work surfaces and equipment are thoroughly cleaned and sanitized between each client to prevent cross-contamination.'
    },
    {
      title: 'Sterilization',
      description: 'We use autoclave sterilization and ultrasonic cleaning methods to ensure all reusable equipment is completely sterile and safe for use.'
    },
    {
      title: 'Disposable Materials',
      description: 'All needles, ink cups, razors, and other single-use materials are opened in front of clients and disposed of after each session.'
    }
  ]

  const stationMaterials = [
    {
      category: 'Protection & Sanitization',
      items: [
        'Latex Gloves - Prevent cross-contamination',
        'Surgical Spirit - Sanitize hands before touching station',
        'Alcohol Swabs - Clean tattoo area before work',
        'Cling Wrap - Protect all equipment from contamination',
        'Disposable Aprons & Arm Sleeves'
      ]
    },
    {
      category: 'Tattoo Supplies',
      items: [
        'Disposable Ink Cups - Autoclaved and opened in front of client',
        'Disposable Razors - Single-use for sanitary safety',
        'Sterile Water - For mixing colors and cleaning needles',
        'Green Soap Solution - Sanitize and clean skin',
        'Tissue Roll - For wiping (not cotton or cloth)',
        'Skin Markers - Sterile pens for marking skin'
      ]
    },
    {
      category: 'Equipment Protection',
      items: [
        'Clip Cord Sleeves - Wrap to prevent contamination',
        'Magic Tape - Wrap tattoo machine',
        'Equipment Wrapping - Lamp, bed, and phone protection'
      ]
    }
  ]

  const sterilizationMethods = [
    {
      title: 'Autoclaving',
      description: 'We use high-pressure steam sterilization to kill all infectious agents. This is the most dependable method for sterilizing equipment and ensuring complete safety.'
    },
    {
      title: 'Ultrasonic Cleaning',
      description: 'High-frequency sound waves are used to effectively clean and sterilize equipment, working in conjunction with autoclaving for comprehensive sterilization.'
    },
    {
      title: 'Autoclave Pouches',
      description: 'All sterilized items are securely contained in autoclave pouches to maintain sterility until use.'
    }
  ]

  const wasteManagement = [
    {
      title: 'Biomedical Waste Disposal',
      description: 'All used needles, piercing needles, and bio-hazardous materials are properly disposed of in designated bio-hazard dustbins and biomedical waste bags according to health regulations.'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <main className="flex-grow pt-20 md:pt-24">
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
          <div className="max-w-7xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <SectionHeader 
                title="Hygiene & Safety" 
                subtitle="Our Commitment to Your Safety"
              />
            </AnimatedElement>

            <div className="max-w-4xl mx-auto">
              {/* Introduction */}
              <AnimatedElement animation="fadeInUp" delay={0.2}>
                <div className="space-y-6 text-muted font-body text-base md:text-lg leading-relaxed mb-12">
                  <p>
                    At Kalanoir, hygiene and safety are our top priorities. We follow the highest standards of sterilization 
                    and cleanliness to ensure your safety and well-being.
                  </p>
                  <p>
                    Our studio maintains strict protocols including autoclave sterilization, single-use disposable materials, 
                    and comprehensive sanitization procedures. Every piece of equipment is properly sterilized, and all 
                    materials are opened in front of you to guarantee a safe, professional experience.
                  </p>
                </div>
              </AnimatedElement>

              {/* Hygiene Practices */}
              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div className="mb-12">
                  <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-8 text-center">
                    Our Hygiene Practices
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {hygienePractices.map((practice, index) => (
                      <AnimatedElement 
                        key={index}
                        animation="scaleIn" 
                        delay={0.1 + (index * 0.05)}
                        className="bg-black rounded-card p-6 border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
                      >
                        <h4 className="text-xl font-heading font-semibold text-light mb-3">
                          {practice.title}
                        </h4>
                        <p className="text-muted font-body text-sm leading-relaxed">
                          {practice.description}
                        </p>
                      </AnimatedElement>
                    ))}
                  </div>
                </div>
              </AnimatedElement>

              {/* Station Materials */}
              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div className="mb-12">
                  <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-8 text-center">
                    Tattoo Station Setup
                  </h3>
                  <div className="space-y-8">
                    {stationMaterials.map((section, index) => (
                      <AnimatedElement 
                        key={index}
                        animation="fadeInUp" 
                        delay={0.1 + (index * 0.05)}
                        className="bg-black rounded-card p-6 border-2 border-white/20 shadow-xl shadow-black/80"
                      >
                        <h4 className="text-xl font-heading font-semibold text-gold mb-4">
                          {section.category}
                        </h4>
                        <ul className="space-y-2">
                          {section.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="text-muted font-body text-sm flex items-start gap-2">
                              <span className="text-gold mt-1">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </AnimatedElement>
                    ))}
                  </div>
                </div>
              </AnimatedElement>

              {/* Sterilization Methods */}
              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div className="mb-12">
                  <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-8 text-center">
                    Sterilization Methods
                  </h3>
                  <div className="space-y-6">
                    {sterilizationMethods.map((method, index) => (
                      <AnimatedElement 
                        key={index}
                        animation={index % 2 === 0 ? "slideInLeft" : "slideInRight"}
                        delay={0.1 + (index * 0.05)}
                        className="bg-black rounded-card p-6 border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
                      >
                        <h4 className="text-xl font-heading font-semibold text-light mb-3">
                          {method.title}
                        </h4>
                        <p className="text-muted font-body text-sm leading-relaxed">
                          {method.description}
                        </p>
                      </AnimatedElement>
                    ))}
                  </div>
                </div>
              </AnimatedElement>

              {/* Waste Management */}
              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div className="mb-12">
                  <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-8 text-center">
                    Waste Management
                  </h3>
                  {wasteManagement.map((item, index) => (
                    <AnimatedElement 
                      key={index}
                      animation="fadeInUp" 
                      delay={0.1 + (index * 0.05)}
                      className="bg-black rounded-card p-6 border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
                    >
                      <h4 className="text-xl font-heading font-semibold text-light mb-3">
                        {item.title}
                      </h4>
                      <p className="text-muted font-body text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </AnimatedElement>
                  ))}
                </div>
              </AnimatedElement>

              {/* Key Points */}
              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div className="mb-12 bg-gold/10 rounded-card p-6 md:p-8 border border-gold/30">
                  <h3 className="text-2xl font-heading font-semibold text-light mb-6 text-center">
                    Our Commitment
                  </h3>
                  <ul className="space-y-3 text-muted font-body text-sm md:text-base">
                    <li className="flex items-start gap-3">
                      <span className="text-gold font-bold mt-1">✓</span>
                      <span>Everything that comes in contact with the tattoo area is properly wrapped and protected</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold font-bold mt-1">✓</span>
                      <span>Only sterile, disposable materials are used</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold font-bold mt-1">✓</span>
                      <span>All reusable equipment is properly autoclaved and sterilized</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold font-bold mt-1">✓</span>
                      <span>Biomedical waste is properly disposed of according to health regulations</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gold font-bold mt-1">✓</span>
                      <span>Strict hygiene protocols are maintained to prevent cross-contamination</span>
                    </li>
                  </ul>
                </div>
              </AnimatedElement>

              <div className="text-center">
                <Link to="/">
                  <Button variant="secondary">
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </ScrollSection>
      </main>
    </div>
  )
}

export default HygienePage
