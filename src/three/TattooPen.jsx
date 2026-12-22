import React, { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * A pen-style rotary tattoo machine, used in the "Our Process" story.
 * Built from several lathe parts stacked along Y (needle at -Y) so every edge
 * between materials stays crisp, plus thin torus rings for the ribs and gold bands.
 * `state.current.presence` (0..1) drives the needle vibration.
 */
const SEGMENTS = 48
const Y_MIN = -1.56 // bottom of the ink drop, in pen units
const Y_MAX = 1.3
const SCALE = 2 / (Y_MAX - Y_MIN) // whole pen is 2 units long
const Y_OFFSET = (-(Y_MIN + Y_MAX) / 2) * SCALE // centre it on the origin

// profiles are [radius, y] pairs, always bottom to top so the normals face outward
const NEEDLE = [[0, -1.52], [0.006, -1.5], [0.011, -1.44], [0.011, -1.15]]
const GRIP = [[0.1, -0.62], [0.165, -0.57], [0.185, -0.5], [0.18, -0.3], [0.168, -0.08], [0.175, 0.15], [0.195, 0.3], [0.2, 0.34]]
const BODY = [
  // the first point closes the cone around the needle
  ['tip', [[0.011, -1.17], [0.03, -1.17], [0.05, -1.05], [0.08, -0.93], [0.095, -0.9]]],
  ['gloss', [[0.095, -0.9], [0.1, -0.88], [0.1, -0.64], [0.095, -0.62]]],
  ['rubber', GRIP],
  ['gold', [[0.2, 0.34], [0.205, 0.36], [0.205, 0.44], [0.2, 0.46]]],
  ['motor', [[0.2, 0.46], [0.21, 0.5], [0.21, 1.08], [0.2, 1.12]]],
  ['gold', [[0.2, 1.12], [0.19, 1.16], [0.14, 1.24], [0.07, 1.285], [0, 1.3]]],
]
// [material, radius, tube, y]
const RINGS = [
  ['gold', 0.1, 0.008, -0.62],
  ['gold', 0.21, 0.005, 0.78],
]
const RIBS = 8

/** Grip radius at height y, so the ribs follow the grip's curve */
function gripRadius(y) {
  for (let i = 1; i < GRIP.length; i++) {
    const [r0, y0] = GRIP[i - 1]
    const [r1, y1] = GRIP[i]
    if (y <= y1) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0)
  }
  return GRIP[GRIP.length - 1][0]
}

function buildPen() {
  const mats = {
    steel: new THREE.MeshStandardMaterial({ color: '#cfcfcf', metalness: 1, roughness: 0.2 }),
    tip: new THREE.MeshStandardMaterial({ color: '#2a2a2a', metalness: 0.4, roughness: 0.18 }),
    gloss: new THREE.MeshStandardMaterial({ color: '#0A0A0A', metalness: 0.6, roughness: 0.12 }),
    rubber: new THREE.MeshStandardMaterial({ color: '#161616', metalness: 0.2, roughness: 0.6 }),
    rib: new THREE.MeshStandardMaterial({ color: '#1c1c1c', metalness: 0.6, roughness: 0.3 }),
    gold: new THREE.MeshStandardMaterial({ color: '#D4AF37', metalness: 1, roughness: 0.25 }),
    motor: new THREE.MeshStandardMaterial({ color: '#1a1a1a', metalness: 0.9, roughness: 0.3 }),
  }
  // LatheGeometry leaves its last normal un-normalised, so tidy them up
  const lathe = (pts) => {
    const geometry = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), SEGMENTS)
    geometry.normalizeNormals()
    return geometry
  }
  // a torus lies in the XY plane, so turn it to sit around the Y axis
  const ring = (radius, tube) => new THREE.TorusGeometry(radius, tube, 10, SEGMENTS).rotateX(Math.PI / 2)
  const part = (geometry, mat, x = 0, y = 0, z = 0) => ({ geometry, material: mats[mat], position: [x, y, z] })

  const body = BODY.map(([mat, pts]) => part(lathe(pts), mat))
  RINGS.forEach(([mat, radius, tube, y]) => body.push(part(ring(radius, tube), mat, 0, y)))
  for (let i = 0; i < RIBS; i++) {
    const y = -0.42 + (i * 0.6) / (RIBS - 1)
    body.push(part(ring(gripRadius(y), 0.011), 'rib', 0, y))
  }
  // gold inlay and power button on one side of the motor body, so the spin is visible
  body.push(part(new THREE.BoxGeometry(0.024, 0.22, 0.012), 'gold', 0, 0.95, 0.208))
  body.push(part(new THREE.CylinderGeometry(0.03, 0.03, 0.014, 24).rotateX(Math.PI / 2), 'gold', 0, 0.62, 0.21))

  // the needle and its ink drop move together
  const needle = [
    part(lathe(NEEDLE), 'steel'),
    part(new THREE.SphereGeometry(0.028, 20, 14), 'gloss', 0, -1.532),
  ]
  return { mats, body, needle }
}

const renderPart = (p, i) => (
  <mesh key={i} geometry={p.geometry} material={p.material} position={p.position} />
)

export default function TattooPen({ state }) {
  const outer = useRef()
  const spin = useRef()
  const needle = useRef()
  const pen = useMemo(buildPen, [])

  useEffect(
    () => () => {
      pen.body.forEach((p) => p.geometry.dispose())
      pen.needle.forEach((p) => p.geometry.dispose())
      Object.values(pen.mats).forEach((m) => m.dispose())
    },
    [pen]
  )

  useFrame((s, delta) => {
    const t = s.clock.elapsedTime
    const presence = state?.current?.presence ?? 1
    // gentle vertical bob
    if (outer.current) outer.current.position.y = Math.sin(t * 1.3) * 0.035
    // slow spin around the pen's own long axis
    if (spin.current) spin.current.rotation.y += delta * 0.5
    // the needle only buzzes while this service is on stage
    if (needle.current) needle.current.position.y = Math.sin(t * 95) * 0.008 * presence
  })

  return (
    // held like a pen: needle to the lower left, body leaning up, right and towards the camera
    <group ref={outer} rotation={[0.25, 0, -0.62]}>
      <group ref={spin} position={[0, Y_OFFSET, 0]} scale={SCALE}>
        {pen.body.map(renderPart)}
        <group ref={needle}>{pen.needle.map(renderPart)}</group>
      </group>
    </group>
  )
}
