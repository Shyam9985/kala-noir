import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'

const NotFoundPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <main className="flex-grow pt-20 md:pt-24">
        <ScrollSection className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <SectionHeader 
                title="404" 
                subtitle="Page Not Found"
              />
            </AnimatedElement>
            
            <AnimatedElement animation="fadeInUp" delay={0.2}>
              <div className="space-y-6 mb-12">
                <p className="text-6xl md:text-8xl font-heading font-bold text-gold mb-4">
                  404
                </p>
                <h2 className="text-2xl md:text-3xl font-heading font-semibold text-light mb-4">
                  Oops! Page Not Found
                </h2>
                <p className="text-muted font-body text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                  The page you're looking for doesn't exist or has been moved. 
                  Let's get you back to exploring our amazing tattoo artistry.
                </p>
              </div>
            </AnimatedElement>

            <AnimatedElement animation="fadeInUp" delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/">
                  <Button variant="primary">
                    Back to Home
                  </Button>
                </Link>
                <Link to="/tattoo-works">
                  <Button variant="secondary">
                    View Tattoo Works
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

export default NotFoundPage
