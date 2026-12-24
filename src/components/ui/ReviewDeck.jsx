import React, { useEffect, useRef, useState } from 'react'
import StarRating from './StarRating'
import useInView from '../../hooks/useInView'
import use3DSupport from '../../hooks/use3DSupport'

const FLY = 420 // ms a card spends lifting off the deck before it settles in its new place
const HOLD = 8000 // ms the deck stays still after a touch

// time to read a review before the next one comes forward
const readingTime = (text = '') => 5000 + text.length * 28

const Arrow = ({ flip = false }) => (
  <svg viewBox="0 0 24 24" className={`h-4 w-4 ${flip ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const roundButton =
  'glass flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-light transition-colors duration-300 hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold'

// a card lifted off the deck, on its way to the back or to the front
const ASIDE = { transform: 'translate(-22%, -8%) rotate(-8deg) scale(0.96)', opacity: 0 }

// cards glide into place; a card lifting off stays visible for the first part of its move
const GLIDE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const MOVE = `transform 600ms ${GLIDE}, opacity 420ms ease-in, filter 600ms ${GLIDE}, border-color 600ms ${GLIDE}, box-shadow 600ms ${GLIDE}`

// where a card rests: 0 is the front, 1 and 2 fan out behind it, the rest hide under the last one.
// --fan (set on the deck) makes the fan tighter on narrow screens
const rest = (place) => {
  if (place === 0) return { transform: 'none', opacity: 1, filter: 'none' }
  const depth = Math.min(place, 2)
  return {
    transform: `translate(calc(${8 * depth}% * var(--fan)), ${-6 * depth}%) rotate(calc(${3.5 * depth}deg * var(--fan))) scale(${1 - 0.05 * depth})`,
    opacity: place > 2 ? 0 : 1,
    filter: `brightness(${depth === 1 ? 0.75 : 0.55})`,
  }
}

/**
 * Client reviews as a deck of glass cards: one in front to read, the others fanned out
 * behind it. After a pause long enough to read it, the front card lifts off and goes to
 * the back. The deck waits while the pointer or keyboard focus is on it, for a while
 * after a touch, and while it is off screen. Arrows, the dots or a swipe change it by hand.
 */
const ReviewDeck = ({ reviews, className = '' }) => {
  const { reducedMotion } = use3DSupport()
  const deck = useRef(null)
  const inView = useInView(deck, { rootMargin: '0px' })
  const [front, setFront] = useState(0)
  const [flying, setFlying] = useState(null) // { index, onTop } while a card is off the deck
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [held, setHeld] = useState(false)
  const timer = useRef(0)
  const hold = useRef(0)
  const swipe = useRef(null)
  const count = reviews.length

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(hold.current)
    },
    []
  )

  const step = (by) => {
    if (count < 2 || flying) return
    const next = (front + by + count) % count
    if (reducedMotion) {
      setFront(next)
      return
    }
    if (by > 0) {
      // the front card lifts off; the others move up at once; then it settles at the back
      setFlying({ index: front, onTop: true })
      setFront(next)
      timer.current = setTimeout(() => setFlying(null), FLY)
    } else {
      // the back card lifts off; then it lands on top of the deck
      setFlying({ index: next, onTop: false })
      timer.current = setTimeout(() => {
        setFront(next)
        setFlying(null)
      }, FLY)
    }
  }

  const show = (index) => {
    if (flying || index === front) return
    setFront(index)
  }

  const touched = () => {
    setHeld(true)
    clearTimeout(hold.current)
    hold.current = setTimeout(() => setHeld(false), HOLD)
  }

  const waiting = hovered || focused || held || !inView
  const auto = count > 1 && !reducedMotion

  return (
    <div
      className={className}
      role="group"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      {/* every card shares one grid cell, so the deck is as tall as the longest review */}
      <div
        ref={deck}
        className="grid [--fan:0.5] sm:[--fan:1]"
        aria-live={waiting || !auto ? 'polite' : 'off'}
        onTouchStart={(e) => {
          swipe.current = e.touches[0].clientX
          touched()
        }}
        onTouchEnd={(e) => {
          if (swipe.current === null) return
          const moved = e.changedTouches[0].clientX - swipe.current
          swipe.current = null
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
        }}
      >
        {reviews.map((review, index) => {
          const place = (index - front + count) % count
          const isFront = place === 0
          const inFlight = flying?.index === index
          return (
            <figure
              key={review.id}
              aria-hidden={!isFront}
              className={`relative col-start-1 row-start-1 flex origin-bottom flex-col rounded-[10px] border p-6 sm:p-9 ${
                isFront
                  ? 'border-gold shadow-[0_40px_80px_rgba(0,0,0,0.8),0_0_45px_rgba(212,175,55,0.2),inset_0_1px_0_rgba(255,255,255,0.1)]'
                  : 'border-gold/40 shadow-[0_30px_60px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.07)]'
              }`}
              style={{
                ...(inFlight ? ASIDE : rest(place)),
                transition: reducedMotion ? 'none' : MOVE,
                zIndex: inFlight && flying.onTop ? count + 1 : count - place,
                background: isFront ? 'linear-gradient(160deg, #262626, #111111 70%)' : 'linear-gradient(160deg, #1f1f1f, #0e0e0e)',
              }}
            >
              {/* the words show only on the card in front */}
              <div className={`flex h-full flex-col transition-opacity duration-300 motion-reduce:transition-none ${isFront ? 'opacity-100 delay-150' : 'opacity-0'}`}>
                <span aria-hidden="true" className="block h-9 font-heading text-7xl leading-[0.8] text-gold sm:h-11 sm:text-8xl">
                  &ldquo;
                </span>
                <StarRating rating={review.rating} size="h-[18px] w-[18px]" className="mb-4 mt-2" />
                <blockquote className="font-body text-[15px] leading-relaxed text-light/85 sm:text-[17px]">{review.comment}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5 pt-7">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gradient-to-br from-primary-light to-primary-dark font-heading text-sm font-bold text-black">
                    {review.avatar}
                  </span>
                  <span>
                    <span className="block font-heading text-base font-semibold text-light sm:text-lg">{review.name}</span>
                    <span className="block font-body text-xs text-light/50">{review.date} &middot; Google review</span>
                  </span>
                </figcaption>
              </div>

              {/* light on the glass */}
              {isFront && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[10px]"
                  style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.1) 46%, rgba(255,255,255,0.02) 54%, transparent 66%)' }}
                />
              )}
            </figure>
          )
        })}
      </div>

      {count > 1 && (
        <div className="mt-7 flex items-center justify-center gap-5">
          <button type="button" onClick={() => step(-1)} className={roundButton} aria-label="Previous review">
            <Arrow flip />
          </button>
          <div className="flex items-center">
            {reviews.map((review, index) => {
              const active = index === front
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => show(index)}
                  aria-label={`Show review ${index + 1} of ${count}`}
                  aria-current={active}
                  className="flex h-11 items-center px-1 focus:outline-none focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-gold"
                >
                  <span className={`relative block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-300 ${active ? 'w-8 bg-gold/30' : 'w-2 bg-light/20'}`}>
                    {/* the gold fill is the clock: when it is full the next review comes forward */}
                    {active && (
                      <span
                        key={front}
                        className="absolute inset-0 origin-left rounded-full bg-gold"
                        style={auto ? { animation: `deckTimer ${readingTime(review.comment)}ms linear both`, animationPlayState: waiting ? 'paused' : 'running' } : undefined}
                        onAnimationEnd={() => step(1)}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
          <button type="button" onClick={() => step(1)} className={roundButton} aria-label="Next review">
            <Arrow />
          </button>
        </div>
      )}
    </div>
  )
}

export default ReviewDeck
