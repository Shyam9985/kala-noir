import React, { useEffect, useRef, useState } from 'react'

/**
 * A tattoo photo as a framed print on the gallery wall. On devices with a mouse it leans
 * towards the pointer and a soft glare follows it, like light on glass.
 *
 * `feature` - the large print: its caption is always visible and it leans a little less
 * `tilt`    - set to false to keep the print still (reduced motion)
 */
const GalleryCard = ({ tattoo, onOpen, feature = false, tilt = true, className = '' }) => {
  const card = useRef(null)
  const frame = useRef(0)
  const [failed, setFailed] = useState(false)
  const lean = feature ? 6 : 9 // degrees at the edge of the print

  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  // a new photo in the same frame gets a fresh chance to load
  useEffect(() => setFailed(false), [tattoo.image])

  const onMove = (e) => {
    if (!tilt || e.pointerType === 'touch' || !card.current) return
    const box = card.current.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const style = card.current?.style
      if (!style) return
      style.setProperty('--ry', `${((x - 0.5) * 2 * lean).toFixed(2)}deg`)
      style.setProperty('--rx', `${((0.5 - y) * 2 * lean).toFixed(2)}deg`)
      style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    })
  }

  const onLeave = () => {
    cancelAnimationFrame(frame.current)
    const style = card.current?.style
    if (!style) return
    style.setProperty('--ry', '0deg')
    style.setProperty('--rx', '0deg')
  }

  return (
    <button
      ref={card}
      type="button"
      onClick={() => onOpen(tattoo)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-label={`View ${tattoo.name}${tattoo.artist ? ` by ${tattoo.artist}` : ''}`}
      className={`group relative block h-full w-full overflow-hidden rounded-card border border-gold/45 bg-dark text-left shadow-[0_22px_45px_rgba(0,0,0,0.6)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-gold hover:shadow-[0_30px_60px_rgba(0,0,0,0.7),0_0_34px_rgba(212,175,55,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
      style={{ transform: 'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
    >
      {failed ? (
        <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-darker via-black to-darker px-4 text-center font-heading text-lg text-gold/80">
          {tattoo.name}
        </span>
      ) : (
        <img
          src={tattoo.image}
          alt={tattoo.name}
          loading="lazy"
          decoding="async"
          draggable="false"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {/* glare that follows the pointer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.24), transparent 55%)' }}
      />

      {/* caption: always on the large print and on touch screens, on hover elsewhere */}
      {!failed && (
        <span
          className={`pointer-events-none absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-3 pt-10 transition-all duration-300 ${
            feature
              ? ''
              : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100'
          }`}
        >
          <span className={`block font-heading font-semibold text-light ${feature ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>
            {tattoo.name}
          </span>
          {tattoo.artist && <span className="block font-body text-xs text-light/60 md:text-sm">{tattoo.artist}</span>}
        </span>
      )}
    </button>
  )
}

export default GalleryCard
