import { useEffect, useState } from 'react'

/**
 * Decides whether the device should get the interactive 3D experience.
 *
 * - webgl:         the browser can render WebGL at all
 * - reducedMotion: the user asked the OS for less motion
 * - lowPower:      touch device with few CPU cores / little memory
 * - enabled:       safe to run the animated 3D scenes (hero, process)
 *
 * Starts as "not enabled" so the first render (and any slow device) shows the
 * static fallback, then upgrades after mount.
 */
export function detect3DSupport() {
  if (typeof window === 'undefined') {
    return { webgl: false, reducedMotion: false, lowPower: false, enabled: false }
  }

  let webgl = false
  try {
    const canvas = document.createElement('canvas')
    webgl = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    webgl = false
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const cores = navigator.hardwareConcurrency || 8
  const memory = navigator.deviceMemory || 8
  const lowPower = coarsePointer && (cores <= 4 || memory <= 3)

  return { webgl, reducedMotion, lowPower, enabled: webgl && !reducedMotion && !lowPower }
}

export default function use3DSupport() {
  const [support, setSupport] = useState({
    webgl: false,
    reducedMotion: false,
    lowPower: false,
    enabled: false,
    ready: false,
  })

  useEffect(() => {
    setSupport({ ...detect3DSupport(), ready: true })
  }, [])

  return support
}
