import React, { useEffect, useRef, useState } from 'react'
import siteConfig from '../../config/siteConfig'
import use3DSupport from '../../hooks/use3DSupport'

const REST = { x: 8, y: -14 } // degrees the card leans when nobody is touching it
const LEAN = 14 // most it leans towards the pointer

const FACE =
  'absolute inset-0 overflow-hidden rounded-[14px] border-[1.5px] border-gold [-webkit-backface-visibility:hidden] [backface-visibility:hidden] shadow-[0_50px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(212,175,55,0.16)]'

const FOIL = {
  backgroundImage: 'linear-gradient(100deg, #b8962e, #f3e3a1 45%, #d4af37 60%, #a68426)',
  backgroundSize: '200% 100%',
  backgroundPosition: 'var(--foil, 40%) 0',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
}

const Row = ({ path, children, className = 'flex' }) => (
  <span className={`${className} items-start gap-3`}>
    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-none text-gold sm:h-[18px] sm:w-[18px]" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
    <span>{children}</span>
  </span>
)

const PHONE =
  'M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02L6.6 10.8z'
const MAIL = 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm8 7.2L5.3 7H18.7L12 12.2zM5 8.6V17h14V8.6l-7 5.4-7-5.4z'
const CLOCK = 'M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm-1 2.5v5.1l4 2.4 1-1.7-3-1.8V7.5h-2z'
const PIN = 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'

/**
 * The studio's business card, floating in 3D: black with gold foil. It leans towards the
 * pointer and the foil catches the light; a click or tap turns it over to show the
 * contact details on the back.
 */
const StudioCard = ({ className = '' }) => {
  const { business, contact } = siteConfig
  const { reducedMotion } = use3DSupport()
  const stage = useRef(null)
  const card = useRef(null)
  const frame = useRef(0)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const pose = (x, y, light = 50) => {
    const css = card.current?.style
    if (!css) return
    css.setProperty('--rx', `${x.toFixed(2)}deg`)
    css.setProperty('--ry', `${y.toFixed(2)}deg`)
    css.setProperty('--light', `${light.toFixed(1)}%`)
    css.setProperty('--foil', `${(100 - light).toFixed(1)}%`)
  }

  const onMove = (e) => {
    if (reducedMotion || e.pointerType === 'touch' || !stage.current) return
    const box = stage.current.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => pose((0.5 - y) * 2 * LEAN, (x - 0.5) * 2 * LEAN, x * 100))
  }

  const onLeave = () => {
    cancelAnimationFrame(frame.current)
    if (!reducedMotion) pose(REST.x, REST.y)
  }

  const still = reducedMotion ? { '--rx': '0deg', '--ry': '0deg' } : { '--rx': `${REST.x}deg`, '--ry': `${REST.y}deg` }

  return (
    <div className={className}>
      {/* the pointer is followed over this whole area, so the card does not slip out from under it */}
      <div ref={stage} onPointerMove={onMove} onPointerLeave={onLeave} className="relative px-2 py-8 sm:px-8 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[90%] -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(closest-side, rgba(212,175,55,0.14), transparent)' }}
        />

        {/* gentle float, apart from the lean and the flip; the depth for both starts here */}
        <div className="relative mx-auto w-full max-w-[520px] [perspective:1400px] motion-safe:animate-[float_7s_ease-in-out_infinite]">
          <button
            ref={card}
            type="button"
            onClick={() => setFlipped((now) => !now)}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? `Studio card, back. Phone ${contact.phone.display}, email ${contact.email.display}, ${contact.address.full}. Press to turn it to the front.`
                : `${business.name} studio card. Press to turn it over for the contact details.`
            }
            className="relative block aspect-[520/300] w-full rounded-[14px] text-left transition-transform duration-[600ms] ease-out [transform-style:preserve-3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-darker motion-reduce:transition-none"
            style={{ ...still, transform: `rotateX(var(--rx)) rotateY(calc(var(--ry) + ${flipped ? 180 : 0}deg))` }}
          >
            {/* front: logo, name, tagline */}
            <span className={`${FACE} flex flex-col items-center justify-center text-center`} style={{ background: 'linear-gradient(135deg, #1c1c1c, #060606 60%, #141414)' }}>
              <span className="pointer-events-none absolute inset-2 rounded-[9px] border border-gold/30 sm:inset-2.5" />
              <span className="block h-[22%] aspect-square overflow-hidden rounded-full border-2 border-gold bg-white">
                <img src="/assets/logo.png" alt="" draggable="false" className="h-full w-full object-cover" />
              </span>
              <span className="mt-[4%] block font-heading text-[26px] font-bold tracking-[0.14em] sm:text-[38px]" style={FOIL}>
                {business.name}
              </span>
              <span className="mt-1 block px-4 font-body text-[9px] uppercase tracking-[0.2em] text-light/70 min-[360px]:text-[10px] min-[360px]:tracking-[0.16em] sm:mt-2 sm:text-[13px] sm:tracking-[0.2em]">{business.tagline}</span>
              <Sheen />
            </span>

            {/* back: how to reach the studio */}
            <span
              className={`${FACE} flex flex-col justify-center gap-2 px-6 font-body text-[11px] leading-snug text-light/85 [transform:rotateY(180deg)] sm:gap-2.5 sm:px-11 sm:text-sm`}
              style={{ background: 'linear-gradient(225deg, #1c1c1c, #060606 60%, #141414)' }}
            >
              <span className="pointer-events-none absolute inset-2 rounded-[9px] border border-gold/30 sm:inset-2.5" />
              <span className="font-heading text-sm font-bold tracking-[0.14em] sm:text-lg" style={FOIL}>
                {business.name}
              </span>
              <Row path={PHONE}>{contact.phone.display}</Row>
              <Row path={MAIL}>{contact.email.display}</Row>
              <Row path={PIN}>
                {contact.address.street},
                <br />
                {contact.address.city} {contact.address.pincode}
              </Row>
              {/* the hours only fit on the larger card; on phones they are beside it */}
              <Row path={CLOCK} className="hidden sm:flex">
                {contact.workingHours.weekdays.display}
                <br />
                {contact.workingHours.weekend.display}
              </Row>
              <Sheen />
            </span>
          </button>
        </div>
      </div>

      <p className="mt-1 flex items-center justify-center gap-2 font-body text-xs text-light/45">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M4 12a8 8 0 0113.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 01-13.7 5.6L4 15.5M4 20v-4.5h4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {flipped ? 'Tap the card to see the front' : 'Tap the card to turn it over'}
      </p>
    </div>
  )
}

/** A band of light across the card that slides as the card leans */
const Sheen = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0"
    style={{
      background: 'linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.14) 48%, rgba(255,255,255,0.03) 56%, transparent 68%)',
      backgroundSize: '220% 100%',
      backgroundPosition: 'calc(100% - var(--light, 50%)) 0',
    }}
  />
)

export default StudioCard
