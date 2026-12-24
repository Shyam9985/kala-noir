import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import ShieldStage from '../components/ui/ShieldStage'
import useInView from '../hooks/useInView'

// the four promises shown around the shield
const points = [
  {
    title: 'Autoclave Sterilization',
    text: 'High-pressure steam and ultrasonic cleaning leave every reusable tool completely sterile.',
  },
  {
    title: 'Single-Use Materials',
    text: 'Needles, ink cups and razors are opened in front of you and disposed of after your session.',
  },
  {
    title: 'Sanitized Workspace',
    text: 'Work surfaces and equipment are cleaned and sanitized between every client.',
  },
  {
    title: 'Personal Hygiene',
    text: 'Our artists sanitize their hands with surgical spirit before they touch any equipment or you.',
  },
]

const Point = ({ point, index, seen, align }) => (
  <li
    className={`transition-all duration-700 ease-out ${seen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${
      align === 'right' ? 'lg:text-right' : ''
    }`}
    style={{ transitionDelay: seen ? `${0.5 + index * 0.22}s` : '0s' }}
  >
    <div className={`flex items-center gap-3 ${align === 'right' ? 'lg:flex-row-reverse' : ''}`}>
      <span className="h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
      <h3 className="font-heading text-lg font-semibold text-light md:text-xl">{point.title}</h3>
      {/* hairline reaching towards the shield */}
      <span
        className={`hidden h-px flex-1 lg:block ${
          align === 'right' ? 'bg-gradient-to-l from-gold/50 to-transparent' : 'bg-gradient-to-r from-gold/50 to-transparent'
        }`}
        aria-hidden="true"
      />
    </div>
    <p className={`mt-2 font-body text-sm leading-relaxed text-muted md:text-base ${align === 'right' ? 'pl-5 lg:pl-0 lg:pr-5' : 'pl-5'}`}>
      {point.text}
    </p>
  </li>
)

const HygieneSectionPreview = () => {
  const stageRef = useRef(null)
  const seen = useInView(stageRef, { rootMargin: '0px 0px -18% 0px', once: true }) // start the reveal

  return (
    <ScrollSection id="hygiene" className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader title="Hygiene & Safety" subtitle="Our Commitment" className="!mb-6 md:!mb-8" />
        </AnimatedElement>

        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <p className="mx-auto max-w-3xl text-center font-body text-base leading-relaxed text-muted md:text-lg">
            At Kalanoir, hygiene and safety are our top priorities. We follow the highest standards of sterilization and
            cleanliness, because exceptional artistry and uncompromising hygiene go hand in hand.
          </p>
        </AnimatedElement>

        <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-[1fr_minmax(0,26rem)_1fr] lg:gap-6">
          <ul className="order-2 grid gap-7 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-14">
            {points.slice(0, 2).map((point, index) => (
              <Point key={point.title} point={point} index={index} seen={seen} align="right" />
            ))}
          </ul>

          {/* the shield */}
          <div ref={stageRef} className="order-1 mx-auto w-full max-w-[26rem] lg:order-2">
            <ShieldStage shown={seen} className="h-[300px] w-full sm:h-[360px] lg:h-[440px]" />
          </div>

          <ul className="order-3 grid gap-7 sm:grid-cols-2 lg:grid-cols-1 lg:gap-14">
            {points.slice(2).map((point, index) => (
              <Point key={point.title} point={point} index={index + 2} seen={seen} align="left" />
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center lg:mt-8">
          <Link to="/hygiene">
            <Button variant="secondary">View More</Button>
          </Link>
        </div>
      </div>
    </ScrollSection>
  )
}

export default HygieneSectionPreview
