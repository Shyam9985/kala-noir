import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import NameReveal from '../components/ui/NameReveal'
import siteConfig from '../config/siteConfig'

/** Our story: the name shown as the two words it is made of, then the statement and the story behind it */
const AboutSectionPreview = () => {
  return (
    <ScrollSection id="about" className="relative overflow-x-clip px-4 py-section sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader title="About Kalanoir" subtitle="Our Story" />
        </AnimatedElement>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2"
            style={{ background: 'radial-gradient(closest-side, rgba(212,175,55,0.12), transparent)' }}
          />
          <NameReveal
            className="relative"
            first={{ word: 'KALA', meaning: 'Art, in Sanskrit' }}
            second={{ word: 'NOIR', meaning: 'Depth, mystery, sophistication' }}
          />
        </div>

        <div className="mx-auto mt-10 max-w-5xl md:mt-14">
          {/* the studio's statement, followed by the story behind it */}
          <AnimatedElement animation="fadeInUp" delay={0.15}>
            <p className="mx-auto mb-8 max-w-4xl text-center font-heading text-xl font-semibold leading-relaxed text-light md:mb-10 md:text-2xl">
              {siteConfig.business.description}
            </p>
          </AnimatedElement>
          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <div className="mb-10 grid gap-6 font-body text-base leading-relaxed text-muted md:grid-cols-2 md:gap-12 md:text-lg">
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
              <Button variant="secondary">View More</Button>
            </Link>
          </div>
        </div>
      </div>
    </ScrollSection>
  )
}

export default AboutSectionPreview
