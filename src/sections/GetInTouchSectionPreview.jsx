import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import StudioCard from '../components/ui/StudioCard'
import ContactShortcuts from '../components/ui/ContactShortcuts'
import siteConfig from '../config/siteConfig'

/** The way to book: the invitation and one-tap contact on one side, the studio's card on the other */
const GetInTouchSectionPreview = () => {
  const { workingHours } = siteConfig.contact

  return (
    <ScrollSection id="get-in-touch" className="overflow-x-clip bg-darker px-4 py-section sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader title="Get In Touch" subtitle="Book Your Appointment" />
        </AnimatedElement>

        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <div className="grid items-center gap-y-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-x-12">
            <div className="text-center lg:text-left">
              <p className="mx-auto max-w-lg font-body text-base leading-relaxed text-muted md:text-lg lg:mx-0">
                Ready to start your tattoo journey? Book an appointment with us and let&apos;s create something amazing together.
              </p>

              <Link
                to="/book-appointment"
                className="mt-8 inline-flex min-h-[56px] items-center justify-center rounded-button bg-gold px-9 py-4 font-heading text-lg font-bold text-black shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_44px_rgba(212,175,55,0.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-darker active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 md:px-12 md:text-xl"
              >
                Book Appointment
              </Link>

              <ContactShortcuts className="mt-9 justify-center lg:justify-start" />

              {/* each set of hours stays in one piece: on a narrow phone the second drops to its own line */}
              <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2.5 font-body text-sm tracking-wide text-light/45 lg:justify-start">
                <span className="whitespace-nowrap">{workingHours.weekdays.display}</span>
                <span className="hidden min-[400px]:inline" aria-hidden="true">
                  &middot;
                </span>
                <span className="whitespace-nowrap">{workingHours.weekend.display}</span>
              </p>
            </div>

            <StudioCard className="mx-auto w-full max-w-[600px]" />
          </div>
        </AnimatedElement>
      </div>
    </ScrollSection>
  )
}

export default GetInTouchSectionPreview
