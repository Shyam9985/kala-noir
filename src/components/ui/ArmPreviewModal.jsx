import React, { Suspense, lazy, useEffect, useState } from 'react'
import { createInkTexture } from '../../three/textures'
import { ARM_RANGE } from '../../three/armProfile'

const ArmPreviewScene = lazy(() => import('../../three/ArmPreviewScene'))

const DEFAULT_PLACEMENT = { along: 0.2, around: 0, size: 1.3, spin: -Math.PI / 2 }

const Slider = ({ label, value, min, max, step, onChange, format }) => (
  <label className="block">
    <span className="flex justify-between font-body text-xs uppercase tracking-widest text-muted">
      <span>{label}</span>
      <span className="text-light/70">{format ? format(value) : value}</span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="mt-2 w-full accent-[#D4AF37]"
    />
  </label>
)

/**
 * Full-screen 3D preview: the selected tattoo projected onto a rotatable forearm.
 * Loaded on demand, so three.js is only downloaded when someone opens it.
 */
const ArmPreviewModal = ({ tattoo, onClose }) => {
  const [texture, setTexture] = useState(null)
  const [error, setError] = useState(false)
  const [placement, setPlacement] = useState(DEFAULT_PLACEMENT)

  useEffect(() => {
    let alive = true
    let created
    setTexture(null)
    setError(false)
    setPlacement(DEFAULT_PLACEMENT)
    createInkTexture(tattoo.image)
      .then((t) => {
        created = t
        if (alive) setTexture(t)
      })
      .catch(() => alive && setError(true))
    return () => {
      alive = false
      created?.dispose()
    }
  }, [tattoo.image])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const set = (key) => (value) => setPlacement((p) => ({ ...p, [key]: value }))
  const deg = (rad) => `${Math.round((rad * 180) / Math.PI)}°`

  return (
    <div
      className="fixed inset-0 z-[60] bg-black flex flex-col md:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label={`3D placement preview: ${tattoo.name}`}
    >
      {/* 3D view */}
      <div className="relative flex-1 min-h-[55vh]">
        <Suspense fallback={null}>
          <ArmPreviewScene texture={texture} placement={placement} />
        </Suspense>
        {!texture && !error && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-body text-sm text-muted">
            Preparing preview…
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center font-body text-sm text-muted">
            Could not load this design.
          </div>
        )}
        <p className="pointer-events-none absolute bottom-3 left-0 right-0 text-center font-body text-xs text-muted/80">
          Drag to rotate · Scroll or pinch to zoom
        </p>
      </div>

      {/* controls */}
      <aside className="glass relative w-full md:w-80 shrink-0 border-t md:border-t-0 md:border-l border-white/10 p-5 md:p-6 overflow-y-auto max-h-[45vh] md:max-h-none">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full border border-gold/70 text-light text-2xl leading-none hover:bg-gold hover:text-black transition-colors"
          aria-label="Close 3D preview"
        >
          ×
        </button>

        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Placement Preview</p>
        <h3 className="mt-2 pr-12 font-heading text-xl font-semibold text-light">{tattoo.name}</h3>
        {tattoo.artist && <p className="mt-1 font-body text-sm text-muted">Artist: {tattoo.artist}</p>}

        <div className="mt-6 space-y-5">
          <Slider label="Position" value={placement.along} min={ARM_RANGE.min} max={ARM_RANGE.max} step={0.01} onChange={set('along')} format={(v) => (v < -0.5 ? 'Wrist' : v > 0.5 ? 'Elbow' : 'Mid')} />
          <Slider label="Around arm" value={placement.around} min={-Math.PI} max={Math.PI} step={0.01} onChange={set('around')} format={deg} />
          <Slider label="Size" value={placement.size} min={0.5} max={2.2} step={0.01} onChange={set('size')} format={(v) => `${Math.round(v * 100)}%`} />
          <Slider label="Rotate design" value={placement.spin} min={-Math.PI} max={Math.PI} step={0.01} onChange={set('spin')} format={deg} />
        </div>

        <button
          type="button"
          onClick={() => setPlacement(DEFAULT_PLACEMENT)}
          className="mt-6 w-full min-h-[44px] rounded-button border border-white/15 font-body text-sm text-light hover:border-gold hover:text-gold transition-colors"
        >
          Reset placement
        </button>

        <p className="mt-6 font-body text-xs leading-relaxed text-muted">
          A visual approximation to help plan placement and size. Your artist will finalise the design on your skin during the consultation.
        </p>
      </aside>
    </div>
  )
}

export default ArmPreviewModal
