import React from 'react'
import siteConfig from '../../config/siteConfig'

const ICONS = {
  call: 'M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02L6.6 10.8z',
  whatsapp:
    'M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3zm4.6 12.3c-.2.55-1.15 1.05-1.6 1.1-.4.05-.95.07-1.5-.1a13 13 0 01-1.4-.5 10.6 10.6 0 01-4.1-3.6c-.3-.4-.85-1.2-.85-2.2s.55-1.55.75-1.75a.8.8 0 01.55-.25h.4c.13 0 .3-.05.47.36.2.45.65 1.55.7 1.66.06.1.1.24.02.38-.25.5-.52.6-.4.85.5.85 1.2 1.6 2.4 2.15.2.1.35.08.47-.05l.55-.65c.15-.2.3-.15.5-.1l1.5.75c.2.1.35.15.4.25.05.1.05.55-.15 1.1z',
  email: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm8 7.2L5.3 7H18.7L12 12.2zM5 8.6V17h14V8.6l-7 5.4-7-5.4z',
  directions: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
}

/** One-tap ways to reach the studio: call, WhatsApp, email, directions */
const ContactShortcuts = ({ className = '' }) => {
  const { contact, social, maps } = siteConfig
  const shortcuts = [
    { id: 'call', label: 'Call', href: contact.phone.link, hint: `Call ${contact.phone.display}` },
    { id: 'whatsapp', label: 'WhatsApp', href: social.whatsapp.url, hint: 'Message us on WhatsApp', external: true },
    { id: 'email', label: 'Email', href: contact.email.link, hint: `Email ${contact.email.display}` },
    { id: 'directions', label: 'Directions', href: maps.directUrl, hint: 'Directions on Google Maps', external: true },
  ]

  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-4 sm:gap-x-8 ${className}`}>
      {shortcuts.map((shortcut) => (
        <li key={shortcut.id}>
          <a
            href={shortcut.href}
            aria-label={shortcut.hint}
            {...(shortcut.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex flex-col items-center gap-2 font-body text-xs text-light/70 transition-colors duration-300 hover:text-light focus:outline-none sm:text-sm"
          >
            <span className="glass flex h-14 w-14 items-center justify-center rounded-full border border-gold/45 text-gold transition-all duration-300 group-hover:-translate-y-1 group-hover:border-gold group-hover:bg-gold group-hover:text-black group-hover:shadow-glow group-focus-visible:ring-2 group-focus-visible:ring-gold motion-reduce:transition-none">
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
                <path d={ICONS[shortcut.id]} />
              </svg>
            </span>
            {shortcut.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default ContactShortcuts
