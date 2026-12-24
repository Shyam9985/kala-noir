import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

/**
 * "Hygiene & Safety" centrepiece: a glass shield with a gold rim and a gold check mark.
 * It turns gently on its own and leans towards the mouse.
 *
 * `shown`   - becomes true when the section scrolls into view; the shield then turns to
 *             face the viewer and the check mark pops in
 * `onReady` - called once the scene can be drawn without stalling the page
 */

/** Outline of the shield; `k` scales it around its middle */
function shieldPath(target, k = 1) {
  target.moveTo(0, 1.4 * k)
  target.bezierCurveTo(0.4 * k, 1.15 * k, 0.8 * k, 1.05 * k, 1.1 * k, 1.05 * k)
  target.lineTo(1.1 * k, 0.15 * k)
  target.bezierCurveTo(1.1 * k, -0.65 * k, 0.6 * k, -1.15 * k, 0, -1.45 * k)
  target.bezierCurveTo(-0.6 * k, -1.15 * k, -1.1 * k, -0.65 * k, -1.1 * k, 0.15 * k)
  target.lineTo(-1.1 * k, 1.05 * k)
  target.bezierCurveTo(-0.8 * k, 1.05 * k, -0.4 * k, 1.15 * k, 0, 1.4 * k)
  return target
}

/** A check mark drawn as one thick stroke through three points */
function checkShape(a, b, c, half) {
  const normal = (p, q) => {
    const d = new THREE.Vector2().subVectors(q, p).normalize()
    return new THREE.Vector2(-d.y, d.x)
  }
  const n1 = normal(a, b)
  const n2 = normal(b, c)
  const mitre = new THREE.Vector2().addVectors(n1, n2).normalize()
  mitre.multiplyScalar(half / mitre.dot(n1))
  const points = [
    a.clone().addScaledVector(n1, half),
    b.clone().add(mitre),
    c.clone().addScaledVector(n2, half),
    c.clone().addScaledVector(n2, -half),
    b.clone().sub(mitre),
    a.clone().addScaledVector(n1, -half),
  ]
  return new THREE.Shape(points)
}

/**
 * The glass pane: the shield outline filled with a domed surface on the front and a
 * flatter one on the back, like a lens. The curve is what makes reflections sweep across
 * it instead of the whole pane lighting up at once. (The edge is hidden inside the rim.)
 */
function glassPane(k, front, back, rings = 36, around = 160) {
  const outline = shieldPath(new THREE.Shape(), k).getSpacedPoints(around).slice(0, around)
  const positions = []
  const indices = []
  const side = (height) => {
    const start = positions.length / 3
    for (let j = 0; j <= rings; j++) {
      const r = 1 - j / rings // 1 at the rim, 0 in the middle
      for (const p of outline) {
        const x = p.x * r
        const y = p.y * r
        positions.push(x, y, height * (0.93 - (x / 1.25) ** 2 - ((y + 0.05) / 1.7) ** 2))
      }
    }
    for (let j = 0; j < rings; j++) {
      for (let i = 0; i < around; i++) {
        const a = start + j * around + i
        const b = start + j * around + ((i + 1) % around)
        const c = a + around
        const d = b + around
        if (height > 0) indices.push(a, b, c, b, d, c)
        else indices.push(a, c, b, b, c, d)
      }
    }
  }
  side(front)
  side(-back)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

const extrude = (shape, depth, bevel, curveSegments = 32) =>
  new THREE.ExtrudeGeometry(shape, {
    depth, curveSegments, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4,
  }).translate(0, 0, -depth / 2)

const easeOutBack = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2)

function Shield({ shown, onReady }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)
  const viewport = useThree((s) => s.viewport)
  const body = useRef()
  const check = useRef()
  const pointer = useRef({ x: 0, y: 0 })
  const state = useRef({ warmUp: 0, appear: 0, tick: 0, turnX: 0, turnY: -1 })

  const parts = useMemo(() => {
    const rim = shieldPath(new THREE.Shape())
    rim.holes.push(shieldPath(new THREE.Path(), 0.9))
    const gold = { color: '#D4AF37', metalness: 1, roughness: 0.2 }
    return {
      rim: extrude(rim, 0.16, 0.05),
      glass: glassPane(0.905, 0.28, 0.07),
      check: extrude(checkShape(new THREE.Vector2(-0.44, -0.02), new THREE.Vector2(-0.13, -0.36), new THREE.Vector2(0.47, 0.36), 0.095), 0.07, 0.025, 4),
      gold: new THREE.MeshStandardMaterial({ ...gold, emissive: '#D4AF37', emissiveIntensity: 0.07 }),
      checkGold: new THREE.MeshStandardMaterial({ ...gold, roughness: 0.34, emissive: '#D4AF37', emissiveIntensity: 0.22 }),
      // Glass on a dark page is mostly reflections. So the pane is a smoky tint plus the
      // light it reflects, added on top without hiding what is behind it. This looks the
      // same here as true refraction and costs a fraction of it.
      glassShine: new THREE.MeshPhysicalMaterial({
        color: '#000000', metalness: 0, roughness: 0.12, ior: 1.7, clearcoat: 1, clearcoatRoughness: 0.08,
        envMapIntensity: 3, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor,
        blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      }),
      glassTint: new THREE.MeshBasicMaterial({ color: '#0e141c', transparent: true, opacity: 0.42, depthWrite: false }),
    }
  }, [])

  useEffect(
    () => () => {
      Object.values(parts).forEach((part) => part.dispose())
    },
    [parts]
  )

  // lean towards the mouse
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((frame, delta) => {
    const dt = Math.min(delta, 0.1)
    const s = state.current

    // Building the shaders is the slowest part of starting a 3D scene and would freeze the
    // page for a moment if it happened while drawing. So the shield stays hidden until the
    // lighting exists, the shaders are built in the background, and only then is it shown.
    if (s.warmUp >= 0 && scene.environment && ++s.warmUp === 3) {
      const reveal = () => {
        s.warmUp = -1
        if (body.current) body.current.visible = true
        onReady?.()
      }
      if (gl.compileAsync) gl.compileAsync(scene, camera).then(reveal, reveal)
      else reveal()
    }
    if (s.warmUp !== -1) return

    if (shown) s.appear = Math.min(1, s.appear + dt / 1.6)
    const turn = 1 - Math.pow(1 - s.appear, 3) // the shield swings round to face the viewer
    const time = frame.clock.elapsedTime
    s.turnY = THREE.MathUtils.damp(s.turnY, (1 - turn) * -1.1 + Math.sin(time * 0.55) * 0.3 + pointer.current.x * 0.28, 4, dt)
    s.turnX = THREE.MathUtils.damp(s.turnX, Math.sin(time * 0.4) * 0.05 + pointer.current.y * 0.14, 4, dt)
    body.current.rotation.set(s.turnX, s.turnY, 0)
    body.current.position.y = Math.sin(time * 0.8) * 0.04
    body.current.scale.setScalar(0.86 + 0.14 * turn)

    // the check mark pops in once the shield has nearly arrived
    s.tick = shown ? Math.min(1, s.tick + (s.appear > 0.55 ? dt / 0.6 : 0)) : s.tick
    check.current.scale.setScalar(Math.max(0.001, easeOutBack(s.tick)))
  })

  const fit = Math.min(viewport.width / 2.75, viewport.height / 3.3)

  return (
    <group scale={fit} position-y={0.03 * fit}>
      <group ref={body} visible={false} rotation-y={-1}>
        <mesh geometry={parts.rim} material={parts.gold} />
        <mesh ref={check} geometry={parts.check} material={parts.checkGold} scale={0.001} />
        <mesh geometry={parts.glass} material={parts.glassTint} />
        <mesh geometry={parts.glass} material={parts.glassShine} />
      </group>
    </group>
  )
}

function ShieldScene({ shown = true, active = true, onReady }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden="true"
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#fff3df" />
      <directionalLight position={[-4, 2, 3]} intensity={0.6} color="#dfe9ff" />
      {/* long soft lights: they show up as the streaks that slide across the glass */}
      <Environment resolution={128}>
        {/* a dim room with a few soft windows; the windows are what the glass picks up */}
        <mesh scale={30}>
          <sphereGeometry args={[1, 24, 12]} />
          <meshBasicMaterial color="#343941" side={THREE.BackSide} />
        </mesh>
        <Lightformer form="rect" intensity={4} color="#ffffff" position={[3.2, 2.8, 5]} rotation={[-0.4, -2.6, 0]} scale={[2.4, 3.2, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#e8f0ff" position={[-3.6, -0.6, 4.5]} rotation={[0.1, 2.5, 0]} scale={[1.4, 4.5, 1]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[9, 4, 1]} />
        <Lightformer form="rect" intensity={2.6} color="#ffffff" position={[5.5, 0.5, 0]} rotation-y={-Math.PI / 2} scale={[5, 7, 1]} />
        <Lightformer form="rect" intensity={2} color="#fff0d0" position={[-5.5, 1, 0]} rotation-y={Math.PI / 2} scale={[5, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#fff0d0" position={[0, -4.5, 2]} rotation-x={-Math.PI / 2} scale={[8, 3, 1]} />
      </Environment>
      <Shield shown={shown} onReady={onReady} />
    </Canvas>
  )
}

export default React.memo(ShieldScene)
