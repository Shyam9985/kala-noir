import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import tattoosData from '../../config/tattoos.json'

const Arrow = ({ flip = false }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${flip ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const roundButton =
  'glass flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-light transition-colors duration-300 hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold'

/**
 * Full-screen view of one tattoo photo (opened by clicking a print in the gallery).
 * The photo sits in the same thin gold frame as on the gallery wall. Arrows, the arrow
 * keys or a swipe move through the other pieces of the same style; Esc or a click on
 * the dark background closes it.
 *
 * `collection` - optional `{ title, tattoos }` to step through instead of the style,
 *                e.g. all the work of one artist
 */
const Lightbox = ({ image, onClose, collection = null }) => {
  const [current, setCurrent] = useState(image)
  const [loaded, setLoaded] = useState(false)
  const closeButton = useRef(null)
  const swipe = useRef(null)

  // show the image that was clicked
  useEffect(() => {
    setCurrent(image)
    setLoaded(false)
  }, [image])

  // the other pieces of the same style, to step through
  const group = useMemo(() => {
    if (!current) return { title: '', tattoos: [] }
    if (collection?.tattoos?.some((tattoo) => tattoo.id === current.id)) return collection
    const category = tattoosData.categories.find((item) => item.tattoos?.some((tattoo) => tattoo.id === current.id))
    return { title: category?.title || '', tattoos: category?.tattoos || [current] }
  }, [current, collection])
  const position = group.tattoos.findIndex((tattoo) => tattoo.id === current?.id)
  const several = group.tattoos.length > 1

  const step = useCallback(
    (by) => {
      if (group.tattoos.length < 2 || position < 0) return
      setLoaded(false)
      setCurrent(group.tattoos[(position + by + group.tattoos.length) % group.tattoos.length])
    },
    [group, position]
  )

  const open = Boolean(image)
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, step])

  // the page behind must not scroll while the viewer is open
  useEffect(() => {
    if (!open) return undefined
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = before
    }
  }, [open])

  if (!image || !current) return null

  const pad = (n) => String(n).padStart(2, '0')
  const keep = (e) => e.stopPropagation() // clicks on the content do not close the viewer

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.name}, full view`}
      className="fixed inset-0 z-50 flex animate-fade-in flex-col bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      {/* top bar: where you are, and the close button */}
      <div className="flex shrink-0 items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-light/55" onClick={keep}>
          {group.title}
          {several && position >= 0 && (
            <span className="ml-3 text-gold">
              {pad(position + 1)} / {pad(group.tattoos.length)}
            </span>
          )}
        </p>
        <button
          ref={closeButton}
          type="button"
          onClick={(e) => {
            keep(e)
            onClose()
          }}
          className={roundButton}
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* the photo */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-20 sm:py-6"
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
        <img
          key={current.id}
          src={current.image}
          alt={current.name}
          onLoad={() => setLoaded(true)}
          onClick={keep}
          draggable="false"
          className={`max-h-full max-w-full rounded-card border border-gold/50 object-contain shadow-[0_30px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(212,175,55,0.12)] transition-all duration-500 ease-out ${
            loaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        />

        {several && (
          <>
            <button
              type="button"
              onClick={(e) => {
                keep(e)
                step(-1)
              }}
              className={`${roundButton} absolute left-2 top-1/2 -translate-y-1/2 sm:left-6`}
              aria-label="Previous tattoo"
            >
              <Arrow flip />
            </button>
            <button
              type="button"
              onClick={(e) => {
                keep(e)
                step(1)
              }}
              className={`${roundButton} absolute right-2 top-1/2 -translate-y-1/2 sm:right-6`}
              aria-label="Next tattoo"
            >
              <Arrow />
            </button>
          </>
        )}
      </div>

      {/* caption */}
      <div className="shrink-0 px-4 pb-5 text-center sm:pb-7">
        <div className="mx-auto mb-3 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
        </div>
        <div className="inline-block" onClick={keep}>
          <h3 className="font-heading text-xl font-semibold text-light md:text-2xl">{current.name}</h3>
          {current.artist && <p className="mt-1 font-body text-sm text-gold md:text-base">Artist: {current.artist}</p>}
        </div>
      </div>
    </div>
  )
}

export default Lightbox
