import React, { useMemo, useRef, useState } from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import ArtistPortrait from '../components/cards/ArtistPortrait'
import use3DSupport from '../hooks/use3DSupport'
import tattoosData from '../config/tattoos.json'

// `credit` is the name this artist's tattoos carry in config/tattoos.json
// `focus` is where the face is in the photo, so the frame never crops it out
const ARTISTS = [
  {
    id: 1,
    name: 'Abhiram',
    credit: 'Abhi',
    specialization: 'Fineline, Geometric, Black & Grey',
    philosophy: 'Every line tells a story. I believe in creating tattoos that are not just art, but meaningful expressions of identity.',
    image: '/assets/images/artists/abhi.jpeg',
    focus: '62% 60%',
    instagram: 'https://instagram.com/abhiram__099',
  },
  {
    id: 2,
    name: 'Abhilash',
    credit: 'Abhilash',
    specialization: 'Color, Portrait, Realism, Dot work',
    philosophy: 'Precision meets artistry. My work focuses on delicate details and vibrant colors that stand the test of time.',
    image: '/assets/images/artists/abhilash.jpeg',
    focus: '50% 20%',
    instagram: 'https://instagram.com/abhi.ink.tattoos',
  },
  {
    id: 3,
    name: 'Naveen Kumar',
    credit: 'Naveen',
    specialization: 'Minimalistic, Realism, Portrait, Watercolor',
    philosophy: 'My work is a reflection of my journey, a story of growth and transformation.',
    image: '/assets/images/artists/naveen.jpeg',
    focus: '45% 40%',
    instagram: 'https://instagram.com/naviii_08_',
  },
]

const STRIP = 4 // tattoos shown under each artist

/** An artist's tattoos, taking one style at a time so the first few show their range */
const worksBy = (credit) => {
  const byStyle = tattoosData.categories
    .map((category) => (category.tattoos || []).filter((tattoo) => tattoo.artist === credit))
    .filter((list) => list.length)
  const works = []
  for (let round = 0; byStyle.some((list) => list[round]); round++) {
    byStyle.forEach((list) => list[round] && works.push(list[round]))
  }
  return works
}

const pad = (n) => String(n).padStart(2, '0')

const Arrow = ({ flip = false }) => (
  <svg viewBox="0 0 24 24" className={`h-4 w-4 ${flip ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const stepButton =
  'glass flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-light transition-colors duration-300 hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold'

const MOVE = 'duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'

/**
 * Meet the Team as a small stage: the chosen artist stands in front under a gold light,
 * the others wait dimmed behind. Beside the stage are that artist's specialities, words
 * and Instagram, and a strip of their own tattoos that opens in the photo viewer.
 */
const ArtistsSection = ({ onImageClick }) => {
  const { reducedMotion } = use3DSupport()
  const [active, setActive] = useState(0)
  const swipe = useRef(null)
  const count = ARTISTS.length

  const works = useMemo(() => ARTISTS.map((artist) => worksBy(artist.credit)), [])
  const step = (by) => setActive((now) => (now + by + count) % count)

  // where each artist stands: 0 in front, 1 behind on the right, -1 behind on the left
  const placeOf = (index) => {
    const ahead = (index - active + count) % count
    if (ahead === 0) return 0
    if (ahead === 1) return 1
    if (ahead === count - 1) return -1
    return null // more than three artists: the rest wait out of sight
  }

  const standeeStyle = (place) => {
    if (place === 0) return { transform: 'translateX(-50%)', zIndex: 30, opacity: 1 }
    if (place === null) return { transform: 'translateX(-50%) translateY(3%) scale(0.5)', zIndex: 0, opacity: 0, pointerEvents: 'none' }
    return {
      transform: `translateX(-50%) translateX(calc(var(--off) * ${place}%)) translateY(3%) rotateY(${-26 * place}deg) scale(var(--sc))`,
      zIndex: 10,
      opacity: 1,
    }
  }

  const labelStyle = (place) => {
    if (place === 0) return { opacity: 1 }
    if (place === null) return { opacity: 0 }
    return { transform: `translate(calc(var(--lx) * ${place}%), calc(var(--ly) * -1%))`, opacity: 1 }
  }

  return (
    <ScrollSection id="artists" className="overflow-x-clip bg-darker px-4 py-section sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader title="Our Artists" subtitle="Meet the Team" />
        </AnimatedElement>

        <AnimatedElement animation="fadeInUp" delay={0.2}>
          <div className="grid items-center gap-y-12 sm:gap-y-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-x-12">
            {/* the stage. --off / --sc place and size the two artists at the back,
                --lx / --ly put their names under them */}
            <div
              className="relative mx-auto w-full max-w-[700px] [--lx:36] [--ly:12.5] [--off:60] [--sc:0.62] [perspective:1500px] sm:[--off:74] sm:[--sc:0.69]"
              onTouchStart={(e) => {
                swipe.current = e.touches[0].clientX
              }}
              onTouchEnd={(e) => {
                if (swipe.current === null) return
                const moved = e.changedTouches[0].clientX - swipe.current
                swipe.current = null
                if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
              }}
            >
              {/* keeps the stage as tall as one portrait */}
              <div className="mx-auto aspect-[340/462] w-[54%] sm:w-[46%]" aria-hidden="true" />

              {/* the light: a soft cone from above and its pool on the floor */}
              <div
                key={`light-${active}`}
                aria-hidden="true"
                className="pointer-events-none absolute -top-[18%] left-1/2 h-[142%] w-[84%] -translate-x-1/2 blur-[22px]"
                style={{
                  background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.34) 16%, rgba(212,175,55,0.05) 80%, transparent)',
                  clipPath: 'polygon(44% 0, 56% 0, 92% 100%, 8% 100%)',
                  animation: reducedMotion ? 'none' : 'spotlightOn 1.1s ease-out both',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[103%] h-[15%] w-[68%] -translate-x-1/2 rounded-[50%] blur-md"
                style={{ background: 'radial-gradient(closest-side, rgba(212,175,55,0.42), transparent)' }}
              />

              {ARTISTS.map((artist, index) => {
                const place = placeOf(index)
                return (
                  <ArtistPortrait
                    key={artist.id}
                    artist={artist}
                    front={place === 0}
                    tilt={!reducedMotion}
                    onSelect={() => setActive(index)}
                    className={`absolute left-1/2 top-0 h-full w-[54%] transition-[transform,opacity] sm:w-[46%] ${MOVE}`}
                    style={standeeStyle(place)}
                  />
                )
              })}

              {/* names under the portraits (on phones the name right below the stage is enough).
                  They sit above the portraits so the front one's shadow does not dull them */}
              {ARTISTS.map((artist, index) => {
                const place = placeOf(index)
                return (
                  <div
                    key={artist.id}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-40 hidden transition-[transform,opacity] sm:block ${MOVE}`}
                    style={labelStyle(place)}
                  >
                    <span
                      className={`absolute inset-x-0 top-full block pt-4 text-center font-body uppercase tracking-[0.22em] transition-colors duration-700 ${
                        place === 0 ? 'pt-7 text-xs text-gold sm:text-sm' : 'text-[10px] text-light/45 xl:text-xs'
                      }`}
                    >
                      {artist.name}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* about the artist in the light. All of them share one grid cell so the
                block keeps the height of the longest one and nothing jumps on a change */}
            <div className="grid">
              {ARTISTS.map((artist, index) => {
                const shown = index === active
                const strip = works[index].slice(0, STRIP)
                return (
                  <div
                    key={artist.id}
                    aria-hidden={!shown}
                    className={`col-start-1 row-start-1 text-center transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none lg:text-left ${
                      shown ? 'visible translate-y-0 opacity-100 delay-150' : 'invisible translate-y-3 opacity-0'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-4 lg:justify-start">
                      <button type="button" onClick={() => step(-1)} className={stepButton} aria-label="Previous artist">
                        <Arrow flip />
                      </button>
                      <p className="font-body text-xs tracking-[0.3em] text-gold sm:text-sm">
                        {pad(index + 1)} / {pad(count)}
                      </p>
                      <button type="button" onClick={() => step(1)} className={stepButton} aria-label="Next artist">
                        <Arrow />
                      </button>
                    </div>

                    <h3 className="mt-4 font-heading text-4xl font-semibold text-light md:text-5xl">{artist.name}</h3>

                    <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                      {artist.specialization.split(',').map((skill) => (
                        <li key={skill} className="rounded-full border border-gold/50 bg-gold/5 px-3.5 py-1.5 font-body text-xs text-gold sm:text-sm">
                          {skill.trim()}
                        </li>
                      ))}
                    </ul>

                    <blockquote className="mx-auto mt-6 max-w-xl font-body text-base italic leading-relaxed text-light/75 lg:mx-0 lg:border-l-2 lg:border-gold lg:pl-5 lg:text-lg">
                      {artist.philosophy}
                    </blockquote>

                    {artist.instagram && (
                      <a
                        href={artist.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-body text-sm font-medium text-gold transition-colors duration-300 hover:text-light sm:text-base"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                          <circle cx="12" cy="12" r="3.8" />
                          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
                        </svg>
                        @{artist.instagram.split('/').pop()}
                      </a>
                    )}

                    {strip.length > 0 && (
                      <div className="mt-7">
                        <p className="mb-3 font-body text-xs uppercase tracking-[0.24em] text-light/45">Work by {artist.name}</p>
                        <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-3 lg:mx-0">
                          {strip.map((tattoo) => (
                            <button
                              key={tattoo.id}
                              type="button"
                              onClick={() => onImageClick?.(tattoo, { title: `Work by ${artist.name}`, tattoos: works[index] })}
                              aria-label={`View ${tattoo.name} by ${artist.name}`}
                              className="group aspect-[4/5] overflow-hidden rounded-card border border-gold/40 bg-dark shadow-[0_12px_24px_rgba(0,0,0,0.6)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none"
                            >
                              <img
                                src={tattoo.image}
                                alt={tattoo.name}
                                loading="lazy"
                                decoding="async"
                                draggable="false"
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </AnimatedElement>
      </div>
    </ScrollSection>
  )
}

export default ArtistsSection
