import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import ReviewDeck from '../components/ui/ReviewDeck'
import StarRating from '../components/ui/StarRating'
import siteConfig from '../config/siteConfig'
import reviewsData from '../config/reviews.json'

/** What clients say: a deck of review cards, with the way to all the reviews on Google beside it */
const GoogleReviewsSection = () => {
  const { maps } = siteConfig
  const reviews = reviewsData.reviews

  return (
    <ScrollSection id="reviews" className="relative overflow-x-clip px-4 py-section sm:px-6 lg:px-8">
      {/* a faint warm glow behind the deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[1100px] max-w-none -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(closest-side, rgba(212,175,55,0.08), transparent)' }}
      />

      <div className="relative mx-auto max-w-7xl">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader title="What Our Clients Say" subtitle="Google Reviews" />
        </AnimatedElement>

        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <div className="grid items-center gap-y-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-12">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <StarRating decorative size="h-7 w-7" className="gap-1.5" />
              <h3 className="mt-4 font-heading text-2xl font-semibold leading-snug text-light md:text-3xl">
                Loved by the people who wear our work
              </h3>
              <p className="mx-auto mt-3 max-w-md font-body text-base leading-relaxed text-muted lg:mx-0">
                Real reviews from our clients. See them all, with photos, on our Google page.
              </p>
              <a
                href={maps.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[48px] items-center gap-2.5 rounded-button border border-gold px-4 py-3 font-body text-sm font-medium text-gold min-[360px]:px-6 min-[360px]:text-base transition-all duration-300 hover:bg-gold hover:text-black hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                View All Reviews on Google
              </a>
            </div>

            {/* the padding leaves room for the cards fanned out behind the front one */}
            <ReviewDeck reviews={reviews} className="order-1 mx-auto w-full max-w-[680px] pr-8 pt-8 sm:pr-28 sm:pt-12 lg:order-2" />
          </div>
        </AnimatedElement>
      </div>
    </ScrollSection>
  )
}

export default GoogleReviewsSection
