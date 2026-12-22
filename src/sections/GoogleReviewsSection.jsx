import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import siteConfig from '../config/siteConfig'
import reviewsData from '../config/reviews.json'

const GoogleReviewsSection = () => {
  const { maps } = siteConfig
  const reviews = reviewsData.reviews

  return (
    <ScrollSection id="reviews" className="py-section px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Google Reviews"
          />
        </AnimatedElement>

        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <div className="text-center mb-8">
            <p className="text-muted font-body text-base mb-4">
              Check out our reviews on Google Maps
            </p>
            <a
              href={maps.directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-body font-medium rounded-button hover:bg-light transition-all duration-300 hover:scale-105"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              View All Reviews on Google
            </a>
          </div>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <AnimatedElement
              key={review.id}
              animation="scaleIn"
              delay={0.3 + (index * 0.1)}
              className="hover-lift"
            >
              <div className="bg-dark h-full rounded-card p-6 border-2 border-white/20 shadow-xl shadow-black/80 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-primary flex items-center justify-center text-black font-heading font-bold text-sm flex-shrink-0">
                    {review.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-light font-heading font-semibold text-base mb-1">
                      {review.name}
                    </h4>
                    <div className="flex gap-0.5 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < review.rating ? 'text-gold' : 'text-darker'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-muted text-xs">{review.date}</p>
                  </div>
                </div>
                <p className="text-muted font-body text-sm leading-relaxed">
                  &quot;{review.comment}&quot;
                </p>
              </div>
            </AnimatedElement>
          ))}
        </div>

        <AnimatedElement animation="fadeInUp" delay={0.3}>
          <div className="mt-8 text-center">
            <p className="text-muted font-body text-sm max-w-2xl mx-auto">
              These are real reviews from our satisfied clients.
              Click &quot;View All Reviews on Google&quot; above to see more reviews and photos on our Google Business page.
            </p>
          </div>
        </AnimatedElement>
      </div>
    </ScrollSection>
  )
}

export default GoogleReviewsSection
