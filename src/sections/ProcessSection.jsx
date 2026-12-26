import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import SectionHeader from '../components/ui/SectionHeader'
import AnimatedElement from '../components/ui/AnimatedElement'
import use3DSupport from '../hooks/use3DSupport'
import useInView from '../hooks/useInView'
import useStageRoom from '../hooks/useStageRoom'
import loadScrollTrigger from '../utils/loadScrollTrigger'

const ProcessScene = lazy(() => import('../three/ProcessScene'))

export const processSteps = [
  {
    step: '01',
    title: 'Consultation',
    description: 'We discuss your vision, placement, size, and design ideas. This is where we understand what you want to create.',
  },
  {
    step: '02',
    title: 'Design Approval',
    description: 'Our artists create a custom design based on your consultation. You review and approve before we proceed.',
  },
  {
    step: '03',
    title: 'Tattoo Session',
    description: "On the day of your appointment, we ensure you're comfortable and create your tattoo with precision and care.",
  },
  {
    step: '04',
    title: 'Aftercare Support',
    description: 'We provide detailed aftercare instructions and are available 24/7 for any questions during healing.',
  },
]

// How the story follows the scroll: it glides towards the scroll position instead of
// jumping with every wheel tick. GLIDE is roughly how long it takes to catch up (seconds),
// TOP_SPEED caps how fast the story may play (1 = the whole story per second).
const GLIDE = 0.38
const TOP_SPEED = 0.3

/** Moves `state.value` towards `target` with a soft start and a soft landing */
function glide(state, target, dt) {
  const omega = 2 / GLIDE
  const x = omega * dt
  const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x)
  const reach = TOP_SPEED * GLIDE
  const change = Math.min(reach, Math.max(-reach, state.value - target))
  const aim = state.value - change
  const temp = (state.velocity + omega * change) * dt
  state.velocity = (state.velocity - omega * temp) * decay
  let next = aim + (change + temp) * decay
  // never run past the scroll position
  if (target - state.value > 0 === next > target) {
    next = target
    state.velocity = 0
  }
  state.value = next
}

/** Plain version: reduced motion, low-power devices, no WebGL, or a screen too short for the pinned stage */
const StaticProcess = () => (
  <section id="process" className="py-section px-4 sm:px-6 lg:px-8">
    <div className="max-w-6xl mx-auto">
      <SectionHeader title="Our Process" subtitle="How It Works" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {processSteps.map((item, index) => (
          <AnimatedElement key={item.step} animation="fadeInUp" delay={0.1 + index * 0.05} className="h-full">
            <div className="glass h-full rounded-card border border-white/5 p-6">
              <span className="font-heading text-3xl font-bold text-gold">{item.step}</span>
              <h3 className="mt-3 font-heading text-xl font-semibold text-light">{item.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          </AnimatedElement>
        ))}
      </div>
    </div>
  </section>
)

/**
 * Pinned version: the section stays on screen while the scroll plays the story of one
 * tattoo, from the first sketch to healed skin (see src/three/ProcessScene.jsx).
 * Layout: 3D stage in the centre, step number on the left, step text on the right
 * (below the stage on smaller screens) and a timeline along the bottom.
 */
const PinnedProcess = () => {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const fillRef = useRef(null)
  const progress = useRef(0) // where the story is (follows the scroll smoothly), read by the 3D scene
  const [active, setActive] = useState(0)
  const near = useInView(sectionRef, { rootMargin: '800px' })
  const nearRef = useRef(false)
  nearRef.current = near
  const count = processSteps.length

  useEffect(() => {
    // GSAP is loaded on demand so it isn't part of the main bundle
    let ctx
    let cancelled = false
    let stop = () => {}
    loadScrollTrigger().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !sectionRef.current) return
      const story = { value: 0, velocity: 0 }
      let scrolled = 0 // where the scroll position says the story should be
      let primed = false
      let shown = -1

      const show = () => {
        if (story.value === shown) return
        shown = story.value
        progress.current = story.value
        // the timeline fills up to each dot as its step reaches the halfway point
        if (fillRef.current) {
          const fill = Math.min(1, Math.max(0, (story.value * count - 0.5) / (count - 1)))
          fillRef.current.style.transform = `scaleX(${fill})`
        }
        const step = Math.min(count - 1, Math.floor(story.value * count))
        setActive((prev) => (prev === step ? prev : step))
      }

      const tick = (time, deltaTime) => {
        if (!nearRef.current) {
          // out of sight: no need to play the story, just be in the right place
          story.value = scrolled
          story.velocity = 0
        } else if (story.value !== scrolled) {
          glide(story, scrolled, Math.min(deltaTime / 1000, 0.1))
          if (Math.abs(story.value - scrolled) < 1e-5) {
            story.value = scrolled
            story.velocity = 0
          }
        }
        show()
      }

      ctx = gsap.context(() => {
        triggerRef.current = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 4)}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1, // measured after the pinned Services section above it
          onUpdate: (self) => {
            scrolled = self.progress
          },
          onRefresh: (self) => {
            scrolled = self.progress
            if (!primed) {
              // first measurement (page load): start where the page already is
              primed = true
              story.value = scrolled
            }
          },
        })
      }, sectionRef)
      gsap.ticker.add(tick)
      stop = () => gsap.ticker.remove(tick)
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
      stop()
      ctx?.revert()
      triggerRef.current = null
    }
  }, [count])

  const goToStep = (index) => {
    const st = triggerRef.current
    if (!st) return
    const target = st.start + ((index + 0.5) / count) * (st.end - st.start)
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const layer = (index) =>
    index === active ? 'translate-y-0 opacity-100' : index < active ? '-translate-y-4 opacity-0' : 'translate-y-4 opacity-0'

  return (
    <section id="process" ref={sectionRef} className="relative h-[100svh] min-h-[520px] overflow-hidden bg-black md:min-h-[560px]">
      {/* 3D stage, full width, faded out towards the top and bottom */}
      <div className="process-fade absolute inset-0">
        {near && (
          <Suspense fallback={null}>
            <ProcessScene progress={progress} active={near} />
          </Suspense>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-20 z-10 px-5 text-center md:top-24">
        <p className="font-body text-[0.7rem] uppercase tracking-[0.35em] text-gold md:text-xs">How It Works</p>
        <h2 className="mt-1 font-heading text-2xl font-bold text-light md:mt-2 md:text-4xl lg:text-5xl">Our Process</h2>
      </div>

      {/* large outlined step number, desktop only */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[7%] top-1/2 hidden h-48 w-64 -translate-y-1/2 lg:block xl:left-[10%]">
        {processSteps.map((item, index) => (
          <span
            key={item.step}
            className={`absolute inset-0 font-heading text-[11rem] font-bold leading-none text-transparent transition-all duration-700 ease-out ${layer(index)}`}
            style={{ WebkitTextStroke: '1px rgba(212, 175, 55, 0.5)' }}
          >
            {item.step}
          </span>
        ))}
      </div>

      {/* text for the current step: right of the stage on desktop, under it otherwise */}
      <div className="absolute inset-x-0 bottom-[6.75rem] z-10 px-5 text-center lg:inset-x-auto lg:bottom-auto lg:right-[5%] lg:top-1/2 lg:w-[21rem] lg:-translate-y-1/2 lg:text-left xl:right-[8%]">
        <div className="relative mx-auto h-[7.5rem] max-w-sm lg:h-48 lg:max-w-none">
          {processSteps.map((item, index) => (
            <div
              key={item.step}
              aria-hidden={index !== active}
              className={`absolute inset-0 transition-all duration-500 ease-out ${layer(index)}`}
            >
              <p className="font-heading text-xs font-bold tracking-[0.3em] text-gold lg:text-sm">STEP {item.step}</p>
              <h3 className="mt-1 font-heading text-2xl font-semibold text-light lg:mt-2 lg:text-3xl">{item.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted lg:mt-3 lg:text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* timeline */}
      <div className="absolute inset-x-0 bottom-5 z-10 px-2 sm:px-6">
        <ol className="relative mx-auto flex max-w-3xl justify-between">
          <span className="absolute left-10 right-10 top-[0.6rem] h-px bg-white/15 sm:left-16 sm:right-16" aria-hidden="true">
            <span ref={fillRef} className="block h-px origin-left bg-gold" style={{ transform: 'scaleX(0)' }} />
          </span>
          {processSteps.map((item, index) => {
            const reached = index <= active
            return (
              <li key={item.step} className="w-20 sm:w-32">
                <button
                  type="button"
                  onClick={() => goToStep(index)}
                  aria-current={index === active ? 'step' : undefined}
                  aria-label={`Step ${item.step}: ${item.title}`}
                  className="group relative flex w-full flex-col items-center rounded-card pb-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span
                    className={`h-5 w-5 rounded-full border transition-all duration-500 ${
                      index === active
                        ? 'scale-110 border-gold bg-gold shadow-glow'
                        : reached
                          ? 'border-gold bg-black'
                          : 'border-white/25 bg-black group-hover:border-white/60'
                    }`}
                  />
                  <span
                    className={`mt-2 font-heading text-xs font-bold tabular-nums transition-colors duration-500 ${
                      reached ? 'text-gold' : 'text-light/35 group-hover:text-light/70'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`mt-0.5 hidden font-body text-xs transition-colors duration-500 sm:block ${
                      index === active ? 'text-light' : 'text-light/40 group-hover:text-light/70'
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const ProcessSection = () => {
  const { enabled, ready } = use3DSupport()
  const room = useStageRoom()
  if (!ready || !enabled || !room) return <StaticProcess />
  return <PinnedProcess />
}

export default ProcessSection
