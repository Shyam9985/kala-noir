import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'

const TermsOfServicePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <main className="flex-grow pt-20 md:pt-24">
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
          <div className="max-w-4xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <SectionHeader 
                title="Terms of Service" 
                subtitle="Studio Policies"
              />
            </AnimatedElement>

            <div className="space-y-8 text-muted font-body text-base leading-relaxed">
              <AnimatedElement animation="fadeInUp" delay={0.2}>
                <div>
                  <p className="text-sm text-muted mb-6">
                    <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <p>
                    Welcome to Kalanoir Tattoo Studio. By accessing our website and using our services, 
                    you agree to comply with and be bound by these Terms of Service. Please read these 
                    terms carefully before booking an appointment or using our services.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    1. Age Requirement
                  </h3>
                  <p>
                    All clients must be at least 18 years of age to receive tattoo services. Valid government-issued 
                    photo identification is required before any service is provided. We do not tattoo minors under 
                    any circumstances.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.15}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    2. Appointment Booking and Deposits
                  </h3>
                  <div className="space-y-3">
                    <p>
                      <strong className="text-light">Booking:</strong> Appointments can be booked through our 
                      website, phone, or in person. All appointments are subject to availability.
                    </p>
                    <p>
                      <strong className="text-light">Deposits:</strong> A non-refundable deposit may be required 
                      to secure your appointment. The deposit amount will be applied to your final tattoo cost.
                    </p>
                    <p>
                      <strong className="text-light">Cancellations:</strong> If you need to cancel or reschedule, 
                      please provide at least 48 hours notice. Late cancellations may result in deposit forfeiture.
                    </p>
                  </div>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.2}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    3. Health and Safety Requirements
                  </h3>
                  <p>Clients must:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                    <li>Disclose any medical conditions, allergies, or medications that may affect tattooing</li>
                    <li>Not be under the influence of alcohol or drugs</li>
                    <li>Not be pregnant or breastfeeding</li>
                    <li>Be in good general health on the day of the appointment</li>
                    <li>Follow all pre-care instructions provided by the artist</li>
                  </ul>
                  <p className="mt-3">
                    We reserve the right to refuse service if we believe it would compromise your health or safety.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.25}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    4. Design and Artistic Rights
                  </h3>
                  <div className="space-y-3">
                    <p>
                      <strong className="text-light">Custom Designs:</strong> All custom tattoo designs created 
                      by our artists remain the intellectual property of Kalanoir Tattoo Studio unless otherwise 
                      agreed in writing.
                    </p>
                    <p>
                      <strong className="text-light">Design Modifications:</strong> Minor adjustments can be made 
                      during the consultation. Significant changes may require rescheduling and additional fees.
                    </p>
                    <p>
                      <strong className="text-light">Artist Discretion:</strong> Our artists reserve the right to 
                      refuse any design that they deem inappropriate, offensive, or outside their artistic style.
                    </p>
                  </div>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    5. Pricing and Payment
                  </h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Pricing is provided as an estimate and may vary based on final design and time required</li>
                    <li>Payment is due upon completion of the tattoo</li>
                    <li>We accept cash, UPI, and bank transfers</li>
                    <li>Tips are appreciated but not mandatory</li>
                  </ul>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    6. Aftercare and Touch-Ups
                  </h3>
                  <div className="space-y-3">
                    <p>
                      <strong className="text-light">Aftercare Instructions:</strong> You will receive detailed 
                      aftercare instructions. Proper aftercare is essential for optimal healing and tattoo appearance.
                    </p>
                    <p>
                      <strong className="text-light">Touch-Ups:</strong> One complimentary touch-up session is 
                      included within 3 months of your initial tattoo, provided you have followed proper aftercare. 
                      Additional touch-ups may incur charges.
                    </p>
                    <p>
                      <strong className="text-light">Healing Issues:</strong> We are not responsible for healing 
                      complications resulting from failure to follow aftercare instructions or underlying health conditions.
                    </p>
                  </div>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    7. Photography and Portfolio Use
                  </h3>
                  <p>
                    By receiving services at Kalanoir, you grant us permission to photograph your tattoo for 
                    portfolio and promotional purposes on our website and social media. If you prefer not to be 
                    photographed, please inform us before your appointment.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={1.0}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    8. Liability and Consent
                  </h3>
                  <p>
                    By agreeing to receive tattoo services, you acknowledge that:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                    <li>Tattooing involves inherent risks including infection, scarring, and allergic reactions</li>
                    <li>You have disclosed all relevant medical information</li>
                    <li>You are receiving the tattoo of your own free will</li>
                    <li>You release Kalanoir from liability for issues arising from improper aftercare</li>
                    <li>Tattoos are permanent and removal is difficult and expensive</li>
                  </ul>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={1.1}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    9. Studio Conduct
                  </h3>
                  <p>
                    To ensure a comfortable environment for all clients and staff:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                    <li>Be respectful to artists and other clients</li>
                    <li>Arrive on time for your appointment</li>
                    <li>Limit the number of guests accompanying you</li>
                    <li>Maintain personal hygiene</li>
                    <li>Follow all studio rules and artist instructions</li>
                  </ul>
                  <p className="mt-3">
                    We reserve the right to refuse service or terminate an appointment for disruptive behavior.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={1.2}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    10. Changes to Terms
                  </h3>
                  <p>
                    We reserve the right to modify these Terms of Service at any time. Changes will be effective 
                    immediately upon posting to our website. Your continued use of our services constitutes 
                    acceptance of any modifications.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={1.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    11. Contact Information
                  </h3>
                  <p>
                    For questions about these Terms of Service, please contact us:
                  </p>
                  <div className="mt-4 space-y-2">
                    <p>
                      <strong className="text-light">Email:</strong>{' '}
                      <a href="mailto:kalanoirtattoo@gmail.com" className="text-gold hover:text-primary transition-colors">
                        kalanoirtattoo@gmail.com
                      </a>
                    </p>
                    <p>
                      <strong className="text-light">Phone:</strong>{' '}
                      <a href="tel:+919553026999" className="text-gold hover:text-primary transition-colors">
                        +91 95530 26999
                      </a>
                    </p>
                    <p>
                      <strong className="text-light">Address:</strong> Near Chiranjeevi Bus stand, 
                      Kambala Cheruvu, Rajamahendravaram, Andhra Pradesh 533015
                    </p>
                  </div>
                </div>
              </AnimatedElement>
            </div>

            <AnimatedElement animation="fadeInUp" delay={1.4}>
              <div className="mt-12 text-center">
                <Link to="/">
                  <Button variant="secondary">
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

export default TermsOfServicePage
