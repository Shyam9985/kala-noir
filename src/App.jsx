import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import TattooWorksPage from './pages/TattooWorksPage'
import BookAppointmentPage from './pages/BookAppointmentPage'
import HygienePage from './pages/HygienePage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsOfServicePage from './pages/TermsOfServicePage'
import NotFoundPage from './pages/NotFoundPage'
import { colors } from './config/themes'

// Browser tab title for each page (the default title is in index.html)
const PAGE_TITLES = {
  '/about': 'About Us',
  '/tattoo-works': 'Tattoo Works',
  '/book-appointment': 'Book an Appointment',
  '/hygiene': 'Hygiene & Safety',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms of Service',
}
const DEFAULT_TITLE = 'Kalanoir Tattoo Studio | Custom Tattoos in Rajamahendravaram'

const PageTitle = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = PAGE_TITLES[pathname]
    document.title = page ? `${page} | Kalanoir Tattoo Studio` : DEFAULT_TITLE
  }, [pathname])

  return null
}

const ScrollToHash = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (pathname !== '/' || !hash) return

    const sectionId = hash.slice(1)
    const scrollToSection = () => {
      try {
        const section = document.getElementById(sectionId)
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } catch {
        // Ignore if section not found
      }
    }

    const timer = setTimeout(scrollToSection, 150)
    return () => clearTimeout(timer)
  }, [pathname, hash])

  return null
}

function App() {
  useEffect(() => {
    const root = document.documentElement
    if (root && typeof root.style?.setProperty === 'function') {
      root.style.setProperty('--theme-primary', colors.primary)
      root.style.setProperty('--theme-shadow', colors.shadowPrimary)
      root.style.setProperty('--theme-shadow-hover', colors.shadowHover)
      root.style.setProperty('--theme-glow', colors.glowPrimary)
    }
  }, [])

  return (
    <Router>
      <PageTitle />
      <ScrollToHash />
      <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
        <Navbar />
        <main className="flex-grow overflow-x-clip max-w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/tattoo-works" element={<TattooWorksPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/hygiene" element={<HygienePage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsOfServicePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
