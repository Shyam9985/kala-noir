import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import Button from '../components/ui/Button'
import ShieldStage, { ShieldDrawing } from '../components/ui/ShieldStage'

/** Centred title of a block, with a small gold diamond on a hairline beneath it */
const BlockTitle = ({ children }) => (
  <div className="mb-10 text-center md:mb-12">
    <h2 className="font-heading text-2xl font-semibold text-light md:text-3xl">{children}</h2>
    <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  </div>
)

/** Gold check used as the bullet of the commitment list */
const CheckMark = () => (
  <svg
    viewBox="0 0 16 16"
    className="mt-1 h-4 w-4 shrink-0 text-gold"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M3 8.5 L6.5 12 L13 4.5" />
  </svg>
)

/** "Name - explanation" -> [name, explanation]; items without a dash only have a name */
const splitItem = (item) => {
  const at = item.indexOf(' - ')
  return at === -1 ? [item, ''] : [item.slice(0, at), item.slice(at + 3)]
}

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

  const commitments = [
    'Everything that comes in contact with the tattoo area is properly wrapped and protected',
    'Only sterile, disposable materials are used',
    'All reusable equipment is properly autoclaved and sterilized',
    'Biomedical waste is properly disposed of according to health regulations',
    'Strict hygiene protocols are maintained to prevent cross-contamination'
  ]

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <main className="flex-grow pt-20 md:pt-24">
        {/* Hero: introduction on the left, the glass shield on the right (shield first on small screens) */}
        <ScrollSection className="px-4 pb-section pt-8 sm:px-6 lg:px-8 lg:py-section bg-darker">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <AnimatedElement animation="fadeInUp" delay={0.1}>
                <p className="mb-3 font-body text-sm uppercase tracking-wider text-gold md:text-base">
                  Our Commitment to Your Safety
                </p>
                <h1 className="font-heading text-4xl font-semibold text-light md:text-5xl lg:text-6xl">
                  Hygiene &amp; Safety
                </h1>
                <span
                  className="mx-auto mt-6 block h-px w-24 bg-gradient-to-r from-transparent via-gold/70 to-transparent lg:mx-0 lg:from-gold/70 lg:via-gold/30"
                  aria-hidden="true"
                />
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.2}>
                <div className="mx-auto mt-6 max-w-2xl space-y-5 font-body text-base leading-relaxed text-muted md:text-lg lg:mx-0">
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
            </div>

            <div className="order-1 lg:order-2">
              <ShieldStage shown className="mx-auto h-[280px] w-full max-w-[24rem] sm:h-[340px] lg:h-[420px]" />
            </div>
          </div>
        </ScrollSection>

        {/* Hygiene Practices: four numbered glass cards */}
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-7xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <BlockTitle>Our Hygiene Practices</BlockTitle>
            </AnimatedElement>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {hygienePractices.map((practice, index) => (
                <AnimatedElement key={practice.title} animation="fadeInUp" delay={0.1 + index * 0.05} className="h-full">
                  <div className="glass h-full rounded-card border border-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40">
                    <span className="font-heading text-3xl font-bold text-gold" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-semibold text-light">{practice.title}</h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-muted">{practice.description}</p>
                  </div>
                </AnimatedElement>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* Sterilization Methods: three open columns under a gold hairline, divided by thin lines on desktop */}
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
          <div className="max-w-6xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <BlockTitle>Sterilization Methods</BlockTitle>
            </AnimatedElement>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0">
              {sterilizationMethods.map((method, index) => (
                <AnimatedElement
                  key={method.title}
                  animation="fadeInUp"
                  delay={0.1 + index * 0.05}
                  className={`md:px-6 lg:px-10 ${index > 0 ? 'md:border-l md:border-white/10' : ''}`}
                >
                  <span className="block h-px w-12 bg-gradient-to-r from-gold to-gold/20" aria-hidden="true" />
                  <h3 className="mt-5 font-heading text-xl font-semibold text-light">{method.title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-muted md:text-base">{method.description}</p>
                </AnimatedElement>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* Tattoo Station Setup: one glass card per category, every material on its own line */}
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-7xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <BlockTitle>Tattoo Station Setup</BlockTitle>
            </AnimatedElement>

            <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
              {stationMaterials.map((section, index) => (
                <AnimatedElement key={section.category} animation="fadeInUp" delay={0.1 + index * 0.05} className="h-full">
                  <div className="glass h-full rounded-card border border-white/5 p-6 md:p-8">
                    <h3 className="font-heading text-xl font-semibold text-gold">{section.category}</h3>
                    <span className="mt-4 block h-px w-full bg-gradient-to-r from-gold/40 to-transparent" aria-hidden="true" />
                    <ul className="mt-5 space-y-4">
                      {section.items.map((item) => {
                        const [name, explanation] = splitItem(item)
                        return (
                          <li key={item} className="flex items-start gap-3 font-body text-sm leading-5">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                            <span className="min-w-0">
                              <span className="block font-medium text-light">{name}</span>
                              {explanation && <span className="mt-1 block text-muted">{explanation}</span>}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </AnimatedElement>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* Waste Management, Our Commitment and the closing actions */}
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
          <div className="max-w-5xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <BlockTitle>Waste Management</BlockTitle>
            </AnimatedElement>

            {/* one wide glass panel with a gold edge on the left */}
            {wasteManagement.map((item, index) => (
              <AnimatedElement key={item.title} animation="fadeInUp" delay={0.15 + index * 0.05}>
                <div className="glass relative overflow-hidden rounded-card border border-white/5 p-6 pl-7 md:p-8 md:pl-10">
                  <span
                    className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-gold via-gold/60 to-gold/10"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-xl font-semibold text-light">{item.title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-muted md:text-base">{item.description}</p>
                </div>
              </AnimatedElement>
            ))}

            {/* Our Commitment: gold-tinted panel, shield and title beside the check list */}
            <AnimatedElement animation="fadeInUp" delay={0.1} className="mt-12 md:mt-16">
              <div className="rounded-card border border-gold/30 bg-gold/10 p-6 md:p-10 lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
                <div className="text-center lg:px-4">
                  <ShieldDrawing className="mx-auto block h-20 w-auto" />
                  <h2 className="mt-4 font-heading text-2xl font-semibold text-light md:text-3xl">Our Commitment</h2>
                </div>
                <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-4 font-body text-sm text-light/80 md:grid-cols-2 md:text-base lg:mt-0">
                  {commitments.map((commitment) => (
                    <li key={commitment} className="flex items-start gap-3 leading-relaxed">
                      <CheckMark />
                      <span className="min-w-0">{commitment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedElement>

            {/* Closing actions */}
            <AnimatedElement animation="fadeInUp" delay={0.1} className="mt-12">
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link to="/book-appointment" className="w-full max-w-xs sm:w-auto">
                  <Button variant="solid" className="w-full sm:w-auto">
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/" className="w-full max-w-xs sm:w-auto">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    Back to Home
                  </Button>
                </Link>
              </div>
            </AnimatedElement>
          </div>
        </ScrollSection>
      </main>
    </div>
  )
}

export default HygienePage
