import React, { useEffect, useMemo } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, Decal, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { curvePoints, radiusAt } from './armProfile'

function Forearm({ texture, placement }) {
  const geometry = useMemo(() => new THREE.LatheGeometry(curvePoints, 128), [])
  const { along, around, size, spin } = placement
  const aspect = texture?.userData?.aspect || 1

  // point on the arm surface where the decal is centred (unscaled local space)
  const r = radiusAt(along)
  const position = [Math.sin(around) * r, along, Math.cos(around) * r]
  const w = aspect >= 1 ? size : size * aspect
  const h = aspect >= 1 ? size / aspect : size

  return (
    <mesh geometry={geometry} scale={[1.1, 1, 0.86]} castShadow>
      <meshStandardMaterial color="#b9a597" roughness={0.78} metalness={0} />
      {texture && (
        <Decal position={position} rotation={[0, around, spin]} scale={[w, h, 0.9]}>
          <meshStandardMaterial
            map={texture}
            transparent
            roughness={0.7}
            depthTest
            depthWrite={false}
            polygonOffset
            polygonOffsetFactor={-4}
          />
        </Decal>
      )}
    </mesh>
  )
}

/** Moves the camera back on narrow screens so the whole arm stays in view */
function FitCamera() {
  const { camera, size } = useThree()
  useEffect(() => {
    const aspect = size.width / size.height
    const visibleWidthPerUnit = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect
    const z = Math.max(7.2, 5.6 / visibleWidthPerUnit) // ~5.6 units = arm length plus margin
    camera.position.set(0, 0.4, z)
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])
  return null
}

export default function ArmPreviewScene({ texture, placement }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.4, 7.2], fov: 38 }} shadows>
      <color attach="background" args={['#0A0A0A']} />
      <FitCamera />
      <hemisphereLight args={['#fff6ea', '#1a1410', 0.6]} />
      <directionalLight position={[3, 4, 4]} intensity={1.4} castShadow />
      <pointLight position={[-3, 1, 2]} color="#D4AF37" intensity={8} distance={8} decay={2} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1} color="#ffffff" position={[0, 3, 3]} scale={[6, 2, 1]} />
      </Environment>

      {/* arm laid horizontally, wrist on the left */}
      <group rotation={[0, 0, -Math.PI / 2]}>
        <Forearm texture={texture} placement={placement} />
      </group>

      <ContactShadows position={[0, -0.75, 0]} opacity={0.5} scale={8} blur={2.4} far={2} />
      <OrbitControls
        enablePan={false}
        minDistance={2.6}
        maxDistance={14}
        enableDamping
        autoRotate={false}
      />
    </Canvas>
  )
}
