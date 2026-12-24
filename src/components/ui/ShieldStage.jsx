import React, { Suspense, lazy, useCallback, useId, useRef, useState } from 'react'
import use3DSupport from '../../hooks/use3DSupport'
import useInView from '../../hooks/useInView'

const ShieldScene = lazy(() => import('../../three/ShieldScene'))

/**
 * The "Hygiene & Safety" shield: a 3D glass shield where the device can run it, with a flat
 * drawing of the same shield shown while it loads and instead of it where 3D is off.
 *
 * `shown`     - set it to true when the shield should make its entrance: the drawing fades
 *               in, and the 3D shield turns to face the viewer and gets its check mark
 * `className` - added to the wrapper; the caller sets the size here
 */

/** Flat drawing of the shield: shown while the 3D one loads, and instead of it where 3D is off */
export const ShieldDrawing = ({ className = '' }) => {
  // each drawing gets its own gradient id, so two of them on one page do not clash
  const gradientId = `shield-glass-${useId().replace(/:/g, '')}`

  return (
    <svg viewBox="-1.5 -1.75 3 3.5" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M0 -1.4 C0.4 -1.15 0.8 -1.05 1.1 -1.05 L1.1 -0.15 C1.1 0.65 0.6 1.15 0 1.45 C-0.6 1.15 -1.1 0.65 -1.1 -0.15 L-1.1 -1.05 C-0.8 -1.05 -0.4 -1.15 0 -1.4 Z"
        fill={`url(#${gradientId})`}
        stroke="#D4AF37"
        strokeWidth="0.09"
        strokeLinejoin="round"
      />
      <path d="M-0.44 0.02 L-0.13 0.36 L0.47 -0.36" fill="none" stroke="#D4AF37" strokeWidth="0.19" strokeLinejoin="miter" />
    </svg>
  )
}

const ShieldStage = ({ shown = true, className = '' }) => {
  const stageRef = useRef(null)
  const { enabled, ready } = use3DSupport()
  const near = useInView(stageRef, { rootMargin: '700px', once: true }) // load the 3D shield a little early
  const visible = useInView(stageRef, { rootMargin: '80px' }) // only animate it while it is on screen
  const [live, setLive] = useState(false)
  const onReady = useCallback(() => setLive(true), [])
  const use3D = ready && enabled

  return (
    <div ref={stageRef} className={`relative ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.13)_0%,rgba(255,255,255,0.04)_38%,transparent_68%)]"
        aria-hidden="true"
      />
      <ShieldDrawing
        className={`absolute inset-0 m-auto h-[78%] transition-all duration-700 ease-out ${
          live ? 'opacity-0' : shown || !use3D ? 'opacity-100' : 'scale-95 opacity-0'
        }`}
      />
      {use3D && near && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${live ? 'opacity-100' : 'opacity-0'}`}>
          <Suspense fallback={null}>
            <ShieldScene shown={shown} active={visible} onReady={onReady} />
          </Suspense>
        </div>
      )}
    </div>
  )
}

export default ShieldStage
