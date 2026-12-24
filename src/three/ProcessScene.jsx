import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import TattooPen from './TattooPen'
import { CANVAS, SHEET, armWidth, createLayers, drawPaper, toolTip } from './processDesign'
import { createSheetMaterial } from './processMaterial'

/**
 * "Our Process" story, driven by `progress` (a ref holding 0..1). The section already
 * smooths it, so the story glides after the scroll instead of jumping with it.
 * One real tattoo from the studio is followed from idea to healed skin:
 *
 *   01 Consultation     a pencil roughs the idea out on a sheet of paper
 *   02 Design Approval  the finished drawing appears and a gold seal approves it
 *   03 Tattoo Session   the sheet wraps into a forearm, the drawing becomes the purple
 *                       stencil and the machine works the real tattoo in over it
 *   04 Aftercare        the machine leaves, the skin gets a protective sheen and the
 *                       redness fades as it heals
 *
 * The drawing, the stencil, the skin and the tattoo all come from one photo
 * (see processDesign.js) and are blended in the sheet's material (processMaterial.js),
 * so scrolling only changes a handful of numbers.
 */

// the sheet grows until its width is exactly once round the forearm
const ARM = { radius: 0.5, grow: (Math.PI * 2 * 0.5) / SHEET.width }
const ARM_LENGTH = SHEET.height * ARM.grow
const PAPER = new THREE.Color('#a39b8b')
const SKIN = new THREE.Color('#6b6b6b') // the photo supplies the skin colour; this only sets how much the lights add
// where the needle tip is, measured from the middle of the TattooPen model
const PEN_TIP = new THREE.Vector3(-0.581, -0.789, -0.201)
const PEN_SIZE = 0.72

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const ramp = (a, b, x) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
// forearm outline taken from the photo: wider towards the elbow (top), narrow at the wrist
const taperAt = (y) => armWidth(0.5 - y / ARM_LENGTH)

/** Position of a point of the sheet (x, y measured on the flat sheet) for a bend of 0..1 */
function place(x, y, bend, out) {
  const k = bend / ARM.radius
  if (k < 1e-4) return out.set(x, y, 0)
  const r = 1 / k
  const theta = x * k
  const taper = 1 + (taperAt(y) - 1) * ramp(0.5, 1, bend)
  // the sheet curls back around an axis that ends up running through the origin
  return out.set(r * taper * Math.sin(theta), y, r * taper * Math.cos(theta) - r + r * ramp(0.6, 1, bend))
}

/** Canvas pixel -> point on the (possibly bent) sheet */
function placePixel(pixel, bend, out) {
  const grow = 1 + bend * (ARM.grow - 1)
  return place((pixel[0] / CANVAS.width - 0.5) * SHEET.width * grow, (0.5 - pixel[1] / CANVAS.height) * SHEET.height * grow, bend, out)
}

function Pencil({ tool }) {
  const parts = useMemo(() => {
    const body = new THREE.CylinderGeometry(0.045, 0.045, 1.05, 6).translate(0, 0.14 + 0.525, 0)
    const wood = new THREE.CylinderGeometry(0.045, 0.012, 0.11, 6).translate(0, 0.085, 0)
    const lead = new THREE.CylinderGeometry(0.012, 0.001, 0.03, 6).translate(0, 0.015, 0)
    const ferrule = new THREE.CylinderGeometry(0.048, 0.048, 0.09, 12).translate(0, 1.235, 0)
    const eraser = new THREE.CylinderGeometry(0.043, 0.043, 0.07, 12).translate(0, 1.315, 0)
    return {
      geometries: [body, wood, lead, ferrule, eraser],
      materials: [
        new THREE.MeshStandardMaterial({ color: '#141414', metalness: 0.3, roughness: 0.4, flatShading: true }),
        new THREE.MeshStandardMaterial({ color: '#d9b98a', roughness: 0.8, flatShading: true }),
        new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.5 }),
        new THREE.MeshStandardMaterial({ color: '#D4AF37', metalness: 1, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ color: '#b8554e', roughness: 0.9 }),
      ],
    }
  }, [])
  useEffect(
    () => () => {
      parts.geometries.forEach((g) => g.dispose())
      parts.materials.forEach((m) => m.dispose())
    },
    [parts]
  )
  return (
    <group ref={tool} scale={0.001}>
      {/* held like a pencil: leaning to the right and towards the viewer */}
      <group rotation={[0.6, 0, -0.5]}>
        {parts.geometries.map((geometry, i) => (
          <mesh key={i} geometry={geometry} material={parts.materials[i]} />
        ))}
      </group>
    </group>
  )
}

function Seal({ seal, material }) {
  return (
    <group ref={seal} position={[0.6, -0.95, 0.03]} rotation={[0, 0, -0.18]} scale={0.001}>
      <mesh material={material}>
        <torusGeometry args={[0.19, 0.024, 12, 48]} />
      </mesh>
      <mesh material={material} position={[0.035, 0.005, 0]} rotation={[0, 0, 0.9]}>
        <boxGeometry args={[0.22, 0.04, 0.03]} />
      </mesh>
      <mesh material={material} position={[-0.07, -0.045, 0]} rotation={[0, 0, -0.75]}>
        <boxGeometry args={[0.11, 0.04, 0.03]} />
      </mesh>
    </group>
  )
}

function Story({ progress }) {
  const size = useThree((s) => s.size)
  const viewport = useThree((s) => s.viewport)
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)

  // side-to-side strokes of the pencil and the machine: they run on time, faster while the
  // work is advancing, so a quick scroll never makes the tools whip around
  const strokes = useRef({ pencil: 0, pen: 0, pencilAt: 0, penAt: 0, pencilBusy: 0, penBusy: 0 })
  const stage = useRef()
  const pose = useRef()
  const pencil = useRef()
  const pen = useRef()
  const seal = useRef()
  const penState = useRef({ presence: 0, d: 0 })
  const last = useRef({ bend: -1 })
  const ready = useRef(false) // artwork prepared and handed to the graphics card
  const warmUp = useRef(0) // frames waited before the shaders are built (see below)
  const scratch = useMemo(() => ({ point: new THREE.Vector3(), target: new THREE.Vector3(), tip: [320, 140] }), [])

  const sheet = useMemo(() => {
    // one canvas-backed texture per layer; each is filled in once and then left alone
    const layer = () => {
      const canvas = document.createElement('canvas')
      canvas.width = CANVAS.width
      canvas.height = CANVAS.height
      return new THREE.CanvasTexture(canvas)
    }
    const textures = { skin: layer(), photo: layer(), masks: layer(), paper: layer() }
    drawPaper(textures.paper.image.getContext('2d'))
    const geometry = new THREE.PlaneGeometry(SHEET.width, SHEET.height, 72, 36)
    return { textures, geometry, flat: geometry.attributes.position.array.slice(), ...createSheetMaterial(textures) }
  }, [])

  const sealMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#D4AF37', metalness: 1, roughness: 0.25, transparent: true, opacity: 0 }),
    []
  )

  useEffect(() => {
    const { textures } = sheet
    const anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
    Object.values(textures).forEach((texture) => {
      texture.anisotropy = anisotropy
    })
    let alive = true
    // the letterhead uses the site's heading font; redraw once it has loaded
    document.fonts?.ready.then(() => {
      if (!alive) return
      drawPaper(textures.paper.image.getContext('2d'))
      textures.paper.needsUpdate = true
    })
    createLayers()
      .then((built) => {
        if (!alive) return
        for (const name of ['skin', 'photo', 'masks']) {
          textures[name].image.getContext('2d').drawImage(built[name], 0, 0)
          textures[name].needsUpdate = true
        }
        ready.current = true
      })
      .catch(() => {})
    return () => {
      alive = false
      Object.values(textures).forEach((texture) => texture.dispose())
      sheet.geometry.dispose()
      sheet.material.dispose()
      sealMaterial.dispose()
    }
  }, [sheet, sealMaterial, gl])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1)

    // Building the shaders is the slowest part of starting a 3D scene and would freeze the
    // page for a moment if it happened while drawing. So the story stays hidden until the
    // lighting exists, the shaders are built in the background, and only then is it shown.
    if (warmUp.current >= 0 && scene.environment && ++warmUp.current === 3) {
      const reveal = () => {
        warmUp.current = -1
        if (stage.current) stage.current.visible = true
      }
      if (gl.compileAsync) gl.compileAsync(scene, camera).then(reveal, reveal)
      else reveal()
    }
    const t = clamp01(progress.current) * 4 // 0..4, one unit per step
    const time = state.clock.elapsedTime

    // ---- what is happening at this point of the story
    const bend = ramp(1.98, 2.46, t)
    const rough = ramp(0.05, 0.8, t)
    const clean = ramp(1.05, 1.6, t)
    const skin = ramp(1.95, 2.3, t)
    const ink = clamp01((t - 2.48) / 0.48) // steady pace, the way a tattoo is worked in
    const red = ramp(2.55, 2.96, t) * (1 - ramp(3.2, 3.9, t))
    const pencilIn = ramp(0, 0.08, t) * (1 - ramp(1.6, 1.72, t))
    const sealIn = ramp(1.68, 1.8, t)
    const sealOut = ramp(1.95, 2.05, t)
    const penIn = ramp(2.36, 2.5, t) * (1 - ramp(2.97, 3.1, t))
    const care = ramp(3.15, 3.55, t)
    // how busy each tool is: 0 = resting on the sheet, 1 = working at full pace
    const k = strokes.current
    const drawing = clean > 0 ? 1 + clean : rough
    k.pencilBusy = THREE.MathUtils.damp(k.pencilBusy, Math.min(1, (Math.abs(drawing - k.pencilAt) / Math.max(dt, 1e-3)) * 3), 5, dt)
    k.penBusy = THREE.MathUtils.damp(k.penBusy, Math.min(1, (Math.abs(ink - k.penAt) / Math.max(dt, 1e-3)) * 3), 5, dt)
    k.pencilAt = drawing
    k.penAt = ink
    k.pencil += dt * (0.7 + 3.6 * k.pencilBusy)
    k.pen += dt * (0.6 + 3.2 * k.penBusy)
    sheet.uniforms.uArt.value.set(rough, 1 - ramp(1.3, 1.8, t), clean, skin)
    sheet.uniforms.uInk.value.set(ink, red)
    // the artwork fades in once it is ready instead of popping onto the paper
    const fade = sheet.uniforms.uReady
    fade.value = ready.current ? Math.min(1, fade.value + dt * 2.5) : 0

    // ---- the sheet itself: flat paper -> forearm
    if (Math.abs(bend - last.current.bend) > 1e-4) {
      last.current.bend = bend
      const grow = 1 + bend * (ARM.grow - 1)
      const position = sheet.geometry.attributes.position
      for (let i = 0; i < position.count; i++) {
        place(sheet.flat[i * 3] * grow, sheet.flat[i * 3 + 1] * grow, bend, scratch.point)
        position.setXYZ(i, scratch.point.x, scratch.point.y, scratch.point.z)
      }
      position.needsUpdate = true
      sheet.geometry.computeVertexNormals()
    }
    sheet.material.color.copy(PAPER).lerp(SKIN, skin)
    sheet.material.emissiveIntensity = 0.1 + 0.5 * skin
    sheet.material.roughness = 0.9 - 0.35 * skin - 0.2 * care
    // never exactly 0: switching clearcoat on later would rebuild the shader mid-scroll
    sheet.material.clearcoat = 0.001 + care * 0.55
    sheet.material.clearcoatRoughness = 0.3

    // ---- pose: paper lies tilted back, the arm stands up and slowly turns
    const narrow = size.width < 1024
    const base = Math.min(0.9, viewport.width / 2.6)
    // the forearm is shown a little smaller than the paper so the whole tattoo fits
    stage.current.scale.setScalar(base * (1 - (narrow ? 0.1 : 0.06) * bend))
    stage.current.position.y = narrow ? 0.34 + 0.1 * bend : 0.05 - 0.05 * bend
    const p = pose.current
    p.rotation.x = THREE.MathUtils.lerp(-0.5, 0, bend)
    p.rotation.y = THREE.MathUtils.lerp(0.3 + Math.sin(time * 0.5) * 0.04, -0.2 + 0.55 * ramp(3.1, 4, t) + Math.sin(time * 0.4) * 0.05, bend)
    p.rotation.z = THREE.MathUtils.lerp(-0.06, -0.1, bend)
    p.position.y = Math.sin(time * 0.7) * 0.03

    // ---- pencil follows the line being drawn
    // (tools that are not in use are shrunk to nothing instead of hidden, so their
    // shaders are compiled up front and not in the middle of the scroll)
    if (pencil.current) {
      placePixel(toolTip(clean > 0 ? clean : rough, k.pencil, scratch.tip), 0, scratch.target)
      scratch.target.z = 0.01 + (1 - pencilIn) * 0.7
      scratch.target.y += (1 - pencilIn) * 0.3
      pencil.current.position.lerp(scratch.target, 1 - Math.exp(-9 * dt))
      pencil.current.scale.setScalar(Math.max(0.001, pencilIn))
    }

    // ---- gold "approved" seal stamps onto the paper
    if (seal.current) {
      const shown = sealIn * (1 - sealOut)
      seal.current.scale.setScalar(shown > 0.01 ? 1 + (1 - sealIn) * (1 - sealIn) * 1.6 : 0.001)
      seal.current.position.z = 0.03 + (1 - sealIn) * 0.5
      sealMaterial.depthWrite = shown > 0.9
      sealMaterial.opacity = shown
    }

    // ---- tattoo machine follows the ink
    if (pen.current) {
      penState.current.presence = penIn
      placePixel(toolTip(ink, k.pen, scratch.tip, 46, CANVAS.width / 2 + 16), bend, scratch.target)
      scratch.target.addScaledVector(PEN_TIP, -PEN_SIZE)
      scratch.target.x += (1 - penIn) * 0.5
      scratch.target.y += (1 - penIn) * 0.5
      scratch.target.z += (1 - penIn) * 0.9
      pen.current.position.lerp(scratch.target, 1 - Math.exp(-9 * dt))
      pen.current.scale.setScalar(Math.max(0.001, penIn) * PEN_SIZE)
    }

  })

  return (
    <group ref={stage} visible={false}>
      <group ref={pose}>
        <mesh geometry={sheet.geometry} material={sheet.material} />
        <Pencil tool={pencil} />
        <Seal seal={seal} material={sealMaterial} />
        <group ref={pen} scale={0.001}>
          <TattooPen state={penState} />
        </group>
      </group>
    </group>
  )
}

function ProcessScene({ progress, active = true }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.7} color="#fff3df" />
      <directionalLight position={[-4, 1, 3]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-2.5, -2, 3]} intensity={10} color="#D4AF37" distance={12} decay={2} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[10, 5, 1]} />
        <Lightformer form="rect" intensity={2} color="#fff4de" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[7, 5, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[6, 2.5, 1]} />
        <Lightformer form="rect" intensity={0.4} color="#ffffff" position={[0, 1.5, 8]} rotation-y={Math.PI} scale={[12, 5, 1]} />
      </Environment>
      <Story progress={progress} />
    </Canvas>
  )
}

export default React.memo(ProcessScene)
