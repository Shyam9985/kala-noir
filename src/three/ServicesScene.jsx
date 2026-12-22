import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { services } from '../config/services'

/**
 * "Our Services" stage: the service photos sit on a vertical 3D wheel that turns
 * with the scroll position, one photo per service.
 *
 * `cursor` is a ref holding the scroll position as a service index
 * (0 = first service, 1.5 = halfway between the 2nd and 3rd, ...).
 */

const CARD = { width: 2.4, height: 3.2, radius: 0.1 }
const WHEEL = { radius: 4, step: THREE.MathUtils.degToRad(48) }

const smoothstep = (a, b, x) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

/** Flat rounded rectangle with UVs running 0..1 across it */
function roundedRect(width, height, radius) {
  const x = -width / 2
  const y = -height / 2
  const shape = new THREE.Shape()
  shape.moveTo(x + radius, y)
  shape.lineTo(x + width - radius, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + radius)
  shape.lineTo(x + width, y + height - radius)
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  shape.lineTo(x + radius, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - radius)
  shape.lineTo(x, y + radius)
  shape.quadraticCurveTo(x, y, x + radius, y)
  const geometry = new THREE.ShapeGeometry(shape, 8)
  const pos = geometry.attributes.position
  const uv = geometry.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) - x) / width, (pos.getY(i) - y) / height)
  }
  return geometry
}

/** Crop the photo to fill the card (like CSS object-fit: cover) around its focus point */
function coverFit(texture, focus) {
  const cardAspect = CARD.width / CARD.height
  const imageAspect = texture.image.width / texture.image.height
  const [fx, fy] = focus || [0.5, 0.5]
  texture.repeat.set(1, 1)
  texture.offset.set(0, 0)
  if (imageAspect > cardAspect) {
    const rx = cardAspect / imageAspect
    texture.repeat.x = rx
    texture.offset.x = THREE.MathUtils.clamp(fx - rx / 2, 0, 1 - rx)
  } else {
    const ry = imageAspect / cardAspect
    texture.repeat.y = ry
    texture.offset.y = THREE.MathUtils.clamp(1 - fy - ry / 2, 0, 1 - ry)
  }
}

/** Eases the wheel towards the scroll position so nothing ever jumps */
function Smoother({ cursor, smoothed }) {
  useFrame((_, delta) => {
    smoothed.current = THREE.MathUtils.damp(smoothed.current, cursor.current, 7, Math.min(delta, 0.1))
  })
  return null
}

function Card({ service, index, smoothed, geometry, frameGeometry }) {
  const group = useRef()
  const texture = useRef(null)
  const requested = useRef(false)
  const gl = useThree((s) => s.gl)
  const photo = useMemo(() => new THREE.MeshBasicMaterial({ color: '#0d0d0d', toneMapped: false }), [])
  const frame = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#D4AF37', metalness: 1, roughness: 0.3, side: THREE.DoubleSide }),
    []
  )

  useEffect(
    () => () => {
      requested.current = true
      texture.current?.dispose()
      photo.dispose()
      frame.dispose()
    },
    [photo, frame]
  )

  useFrame(() => {
    const d = index - smoothed.current
    const g = group.current
    if (!g) return
    const near = Math.abs(d) < 1.7
    g.visible = near

    // photos are only downloaded once their card is about to come into view
    if (!requested.current && Math.abs(d) < 2.4) {
      requested.current = true
      new THREE.TextureLoader().load(service.image, (t) => {
        t.colorSpace = THREE.SRGBColorSpace
        t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
        coverFit(t, service.focus)
        texture.current = t
        photo.map = t
        photo.needsUpdate = true
      })
    }
    if (!near) return

    const theta = d * WHEEL.step
    g.position.set(0, -WHEEL.radius * Math.sin(theta), WHEEL.radius * (Math.cos(theta) - 1))
    g.rotation.x = theta

    // the active card is fully lit, its neighbours sink into the dark
    const light = 1 - 0.92 * smoothstep(0.06, 1, Math.abs(d))
    if (texture.current) photo.color.setScalar(light)
    frame.color.setRGB(0.83 * light, 0.69 * light, 0.22 * light, THREE.SRGBColorSpace)
  })

  return (
    <group ref={group} visible={false}>
      <mesh geometry={frameGeometry} material={frame} position-z={-0.012} />
      <mesh geometry={geometry} material={photo} />
    </group>
  )
}

function Stage({ cursor }) {
  const stage = useRef()
  const wheel = useRef()
  const smoothed = useRef(cursor.current)
  const pointer = useRef({ x: 0, y: 0 })
  const viewport = useThree((s) => s.viewport)
  const geometry = useMemo(() => roundedRect(CARD.width, CARD.height, CARD.radius), [])
  const frameGeometry = useMemo(() => roundedRect(CARD.width + 0.07, CARD.height + 0.07, CARD.radius + 0.035), [])

  useEffect(
    () => () => {
      geometry.dispose()
      frameGeometry.dispose()
    },
    [geometry, frameGeometry]
  )

  // slight parallax with the mouse
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    if (!wheel.current) return
    const dt = Math.min(delta, 0.1)
    wheel.current.rotation.y = THREE.MathUtils.damp(wheel.current.rotation.y, -0.3 + pointer.current.x * 0.09, 3, dt)
    stage.current.rotation.x = THREE.MathUtils.damp(stage.current.rotation.x, pointer.current.y * 0.04, 3, dt)
  })

  // shrink the whole stage on narrow canvases (phones)
  const scale = Math.min(1.1, viewport.width / 2.9, viewport.height / 4)
  // on wide screens the text sits on the left, so the wheel moves a little to the right
  const shift = viewport.width > 5.2 ? 0.35 : 0

  return (
    <group ref={stage} scale={scale} position-x={shift}>
      <Smoother cursor={cursor} smoothed={smoothed} />
      <group ref={wheel} rotation={[0, -0.3, 0]}>
        {services.map((service, index) => (
          <Card
            key={service.id}
            service={service}
            index={index}
            smoothed={smoothed}
            geometry={geometry}
            frameGeometry={frameGeometry}
          />
        ))}
      </group>
    </group>
  )
}

export default function ServicesScene({ cursor, active = true }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden="true"
    >
      {/* only the gold frames are lit; the photos are shown as they are */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[-3, 4, 5]} intensity={1.6} color="#fff1d6" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[10, 5, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#fff4de" position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[7, 5, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#ffffff" position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 2.5, 1]} />
      </Environment>
      <Stage cursor={cursor} />
    </Canvas>
  )
}
