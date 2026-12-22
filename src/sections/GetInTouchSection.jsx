import React from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import siteConfig from '../config/siteConfig'

const GetInTouchSection = () => {
  const { contact, maps } = siteConfig

  return (
    <ScrollSection id="get-in-touch" className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="Get In Touch" 
            subtitle="Book Your Appointment"
          />
        </AnimatedElement>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* CTA - links to Book Appointment page */}
          <AnimatedElement animation="slideInLeft" delay={0.2}>
            <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-6">
              Book Appointment
            </h3>
            <p className="text-muted font-body text-base leading-relaxed mb-8">
              Ready to start your tattoo journey? Fill out our appointment form and we'll get back to you soon.
            </p>
            <Link to="/book-appointment">
              <Button variant="primary" className="w-full">
                Go to Book Appointment
              </Button>
            </Link>
          </AnimatedElement>

          {/* Contact Info */}
          <AnimatedElement animation="slideInRight" delay={0.3}>
            <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-6">
              Contact Information
            </h3>
            <div className="space-y-8 mb-8">
              <div>
                <h4 className="text-lg font-heading font-semibold text-gold mb-3">
                  Phone
                </h4>
                <a href={contact.phone.link} className="text-light font-body text-base hover:text-gold transition-colors duration-300">
                  {contact.phone.display}
                </a>
              </div>

              <div>
                <h4 className="text-lg font-heading font-semibold text-gold mb-3">
                  Email
                </h4>
                <a href={contact.email.link} className="text-light font-body text-base hover:text-gold transition-colors duration-300">
                  {contact.email.display}
                </a>
              </div>

              <div>
                <h4 className="text-lg font-heading font-semibold text-gold mb-3">
                  Address
                </h4>
                <p className="text-light font-body text-base leading-relaxed">
                  {contact.address.street}<br />
                  {contact.address.city}, {contact.address.state} {contact.address.pincode}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-heading font-semibold text-gold mb-3">
                  Working Hours
                </h4>
                <p className="text-light font-body text-base">
                  {contact.workingHours.weekdays.display}<br />
                  {contact.workingHours.weekend.display}
                </p>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-8">
              <h4 className="text-lg font-heading font-semibold text-gold mb-3">
                Find Us
              </h4>
              <div className="w-full h-64 md:h-80 rounded-card overflow-hidden border border-darker">
                <iframe
                  src={maps.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studio Location"
                  className="w-full h-full"
                />
              </div>
              <div className="mt-4">
                <a 
                  href={maps.directUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gold hover:text-light text-sm font-body hover:underline transition-colors duration-300"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </ScrollSection>
  )
}

export default GetInTouchSection
