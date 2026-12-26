import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import ServiceCard from '../components/cards/ServiceCard'
import use3DSupport from '../hooks/use3DSupport'
import useInView from '../hooks/useInView'
import useStageRoom from '../hooks/useStageRoom'
import loadScrollTrigger from '../utils/loadScrollTrigger'
import { services } from '../config/services'

const ServicesScene = lazy(() => import('../three/ServicesScene'))

const COUNT = services.length
const pad = (n) => String(n).padStart(2, '0')
const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Plain version: reduced motion, low-power devices, no WebGL, or a screen too short for the pinned stage */
const StaticServices = () => (
  <ScrollSection id="services" className="py-section px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <AnimatedElement animation="fadeInUp" delay={0.1}>
        <SectionHeader title="Our Services" subtitle="What We Offer" />
      </AnimatedElement>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {services.map((service, index) => (
          <AnimatedElement key={service.id} animation="scaleIn" delay={0.1 + index * 0.05} className="h-full">
            <ServiceCard {...service} number={pad(index + 1)} />
          </AnimatedElement>
        ))}
      </div>
    </div>
  </ScrollSection>
)

/** Shown in place of the 3D stage while its code is downloading */
const StageLoading = () => (
  <div className="flex h-full items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-gold" role="status" aria-label="Loading" />
  </div>
)

/**
 * Pinned version: the section stays on screen while scrolling steps through the
 * services one at a time. Each step turns the 3D photo wheel to the next service
 * and reveals the next name in the list.
 */
const PinnedServices = () => {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const cursor = useRef(-0.9) // scroll position as a service index, read by the 3D scene
  const [active, setActive] = useState(0)
  const near = useInView(sectionRef, { rootMargin: '500px' })

  useEffect(() => {
    let ctx
    let cancelled = false
    const root = document.documentElement
    // CSS smooth scrolling fights GSAP's snapping, so it is switched off while a snap runs
    const snapStart = () => {
      root.style.scrollBehavior = 'auto'
    }
    const snapEnd = () => {
      root.style.scrollBehavior = ''
    }

    loadScrollTrigger().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !sectionRef.current) return
      let enter = 0
      let pinned = 0
      const update = () => {
        const x = pinned * (COUNT - 1)
        const i = Math.min(COUNT - 2, Math.floor(x))
        // hold on each service, then move quickly to the next one
        const stepped = i + smoothstep(0.12, 0.88, x - i)
        cursor.current = stepped - (1 - enter) * 0.9
        const index = Math.round(x)
        setActive((prev) => (prev === index ? prev : index))
      }

      ctx = gsap.context(() => {
        // the first card rolls in while the section scrolls into view
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'top top',
          refreshPriority: 2,
          onUpdate: (self) => {
            enter = self.progress
            update()
          },
        })
        triggerRef.current = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 0.8 * (COUNT - 1))}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          snap: {
            snapTo: 1 / (COUNT - 1),
            duration: { min: 0.2, max: 0.6 },
            delay: 0.12,
            ease: 'power2.inOut',
            onStart: snapStart,
            onComplete: snapEnd,
            onInterrupt: snapEnd,
          },
          onUpdate: (self) => {
            pinned = self.progress
            update()
          },
        })
      }, sectionRef)
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      snapEnd()
      ctx?.revert()
      triggerRef.current = null
    }
  }, [])

  const goTo = (index) => {
    const st = triggerRef.current
    if (!st) return
    window.scrollTo({ top: st.start + (index / (COUNT - 1)) * (st.end - st.start), behavior: 'smooth' })
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[520px] overflow-hidden bg-black md:min-h-[560px]"
      style={{ scrollMarginTop: 0 }}
    >
      {/* 3D stage: right side on desktop, middle band on mobile */}
      <div className="stage-fade absolute inset-x-0 top-[7.5rem] bottom-[12.5rem] md:inset-y-0 md:left-[30%]">
        {near && (
          <Suspense fallback={<StageLoading />}>
            <ServicesScene cursor={cursor} active={near} />
          </Suspense>
        )}
      </div>

      {/* Desktop: heading and the list of services, revealed one by one */}
      {/* on a short window (a small laptop inside its browser bars) the list tightens up so all of it still fits */}
      <div className="relative z-10 hidden h-full items-center px-6 pt-20 md:flex lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-sm lg:max-w-md">
            <p className="font-body text-xs uppercase tracking-[0.35em] text-gold">What We Offer</p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-light lg:text-5xl [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-4xl">
              Our Services
            </h2>

            <ol className="mt-8 [@media(max-height:700px)]:mt-5">
              {services.map((service, index) => {
                const isActive = index === active
                const revealed = index <= active
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-current={isActive ? 'true' : undefined}
                      className="group flex w-full items-baseline gap-4 rounded-card py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold [@media(max-height:700px)]:py-1.5"
                    >
                      <span
                        className={`w-7 shrink-0 font-heading text-sm font-bold tabular-nums transition-colors duration-500 ${
                          isActive ? 'text-gold' : revealed ? 'text-light/40 group-hover:text-light/70' : 'text-light/15 group-hover:text-light/40'
                        }`}
                      >
                        {pad(index + 1)}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block origin-left font-heading font-semibold transition-all duration-700 ease-out ${
                            isActive
                              ? 'text-2xl text-light lg:text-3xl [@media(max-height:700px)]:text-2xl'
                              : 'text-lg text-light/40 group-hover:text-light/70 [@media(max-height:700px)]:text-base'
                          } ${revealed ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-3 opacity-0 blur-sm'}`}
                        >
                          {service.title}
                        </span>
                        <span
                          className={`grid transition-all duration-700 ease-out ${
                            isActive ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <span className="overflow-hidden font-body text-sm leading-relaxed text-muted lg:text-base">
                            {service.description}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <div className="mt-8 flex items-center gap-4 [@media(max-height:700px)]:mt-5">
              <span className="font-heading text-sm tabular-nums text-light/60">
                <span className="text-gold">{pad(active + 1)}</span> / {pad(COUNT)}
              </span>
              <span className="h-px w-40 bg-white/10">
                <span
                  className="block h-px bg-gold transition-all duration-700 ease-out"
                  style={{ width: `${((active + 1) / COUNT) * 100}%` }}
                />
              </span>
              <span className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-light/40">Scroll</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: heading on top, the current service below the stage */}
      <div className="pointer-events-none absolute inset-x-0 top-20 z-10 px-5 text-center md:hidden">
        <p className="font-body text-[0.7rem] uppercase tracking-[0.35em] text-gold">What We Offer</p>
        <h2 className="mt-1 font-heading text-2xl font-bold text-light">Our Services</h2>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10 h-[12.5rem] px-5 md:hidden">
        <div className="relative h-[8.5rem]">
          {services.map((service, index) => (
            <div
              key={service.id}
              aria-hidden={index !== active}
              className={`absolute inset-0 text-center transition-all duration-500 ease-out ${
                index === active ? 'translate-y-0 opacity-100' : index < active ? '-translate-y-4 opacity-0' : 'translate-y-4 opacity-0'
              }`}
            >
              <span className="font-heading text-xs font-bold tabular-nums text-gold">
                {pad(index + 1)} <span className="text-light/40">/ {pad(COUNT)}</span>
              </span>
              <h3 className="mt-1 font-heading text-2xl font-semibold text-light">{service.title}</h3>
              <p className="mx-auto mt-2 max-w-xs font-body text-sm leading-relaxed text-muted">{service.description}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={service.title}
              aria-current={index === active ? 'true' : undefined}
              className="flex h-11 items-center px-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span className={`block h-0.5 rounded-full transition-all duration-500 ${index === active ? 'w-8 bg-gold' : index < active ? 'w-4 bg-gold/50' : 'w-4 bg-white/20'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

const ServicesSection = () => {
  const { enabled, ready } = use3DSupport()
  const room = useStageRoom()
  if (!ready || !enabled || !room) return <StaticServices />
  return <PinnedServices />
}

export default ServicesSection
