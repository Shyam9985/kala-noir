import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import Button from '../components/ui/Button'
import Toast from '../components/ui/Toast'
import ContactShortcuts from '../components/ui/ContactShortcuts'
import siteConfig from '../config/siteConfig'

// text-base keeps phones from zooming in when a field gets focus
const control =
  'block w-full rounded-button border border-white/10 bg-black/40 px-4 py-3 font-body text-base text-light placeholder:text-muted transition-colors duration-300 [color-scheme:dark] hover:border-white/25 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 motion-reduce:transition-none'

const field = `${control} min-h-[48px]`

const fieldLabel = 'mb-2 block font-body text-sm text-light/80'

const textLink =
  'rounded font-body transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none'

// line icons of the contact list, drawn on a 24 x 24 grid
const ICONS = {
  phone:
    'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  email: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  address: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  hours: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
}

/** Centred title of a panel, with a small gold diamond on a hairline beneath it */
const BlockTitle = ({ children }) => (
  <div className="mb-8 text-center">
    <h2 className="text-balance font-heading text-2xl font-semibold text-light">{children}</h2>
    <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  </div>
)

/** One line of the contact list: gold icon, gold label, the value beneath it */
const ContactRow = ({ icon, label, children }) => (
  <div className="flex items-start gap-4">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={ICONS[icon]} />
      </svg>
    </span>
    <div className="min-w-0">
      <h3 className="font-heading text-base font-semibold text-gold">{label}</h3>
      {children}
    </div>
  </div>
)

// phone and email: a 44px tall tap target; the margins pull the text back up under its label
const contactLink = `${textLink} -mb-2.5 -mt-1.5 flex min-h-[44px] w-fit items-center text-base text-light hover:text-gold`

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
        {/* Hero: the page title over a faint warm glow */}
        <ScrollSection className="relative overflow-hidden bg-darker px-4 pb-12 pt-10 sm:px-6 md:py-section lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2"
            style={{ background: 'radial-gradient(closest-side, rgba(212,175,55,0.12), transparent)' }}
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <AnimatedElement animation="fadeInUp" delay={0}>
              <p className="mb-3 font-body text-sm uppercase tracking-wider text-gold md:text-base">
                Get In Touch
              </p>
              <h1 className="font-heading text-4xl font-semibold text-light md:text-5xl lg:text-6xl">
                Book Appointment
              </h1>
              <span
                className="mx-auto mt-6 block h-px w-24 bg-gradient-to-r from-transparent via-gold/70 to-transparent"
                aria-hidden="true"
              />
              <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                Ready to start your tattoo journey? Book an appointment with us and let&apos;s create something amazing together.
              </p>
            </AnimatedElement>
          </div>
        </ScrollSection>

        {/* The form on the left, the ways to reach the studio on the right (form first on small screens) */}
        <ScrollSection className="bg-black px-4 py-section sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="form-animate-fast grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
              {/* Contact Form */}
              <AnimatedElement animation="fadeInUp" delay={0.05} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-gold/40 bg-[linear-gradient(160deg,#262626,#111111_70%)] p-6 shadow-[0_30px_60px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.07)] sm:p-8 lg:p-10">
                  <BlockTitle>Book Appointment</BlockTitle>

                  <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-6">
                    <div>
                      <label htmlFor="name" className={fieldLabel}>
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={field}
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className={fieldLabel}>
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className={field}
                        placeholder={contact.phone.display}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={fieldLabel}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={field}
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="preferredDate" className={fieldLabel}>
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={field}
                      />
                    </div>

                    {/* on wide screens this field takes up the height left over beside the contact column */}
                    <div className="flex flex-1 flex-col">
                      <label htmlFor="tattooIdea" className={fieldLabel}>
                        Tattoo Idea *
                      </label>
                      <textarea
                        id="tattooIdea"
                        name="tattooIdea"
                        required
                        value={formData.tattooIdea}
                        onChange={handleChange}
                        rows="4"
                        className={`${control} min-h-[120px] flex-1 resize-none`}
                        placeholder="Describe your tattoo idea, placement, size, and style preferences..."
                      />
                    </div>

                    <div>
                      <label htmlFor="preferredArtist" className={fieldLabel}>
                        Preferred Artist
                      </label>
                      <select
                        id="preferredArtist"
                        name="preferredArtist"
                        value={formData.preferredArtist}
                        onChange={handleChange}
                        className={field}
                      >
                        <option value="" className="bg-dark text-light">Select an artist</option>
                        {artists.map((artist) => (
                          <option key={artist} value={artist} className="bg-dark text-light">
                            {artist}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`mt-2 min-h-[48px] w-full rounded-button bg-gold px-6 py-3 font-heading text-base font-semibold tracking-wide text-black transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark motion-reduce:transition-none ${
                        isSubmitting
                          ? 'cursor-not-allowed opacity-50'
                          : 'hover:bg-primary-light hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] active:scale-[0.98]'
                      }`}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Request'}
                    </button>
                  </form>
                </div>
              </AnimatedElement>

              {/* Contact Info */}
              <AnimatedElement animation="fadeInUp" delay={0.1} className="h-full">
                <div className="flex h-full flex-col gap-8">
                  <div className="glass rounded-card border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
                    <div className="p-6 sm:p-8">
                      <BlockTitle>Contact Information</BlockTitle>

                      <div className="space-y-6">
                        <ContactRow icon="phone" label="Phone">
                          <a href={contact.phone.link} className={contactLink}>
                            {contact.phone.display}
                          </a>
                        </ContactRow>

                        <ContactRow icon="email" label="Email">
                          <a href={contact.email.link} className={`${contactLink} break-all`}>
                            {contact.email.display}
                          </a>
                        </ContactRow>

                        <ContactRow icon="address" label="Address">
                          <p className="mt-1 font-body text-base leading-relaxed text-light">
                            {contact.address.street}<br />
                            {contact.address.city}, {contact.address.state} {contact.address.pincode}
                          </p>
                        </ContactRow>

                        <ContactRow icon="hours" label="Working Hours">
                          <p className="mt-1 font-body text-base leading-relaxed text-light">
                            {contact.workingHours.weekdays.display}<br />
                            {contact.workingHours.weekend.display}
                          </p>
                        </ContactRow>
                      </div>
                    </div>

                    {/* narrow side padding, so the four buttons stay on one row on a phone */}
                    <div className="border-t border-white/10 px-2 py-6 sm:px-8">
                      <ContactShortcuts className="justify-center" />
                    </div>
                  </div>

                  {/* Google Maps Embed */}
                  <div className="glass overflow-hidden rounded-card border border-gold/40 shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
                    <h3 className="px-6 py-4 font-heading text-lg font-semibold text-gold">
                      Find Us
                    </h3>
                    <div className="h-64 w-full border-y border-gold/20 md:h-80 lg:h-64">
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
                    <div className="px-6 py-1">
                      <a
                        href={maps.directUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${textLink} inline-flex min-h-[44px] items-center text-sm text-gold hover:text-light hover:underline`}
                      >
                        View on Google Maps →
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedElement>
            </div>

            <AnimatedElement animation="fadeInUp" delay={0.1} className="mt-12">
              <div className="flex justify-center">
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

export default BookAppointmentPage
