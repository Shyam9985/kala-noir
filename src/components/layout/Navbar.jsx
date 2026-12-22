import React, { useState, useEffect, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navLinks, HOME_SECTIONS_ORDER } from '../../config/navConfig'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const navigate = useNavigate()
  const isHomePage = location.pathname === '/'

  const updateActiveSection = useCallback(() => {
    if (!isHomePage) return

    for (let i = HOME_SECTIONS_ORDER.length - 1; i >= 0; i--) {
      const sectionId = HOME_SECTIONS_ORDER[i]
      const section = document.getElementById(sectionId)
      // measured on screen so it also works for sections that are pinned while scrolling
      if (section && section.getBoundingClientRect().top <= 120) {
        setActiveSection(sectionId)
        if (window.location.hash !== `#${sectionId}`) {
          window.history.replaceState(null, '', `#${sectionId}`)
        }
        return
      }
    }
    setActiveSection('home')
  }, [isHomePage])

  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(window.scrollY > 20)
      const handleScroll = () => setIsScrolled(window.scrollY > 20)
      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => window.removeEventListener('scroll', handleScroll)
    }

    // On home: set initial from hash or default to home
    const hash = window.location.hash.slice(1)
    if (hash && HOME_SECTIONS_ORDER.includes(hash)) {
      setActiveSection(hash)
    } else {
      setActiveSection('home')
      if (!hash) window.history.replaceState(null, '', '#home')
    }

    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20)
          updateActiveSection()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHomePage, updateActiveSection])

  const handleNavClick = (e, link) => {
    e.preventDefault()
    setIsOpen(false)

    if (link.isHash || (link.hasSectionOnHome && isHomePage)) {
      const section = document.getElementById(link.id)
      if (isHomePage && section) {
        // a pinned section sits inside a spacer; its start is the top of that spacer
        const spacer = section.parentElement?.classList.contains('pin-spacer') ? section.parentElement : null
        ;(spacer || section).scrollIntoView({ behavior: 'smooth', block: 'start' })
        setActiveSection(link.id)
        window.history.pushState(null, '', `#${link.id}`)
      } else {
        navigate(link.hashPath || link.path)
      }
    } else {
      navigate(link.path)
    }
  }

  const isLinkActive = (link) => {
    if (isHomePage && (link.isHash || link.hasSectionOnHome)) {
      return activeSection === link.id
    }
    if (!isHomePage && link.path !== '/') {
      return location.pathname === link.path
    }
    return false
  }

  const getLinkPath = (link) => {
    if (isHomePage && (link.isHash || link.hasSectionOnHome)) {
      return link.hashPath || link.path
    }
    return link.path
  }

  const useHashBehavior = (link) => {
    return link.isHash || (link.hasSectionOnHome && isHomePage)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-black/95 backdrop-blur-sm border-b border-darker shadow-lg'
        : 'bg-black/95 md:bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/#home"
            onClick={(e) => {
              if (isHomePage) {
                e.preventDefault()
                const home = document.getElementById('home')
                if (home) home.scrollIntoView({ behavior: 'smooth', block: 'start' })
                setActiveSection('home')
                window.history.replaceState(null, '', '#home')
              }
              setIsOpen(false)
            }}
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer transition-all duration-300 hover:opacity-90"
            aria-label="Kalanoir - Home"
          >
            <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark border border-white/20 overflow-hidden shrink-0">
              <img src="/assets/logo.png" alt="" className="w-full h-full object-cover" />
            </div>
            <span className="text-lg md:text-xl font-heading font-bold text-light transition-colors duration-300 hover:text-gold">
              KALANOIR
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) =>
              useHashBehavior(link) ? (
                <a
                  key={link.id}
                  href={getLinkPath(link)}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-3 lg:px-4 py-2 text-sm lg:text-base font-body transition-all duration-300 cursor-pointer relative ${
                    isLinkActive(link)
                      ? 'text-gold border-b-2 border-gold'
                      : 'text-muted hover:text-light hover:scale-105'
                  }`}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.id}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 lg:px-4 py-2 text-sm lg:text-base font-body transition-all duration-300 cursor-pointer relative ${
                    isLinkActive(link)
                      ? 'text-gold border-b-2 border-gold'
                      : 'text-muted hover:text-light hover:scale-105'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-light focus:outline-none focus:ring-2 focus:ring-gold rounded p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
              <span className={`block h-0.5 w-6 bg-light transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 w-6 bg-light transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-light transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-96 opacity-100 bg-black/98 -mx-4 px-4 mt-2 rounded-b-lg' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-2">
            {navLinks.map((link) =>
              useHashBehavior(link) ? (
                <a
                  key={link.id}
                  href={getLinkPath(link)}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block px-4 py-3 text-base font-body transition-colors duration-300 rounded cursor-pointer ${
                    isLinkActive(link) ? 'text-gold bg-darker' : 'text-muted hover:text-light hover:bg-darker'
                  }`}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.id}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 text-base font-body transition-colors duration-300 rounded cursor-pointer ${
                    isLinkActive(link) ? 'text-gold bg-darker' : 'text-muted hover:text-light hover:bg-darker'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
