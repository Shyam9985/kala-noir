import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import siteConfig from '../../config/siteConfig'

const Footer = () => {
  const { business, contact, social } = siteConfig
  const isHomePage = useLocation().pathname === '/'

  const handleLogoClick = (e) => {
    if (isHomePage) {
      e.preventDefault()
      const home = document.getElementById('home')
      if (home) home.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', '#home')
    }
  }

  return (
    <footer className="bg-darker border-t border-darker mt-section-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2">
            <Link to="/#home" onClick={handleLogoClick} className="inline-flex items-center gap-4 mb-4">
              <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-dark border border-white/20 overflow-hidden shrink-0">
                <img
                  src="/assets/logo.png"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl md:text-2xl font-heading font-bold text-light">
                KALANOIR
              </span>
            </Link>
            <p className="text-muted font-body text-sm md:text-base leading-relaxed mb-2">
              {business.tagline}
            </p>
            <p className="text-light font-body text-sm leading-relaxed mb-4">
              {business.description}
            </p>
            {/* Social Media Links - Moved here for better layout */}
            <div>
              <h3 className="text-base font-heading font-semibold text-light mb-3">
                Follow Us
              </h3>
              <div className="-ml-2.5 flex">
                {social.whatsapp && (
                  <a
                    href={social.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center text-muted hover:text-gold transition-all duration-300 hover:scale-110"
                    aria-label={social.whatsapp.label}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                )}
                {social.instagram && (
                  <a
                    href={social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center text-muted hover:text-gold transition-all duration-300 hover:scale-110"
                    aria-label={social.instagram.label}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
                {social.facebook && (
                  <a
                    href={social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center text-muted hover:text-gold transition-all duration-300 hover:scale-110"
                    aria-label={social.facebook.label}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-heading font-semibold text-light mb-3">
              Quick Links
            </h3>
            <ul className="space-y-1.5 [@media(pointer:coarse)]:space-y-0">
              <li>
                <Link to="/about" className="tap-row text-muted hover:text-gold font-body text-sm transition-colors duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link to="/tattoo-works" className="tap-row text-muted hover:text-gold font-body text-sm transition-colors duration-300">
                  Tattoo Works
                </Link>
              </li>
              <li>
                <Link to="/hygiene" className="tap-row text-muted hover:text-gold font-body text-sm transition-colors duration-300">
                  Hygiene & Safety
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="tap-row text-muted hover:text-gold font-body text-sm transition-colors duration-300">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-heading font-semibold text-light mb-3">
              Contact
            </h3>
            <ul className="space-y-2 text-muted font-body text-sm">
              <li>
                <a href={contact.phone.link} className="tap-row hover:text-gold transition-colors duration-300 flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a href={contact.email.link} className="tap-row hover:text-gold transition-colors duration-300 flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  {/* a long address may break onto a second line rather than run out of its column */}
                  <span className="min-w-0 [overflow-wrap:anywhere]">{contact.email.display}</span>
                </a>
              </li>
              <li>
                <p className="text-light text-xs">{contact.workingHours.weekdays.display}</p>
                <p className="text-light text-xs">{contact.workingHours.weekend.display}</p>
              </li>
              <li>
                <p className="text-light text-xs leading-relaxed">
                  {contact.address.street}<br />
                  {contact.address.city}, {contact.address.state} {contact.address.pincode}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-darker">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-muted font-body text-xs md:text-sm text-center md:text-left">
              © {new Date().getFullYear()} {business.name}. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link to="/privacy" className="tap-row text-muted hover:text-gold font-body text-xs transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="tap-row text-muted hover:text-gold font-body text-xs transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
