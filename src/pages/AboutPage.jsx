import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import Button from '../components/ui/Button'
import NameReveal from '../components/ui/NameReveal'
import use3DSupport from '../hooks/use3DSupport'

/** Centred title of a block, with a small gold diamond on a hairline beneath it */
const BlockTitle = ({ children }) => (
  <div className="mb-10 text-center md:mb-12">
    <h2 className="font-heading text-2xl font-semibold text-light md:text-3xl">{children}</h2>
    <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  </div>
)

const FOIL = {
  backgroundImage: 'linear-gradient(100deg, #b8962e, #f3e3a1 45%, #d4af37 60%, #a68426)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
}

/**
 * A figure such as "500+" or "100%" that counts up from zero the first time it is seen.
 * Anything that is not a plain count ("24/7") is shown as written, and so is everything
 * when the visitor prefers reduced motion. Screen readers always get the real figure.
 */
const StatNumber = ({ value }) => {
  const { reducedMotion } = use3DSupport()
  const figure = useRef(null)
  const match = /^(\d+)([+%])$/.exec(value)
  const target = match ? Number(match[1]) : null
  const [count, setCount] = useState(null) // null: show the figure as written

  useEffect(() => {
    if (target === null || reducedMotion || typeof IntersectionObserver === 'undefined') {
      setCount(null)
      return undefined
    }
    let frame = 0
    setCount(0)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const done = Math.min(1, (now - start) / 1400)
          setCount(done === 1 ? null : Math.round(target * (1 - Math.pow(1 - done, 3))))
          if (done < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )
    observer.observe(figure.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target, reducedMotion])

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={figure} aria-hidden="true" style={FOIL}>
        {count === null ? value : `${count}${match[2]}`}
      </span>
    </>
  )
}

const AboutPage = () => {
  const philosophy = [
    {
      title: 'Original Designs Only',
      desc: 'We create custom designs tailored to your vision. No templates, no copying—just original art that tells your story.',
    },
    {
      title: 'Hygiene & Safety',
      desc: 'Sterile equipment, single-use needles, and strict hygiene protocols ensure your safety is never compromised.',
    },
    {
      title: 'Consultation-First',
      desc: 'Every project begins with a detailed consultation to understand your vision, placement, and expectations before we create.',
    },
  ]

  const stats = [
    { number: '500+', label: 'Tattoos Created' },
    { number: '5+', label: 'Years Experience' },
    { number: '100%', label: 'Original Designs' },
    { number: '24/7', label: 'Aftercare Support' },
  ]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip max-w-full">
      <main className="flex-grow pt-20 md:pt-24">
        {/* Hero: the logo, the page title, and the name shown as the two words it is made of */}
        <ScrollSection className="relative overflow-hidden bg-darker px-4 pb-section pt-10 sm:px-6 md:py-section lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[58%] h-[420px] w-[1000px] max-w-none -translate-x-1/2 -translate-y-1/2"
            style={{ background: 'radial-gradient(closest-side, rgba(212,175,55,0.12), transparent)' }}
          />
          <div className="relative mx-auto max-w-7xl">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <div className="text-center">
                <div className="mx-auto mb-6 h-20 w-20 overflow-hidden rounded-full border-2 border-gold bg-white shadow-[0_0_34px_rgba(212,175,55,0.25)] md:h-24 md:w-24">
                  <img src="/assets/logo.png" alt="" className="h-full w-full object-cover" />
                </div>
                <p className="mb-3 font-body text-sm uppercase tracking-wider text-gold md:text-base">Our Story</p>
                <h1 className="font-heading text-4xl font-semibold text-light md:text-5xl lg:text-6xl">About Kalanoir</h1>
                <span className="mx-auto mt-6 block h-px w-24 bg-gradient-to-r from-transparent via-gold/70 to-transparent" aria-hidden="true" />
              </div>
            </AnimatedElement>

            <NameReveal
              className="mt-10 md:mt-14"
              first={{ word: 'KALA', meaning: 'Art, in Sanskrit' }}
              second={{ word: 'NOIR', meaning: 'Depth, mystery, sophistication' }}
            />
          </div>
        </ScrollSection>

        {/* The story: the opening paragraph leads, with a gold initial */}
        <ScrollSection className="bg-black px-4 py-section sm:px-6 lg:px-8">
          <AnimatedElement animation="fadeInUp" delay={0.1}>
            <div className="mx-auto max-w-3xl space-y-6 font-body text-base leading-relaxed text-muted md:text-lg">
              <p className="text-lg text-light/90 first-letter:float-left first-letter:mr-3 first-letter:font-heading first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-gold md:text-xl md:first-letter:text-7xl">
                Kalanoir was born from a vision to create a space where tattoo artistry meets intentional design.
                The name "Kalanoir" reflects our philosophy—"Kala," meaning art in Sanskrit, and "Noir," representing the depth, mystery, and sophistication of our work.
              </p>
              <p>
                We believe every tattoo should be a meaningful expression of the individual, not just a decoration. At Kalanoir,
                each piece is thoughtfully designed to tell a story, crafted with precision and purpose.
              </p>
              <p>
                Our studio is built on the core principles of originality, uncompromising hygiene, and artistic excellence.
                We follow the highest safety and sterilization standards, ensuring a clean, professional, and comfortable environment where creativity
                and care go hand in hand.
              </p>
            </div>
          </AnimatedElement>
        </ScrollSection>

        {/* Our Philosophy: three numbered glass cards */}
        <ScrollSection className="bg-darker px-4 py-section sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <BlockTitle>Our Philosophy</BlockTitle>
            </AnimatedElement>

            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
              {philosophy.map((item, index) => (
                <AnimatedElement key={item.title} animation="fadeInUp" delay={0.1 + index * 0.05} className="h-full">
                  <div className="glass h-full rounded-card border border-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 motion-reduce:transition-none md:p-7">
                    <span className="font-heading text-3xl font-bold text-gold" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-semibold text-light">{item.title}</h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-muted md:text-base">{item.desc}</p>
                  </div>
                </AnimatedElement>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* The studio in numbers, then the way back */}
        <ScrollSection className="bg-black px-4 py-section sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <AnimatedElement animation="fadeInUp" delay={0.1}>
              <dl className="grid grid-cols-2 gap-y-10 rounded-card border border-gold/30 bg-gold/[0.06] px-4 py-10 md:grid-cols-4 md:gap-y-0 md:py-12">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col-reverse px-2 text-center ${index % 2 ? 'border-l border-white/10' : ''} ${index === 2 ? 'md:border-l md:border-white/10' : ''}`}
                  >
                    <dt className="mt-2 font-body text-sm text-muted md:text-base">{stat.label}</dt>
                    <dd className="font-heading text-4xl font-bold md:text-5xl">
                      <StatNumber value={stat.number} />
                    </dd>
                  </div>
                ))}
              </dl>
            </AnimatedElement>

            <AnimatedElement animation="fadeInUp" delay={0.1} className="mt-12">
              <div className="text-center">
                <Link to="/">
                  <Button variant="secondary">Back to Home</Button>
                </Link>
              </div>
            </AnimatedElement>
          </div>
        </ScrollSection>
      </main>
    </div>
  )
}

export default AboutPage
