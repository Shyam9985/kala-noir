import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import Toast from '../components/ui/Toast'
import siteConfig from '../config/siteConfig'

const BookAppointmentPage = () => {
  const { contact, maps, artists, formspreeFormId } = siteConfig

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    tattooIdea: '',
    preferredArtist: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState({ message: '', visible: false })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeFormId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || null,
          preferredDate: formData.preferredDate || 'Not specified',
          tattooIdea: formData.tattooIdea,
          preferredArtist: formData.preferredArtist || 'No preference',
          _subject: 'New Appointment Request - Kalanoir',
        }),
      })
      if (res.ok) {
        setToast({ message: 'Thank you! We will contact you soon.', visible: true })
        setFormData({ name: '', phone: '', email: '', preferredDate: '', tattooIdea: '', preferredArtist: '' })
      } else {
        let errorMessage = 'Something went wrong. Please try again.'
        try {
          const data = await res.json()
          if (data.errors && data.errors.length > 0) {
            errorMessage = data.errors.map((e) => e.message).join('. ')
          } else if (data.error) {
            errorMessage = data.error
          }
        } catch {
          // use default message
        }
        setToast({ message: errorMessage, visible: true })
      }
    } catch {
      setToast({ message: 'Could not submit. Please try again or contact us directly.', visible: true })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <Toast
        message={toast.message}
        visible={toast.visible}
        onClose={() => setToast((t) => ({ ...t, visible: false }))}
        duration={1500}
      />
      <main className="flex-grow pt-20 md:pt-24">
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
          <div className="max-w-4xl mx-auto">
            <AnimatedElement animation="fadeInUp" delay={0}>
              <SectionHeader 
                title="Book Appointment" 
                subtitle="Get In Touch"
              />
            </AnimatedElement>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 form-animate-fast">
              {/* Contact Form */}
              <AnimatedElement animation="slideInLeft" delay={0.05}>
                <h3 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-6">
                  Book Appointment
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-light font-body text-sm mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-4 py-3 bg-black border border-darker rounded-button text-light font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-light font-body text-sm mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-4 py-3 bg-black border border-darker rounded-button text-light font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder={contact.phone.display}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-light font-body text-sm mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-4 py-3 bg-black border border-darker rounded-button text-light font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="block text-light font-body text-sm mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full min-h-[44px] px-4 py-3 bg-black border border-darker rounded-button text-light font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label htmlFor="tattooIdea" className="block text-light font-body text-sm mb-2">
                      Tattoo Idea *
                    </label>
                    <textarea
                      id="tattooIdea"
                      name="tattooIdea"
                      required
                      value={formData.tattooIdea}
                      onChange={handleChange}
                      rows="4"
                      className="w-full min-h-[120px] px-4 py-3 bg-black border border-darker rounded-button text-light font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 resize-none"
                      placeholder="Describe your tattoo idea, placement, size, and style preferences..."
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredArtist" className="block text-light font-body text-sm mb-2">
                      Preferred Artist
                    </label>
                    <select
                      id="preferredArtist"
                      name="preferredArtist"
                      value={formData.preferredArtist}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-4 py-3 bg-black border border-darker rounded-button text-light font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                    >
                      <option value="">Select an artist</option>
                      {artists.map((artist) => (
                        <option key={artist} value={artist}>
                          {artist}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    className={`w-full border-2 transition-colors duration-300 ${isSubmitting ? 'bg-gray-600 border-gray-500 text-gray-300 cursor-not-allowed' : 'border-white'}`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Request'}
                  </Button>                 
                </form>
              </AnimatedElement>

              {/* Contact Info */}
              <AnimatedElement animation="slideInRight" delay={0.1}>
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
                    ></iframe>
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

            <div className="text-center mt-12">
              <Link to="/">
                <Button variant="secondary">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </ScrollSection>
      </main>
    </div>
  )
}

export default BookAppointmentPage
