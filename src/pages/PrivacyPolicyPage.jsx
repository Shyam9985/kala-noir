import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'

const PrivacyPolicyPage = () => {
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
                title="Privacy Policy" 
                subtitle="Your Privacy Matters"
              />
            </AnimatedElement>

            <div className="space-y-8 text-muted font-body text-base leading-relaxed">
              <AnimatedElement animation="fadeInUp" delay={0.2}>
                <div>
                  <p className="text-sm text-muted mb-6">
                    <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <p>
                    At Kalanoir Tattoo Studio, we are committed to protecting your privacy and ensuring 
                    the security of your personal information. This Privacy Policy explains how we collect, 
                    use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    1. Information We Collect
                  </h3>
                  <div className="space-y-3">
                    <p>
                      <strong className="text-light">Personal Information:</strong> We may collect personal 
                      information such as your name, email address, phone number, and appointment details when 
                      you book an appointment or contact us through our website.
                    </p>
                    <p>
                      <strong className="text-light">Usage Data:</strong> We automatically collect information 
                      about your device and how you interact with our website, including IP address, browser type, 
                      pages visited, and time spent on our site.
                    </p>
                  </div>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.15}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    2. How We Use Your Information
                  </h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>To process and manage your tattoo appointments</li>
                    <li>To communicate with you about your bookings and inquiries</li>
                    <li>To send you important updates about our services</li>
                    <li>To improve our website and services</li>
                    <li>To comply with legal obligations</li>
                  </ul>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.2}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    3. Information Sharing and Disclosure
                  </h3>
                  <p>
                    We do not sell, trade, or rent your personal information to third parties. We may share 
                    your information only in the following circumstances:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                    <li>With your explicit consent</li>
                    <li>To comply with legal requirements or protect our rights</li>
                    <li>With service providers who assist in our operations (under strict confidentiality)</li>
                  </ul>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.25}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    4. Data Security
                  </h3>
                  <p>
                    We implement appropriate technical and organizational measures to protect your personal 
                    information against unauthorized access, alteration, disclosure, or destruction. However, 
                    no method of transmission over the internet is 100% secure, and we cannot guarantee 
                    absolute security.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.7}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    5. Cookies and Tracking Technologies
                  </h3>
                  <p>
                    Our website may use cookies and similar tracking technologies to enhance your browsing 
                    experience. You can control cookie settings through your browser preferences.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    6. Your Rights
                  </h3>
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                    <li>Access your personal information we hold</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Withdraw consent for data processing</li>
                  </ul>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    7. Children's Privacy
                  </h3>
                  <p>
                    Our services are not intended for individuals under the age of 18. We do not knowingly 
                    collect personal information from children. If you believe we have collected information 
                    from a minor, please contact us immediately.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={0.3}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    8. Changes to This Privacy Policy
                  </h3>
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of any changes 
                    by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                  </p>
                </div>
              </AnimatedElement>

              <AnimatedElement animation="fadeInUp" delay={1.1}>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-light mb-4">
                    9. Contact Us
                  </h3>
                  <p>
                    If you have any questions or concerns about this Privacy Policy or our data practices, 
                    please contact us:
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

            <AnimatedElement animation="fadeInUp" delay={1.2}>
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

export default PrivacyPolicyPage
