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
