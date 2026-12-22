import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import siteConfig from '../config/siteConfig'

const GetInTouchSectionPreview = () => {
  const { contact } = siteConfig

  return (
    <ScrollSection id="get-in-touch" className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="Get In Touch" 
            subtitle="Book Your Appointment"
          />
        </AnimatedElement>

        <div className="max-w-3xl mx-auto text-center">
          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <p className="text-muted font-body text-base md:text-lg leading-relaxed mb-10 md:mb-12">
              Ready to start your tattoo journey? Book an appointment with us and let's create something amazing together.
            </p>
          </AnimatedElement>

          <AnimatedElement animation="fadeInUp" delay={0.3}>
            <div className="flex justify-center">
              <Link to="/book-appointment" className="group">
                <button className="relative min-h-[56px] px-8 md:px-12 py-4 md:py-5 bg-gold text-black font-heading font-bold text-lg md:text-xl rounded-button transition-all duration-300 hover:scale-105 hover:shadow-primary hover:shadow-2xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-gold focus:ring-offset-2 focus:ring-offset-darker">
                  <span className="relative z-10">Book Appointment</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gold via-primary-light to-gold opacity-0 group-hover:opacity-100 rounded-button transition-opacity duration-300"></div>
                  <div className="absolute inset-0 rounded-button bg-gold opacity-100 group-hover:opacity-0 transition-opacity duration-300"></div>
                </button>
              </Link>
            </div>
          </AnimatedElement>

          <AnimatedElement animation="fadeInUp" delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-muted">
              <a href={contact.phone.link} className="hover:text-gold transition-colors duration-300">
                📞 {contact.phone.display}
              </a>
              <span className="text-darker">•</span>
              <a href={contact.email.link} className="hover:text-gold transition-colors duration-300">
                ✉️ {contact.email.display}
              </a>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </ScrollSection>
  )
}

export default GetInTouchSectionPreview
