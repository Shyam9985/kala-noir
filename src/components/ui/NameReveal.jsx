import React, { useEffect, useRef, useState } from 'react'
import use3DSupport from '../../hooks/use3DSupport'

const GLIDE = 'cubic-bezier(0.22, 1, 0.36, 1)'

// where a half stands: out of sight, facing its partner across the seam, or locked together
const POSES = {
  apart: (side) => ({ transform: `translateX(${side * 0.45}em) rotateY(${-side * 42}deg)`, opacity: 0 }),
  meeting: (side) => ({ transform: `translateX(${side * 0.14}em) rotateY(${-side * 16}deg)`, opacity: 1 }),
  joined: () => ({ transform: 'none', opacity: 1 }),
}

// a narrow band of light, three times as wide as the word so it can rest off either end
const band = (colour) => `linear-gradient(100deg, transparent 44%, ${colour} 50%, transparent 56%)`

// the size is set on each half, so the distances the halves move scale with the letters
const SIZE = 'text-[clamp(2.6rem,13vw,9.4rem)]'
const LETTERS = 'block font-heading font-black leading-none tracking-[0.06em]'
const MEANING = 'mt-2 block text-center font-body text-[10px] uppercase leading-relaxed tracking-[0.14em] text-light/65 sm:mt-3 sm:text-xs sm:tracking-[0.24em]'

/**
 * The studio's name as its two halves: KALA in gold foil, NOIR in black with a gold edge,
 * each with what it means underneath. When the block scrolls into view the halves turn
 * towards each other, then lock into one name and a band of light crosses it. With a
 * mouse, pointing at the name parts the halves again.
 */
const NameReveal = ({ first, second, className = '' }) => {
  const { reducedMotion } = use3DSupport()
  const block = useRef(null)
  const timer = useRef(0)
  const [stage, setStage] = useState('apart') // apart -> meeting -> joined
  const [parted, setParted] = useState(false)

  useEffect(() => {
    const el = block.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStage('joined')
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setStage('meeting')
        timer.current = setTimeout(() => setStage('joined'), 1150)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer.current)
    }
  }, [])

  const locked = reducedMotion || stage === 'joined'
  const pose = reducedMotion ? 'joined' : locked && parted ? 'meeting' : stage
  const move = reducedMotion ? 'none' : `transform 1.1s ${GLIDE}, opacity 0.7s ease-out`
  // once the name is whole the light crosses it, then again every few seconds
  const shine = (delay) => (locked && !reducedMotion ? `nameSweep 7s ease-in-out ${delay}s infinite` : 'none')

  return (
    <div
      ref={block}
      className={`flex items-start justify-center [perspective:1400px] ${className}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setParted(true)}
      onPointerLeave={() => setParted(false)}
    >
      <span className={`block origin-right text-right ${SIZE}`} style={{ ...POSES[pose](-1), transition: move }}>
        <span
          className={LETTERS}
          style={{
            backgroundImage: `${band('rgba(255,255,255,0.85)')}, linear-gradient(100deg, #b8962e, #f3e3a1 45%, #d4af37 60%, #a68426)`,
            backgroundSize: '300% 100%, 100% 100%',
            backgroundPosition: '100% 0, 0 0',
            backgroundRepeat: 'no-repeat',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            animation: shine(0.5),
          }}
        >
          {first.word}
        </span>
        <span className={`${MEANING} px-[0.4em]`}>{first.meaning}</span>
      </span>

      {/* the seam: shows while the halves face each other, gone once they lock.
          max-w-none: the site caps every element at its parent's width, and this parent has none */}
      <span aria-hidden="true" className="relative block w-0 self-stretch">
        <span
          className={`absolute left-0 top-0 block h-[1em] w-px max-w-none ${SIZE} transition-[transform,opacity] duration-500 motion-reduce:transition-none`}
          style={{
            background: 'linear-gradient(transparent, #d4af37, transparent)',
            opacity: pose === 'meeting' ? 1 : 0,
            transform: `translateX(-50%) scaleY(${pose === 'meeting' ? 1.15 : 0})`,
          }}
        >
          <span className="absolute left-1/2 top-1/2 block h-[0.07em] w-[0.07em] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold" />
        </span>
      </span>

      <span className={`block origin-left text-left ${SIZE}`} style={{ ...POSES[pose](1), transition: move }}>
        <span
          className={`${LETTERS} [-webkit-text-stroke:1.25px_#d4af37] sm:[-webkit-text-stroke:2px_#d4af37]`}
          style={{
            backgroundImage: `${band('rgba(212,175,55,0.75)')}, linear-gradient(#0a0a0a, #0a0a0a)`,
            backgroundSize: '300% 100%, 100% 100%',
            backgroundPosition: '100% 0, 0 0',
            backgroundRepeat: 'no-repeat',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 0 22px rgba(212,175,55,0.22))',
            animation: shine(0.75),
          }}
        >
          {second.word}
        </span>
        <span className={`${MEANING} px-[0.4em]`}>{second.meaning}</span>
      </span>
    </div>
  )
}

export default NameReveal
