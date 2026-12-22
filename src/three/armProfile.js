import * as THREE from 'three'

/**
 * Forearm silhouette (radius, height) from wrist (bottom) to elbow (top).
 * Smoothed with a spline and spun into a lathe surface, then flattened a
 * little so the cross-section is oval like a real forearm.
 */
const PROFILE = [
  [0.0, -2.12], [0.2, -2.08], [0.3, -2.0], [0.33, -1.82], [0.335, -1.5],
  [0.36, -1.0], [0.41, -0.4], [0.47, 0.25], [0.52, 0.85], [0.545, 1.35],
  [0.535, 1.75], [0.47, 2.02], [0.28, 2.14], [0.0, 2.18],
]

export const curvePoints = new THREE.SplineCurve(PROFILE.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(90)

/** Radius of the arm at height y (linear interpolation along the smoothed profile) */
export function radiusAt(y) {
  for (let i = 0; i < curvePoints.length - 1; i++) {
    const a = curvePoints[i]
    const b = curvePoints[i + 1]
    if ((y >= a.y && y <= b.y) || (y <= a.y && y >= b.y)) {
      const t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y)
      return a.x + (b.x - a.x) * t
    }
  }
  return 0.4
}

export const ARM_RANGE = { min: -1.5, max: 1.5 } // usable tattoo area along the arm
