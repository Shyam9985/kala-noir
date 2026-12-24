import React, { useEffect, useRef, useState } from 'react'

const initials = (name = '') => {
  const words = name.trim().split(/\s+/)
  if (words.length >= 2) return (words[0][0] + words[words.length - 1][0]).toUpperCase()
  return name.substring(0, 2).toUpperCase() || 'A'
}

/**
 * An artist's portrait as a framed standee on the artists stage.
 * `front` - this artist is the one in the spotlight: full brightness, and on devices with
 *           a mouse the portrait leans a little towards the pointer
 * `tilt`  - set to false to keep the portrait still (reduced motion)
 * `focus` - where the face is in the photo (CSS object-position), so cropping keeps it in view
 */
const ArtistPortrait = ({ artist, front = false, tilt = true, onSelect, className = '', style }) => {
  const inner = useRef(null)
  const frame = useRef(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const level = () => {
    cancelAnimationFrame(frame.current)
    inner.current?.style.setProperty('--ry', '0deg')
    inner.current?.style.setProperty('--rx', '0deg')
  }
  // a portrait that steps back stands straight again
  useEffect(() => {
    if (!front) level()
  }, [front])

  const onMove = (e) => {
    if (!front || !tilt || e.pointerType === 'touch' || !inner.current) return
    const box = inner.current.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const css = inner.current?.style
      if (!css) return
      css.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`)
      css.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`)
      css.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      css.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    })
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      onPointerMove={onMove}
      onPointerLeave={level}
      aria-pressed={front}
      aria-label={front ? `${artist.name}, in the spotlight` : `Show ${artist.name}`}
      className={`group block rounded-card focus:outline-none ${front ? 'cursor-default' : 'cursor-pointer'} ${className}`}
      style={style}
    >
      <span
        ref={inner}
        className={`relative block h-full w-full overflow-hidden rounded-card border bg-dark transition-[transform,box-shadow,border-color] duration-300 ease-out group-focus-visible:ring-2 group-focus-visible:ring-gold motion-reduce:transition-none ${
          front
            ? 'border-2 border-gold shadow-[0_40px_80px_rgba(0,0,0,0.85),0_0_55px_rgba(212,175,55,0.28)]'
            : 'border-gold/30 shadow-[0_24px_50px_rgba(0,0,0,0.7)] group-hover:border-gold/70'
        }`}
        style={{ transform: 'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
      >
        {failed ? (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-darker via-black to-darker">
            <span className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold/40 bg-gold/10 font-heading text-3xl font-bold text-gold">
              {initials(artist.name)}
            </span>
          </span>
        ) : (
          <img
            src={artist.image}
            alt={front ? artist.name : ''}
            draggable="false"
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-[filter] duration-700 ease-out motion-reduce:transition-none ${
              front ? '' : 'brightness-[0.38] saturate-[0.6] group-hover:brightness-[0.6]'
            }`}
            style={{ objectPosition: artist.focus || '50% 30%' }}
          />
        )}

        {/* glare that follows the pointer while the portrait is in front */}
        {front && tilt && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: 'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.2), transparent 55%)' }}
          />
        )}
      </span>
    </button>
  )
}

export default ArtistPortrait
