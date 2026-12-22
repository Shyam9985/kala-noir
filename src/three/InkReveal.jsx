import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Full-screen "ink reveal" hero background.
 *
 * Two shader passes:
 * 1. Simulation (low-res, ping-pong render targets): an ink mask that the
 *    brush paints into. Every frame the ink bleeds outward a little, creeps
 *    along a noise field, and slowly fades back to black.
 * 2. Display: obsidian black where there is no ink; the colour-graded studio
 *    photo where there is. The mask edge is roughened with fractal noise so
 *    it reads like ink soaking into paper, with a faint gold rim.
 *
 * The brush follows the mouse / touch. During the intro, and whenever
 * nobody has interacted for a moment, an automatic brush drifts slowly so
 * the photo keeps surfacing.
 */

// Look & feel - tweak here
const SETTINGS = {
  inkOpacity: 0.82, // 1 = solid black ink, lower = photo faintly visible everywhere
  brushRadius: 0.15, // brush size as a fraction of screen height (desktop)
  brushRadiusMobile: 0.11,
  fade: 0.997, // per-frame ink fade; closer to 1 = revealed areas stay open longer
}

const PHOTO = {
  src: '/assets/hero-sm.jpeg',
  focus: [0.5, 0.42], // point of the photo kept in view when cropped (uv, y from bottom)
}

const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
`

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const SIM_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D uPrev;
  uniform vec2 uA;          // brush segment start (uv)
  uniform vec2 uB;          // brush segment end (uv)
  uniform float uRadius;    // brush radius (fraction of height)
  uniform float uStrength;  // 0..1 ink added this frame
  uniform float uDecay;     // per-frame fade
  uniform float uAspect;
  uniform float uTime;
  uniform vec2 uTexel;
  varying vec2 vUv;
  ${NOISE}
  float segDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
  }
  void main() {
    // ink creeps along a slowly changing noise field
    vec2 flow = vec2(noise(vUv * 5.0 + uTime * 0.12), noise(vUv * 5.0 + 19.7 - uTime * 0.12)) - 0.5;
    vec2 uv = vUv + flow * uTexel * 2.0;
    float c = texture2D(uPrev, uv).r;
    float n4 = (texture2D(uPrev, uv + vec2(uTexel.x, 0.0)).r + texture2D(uPrev, uv - vec2(uTexel.x, 0.0)).r +
                texture2D(uPrev, uv + vec2(0.0, uTexel.y)).r + texture2D(uPrev, uv - vec2(0.0, uTexel.y)).r) * 0.25;
    float m = mix(c, max(c, n4), 0.22);         // bleed outward
    m = max(0.0, m * uDecay - 0.0006);          // fade back to black

    vec2 asp = vec2(uAspect, 1.0);
    float d = segDist(vUv * asp, uA * asp, uB * asp);
    float r = uRadius * (0.7 + 0.6 * noise(vUv * asp * 16.0 + uTime * 0.7));
    float brush = smoothstep(r, r * 0.25, d) * uStrength;
    // splatter: a few small droplets scattered around the stroke
    vec2 grid = vUv * asp * 45.0;
    vec2 cell = floor(grid);
    float drop = step(0.985, hash(cell + floor(uTime * 12.0)));
    drop *= smoothstep(0.45, 0.15, length(fract(grid) - 0.5)); // round droplets, not squares
    brush += drop * smoothstep(r * 2.6, r * 1.1, d) * uStrength * 1.5;

    gl_FragColor = vec4(min(1.0, m + brush), 0.0, 0.0, 1.0);
  }
`

const DISPLAY_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D uMask;
  uniform sampler2D uPhoto;
  uniform float uAspect;
  uniform float uImgAspect;
  uniform vec2 uFocus;
  uniform float uTime;
  uniform vec3 uInk;
  uniform float uInkOpacity;
  uniform vec3 uGold;
  varying vec2 vUv;
  ${NOISE}
  vec2 coverUv(vec2 uv) {
    vec2 scale = uAspect > uImgAspect ? vec2(1.0, uImgAspect / uAspect) : vec2(uAspect / uImgAspect, 1.0);
    vec2 center = clamp(uFocus, scale * 0.5, 1.0 - scale * 0.5);
    return center + (uv - 0.5) * scale;
  }
  void main() {
    vec2 asp = vec2(uAspect, 1.0);
    float m = texture2D(uMask, vUv).r;

    // roughen the mask edge (domain-warped noise) so it reads as ink soaking in
    vec2 p = vUv * asp;
    vec2 warp = vec2(fbm(p * 2.0 + uTime * 0.03), fbm(p * 2.0 + 7.3 - uTime * 0.03));
    float grain = fbm(p * 6.0 + warp * 1.6);
    float field = m + (grain - 0.5) * 0.6;
    float reveal = smoothstep(0.34, 0.46, field);

    // thin rim of constant pixel width, broken up so it never reads as an outline
    float w = fwidth(field) * 1.4 + 1e-4;
    float rim = 1.0 - smoothstep(0.0, w, abs(field - 0.33));
    rim *= smoothstep(0.45, 0.75, noise(p * 7.0 + uTime * 0.08));
    rim *= smoothstep(0.3, 0.55, m); // only where real ink is present, not on fading residue
    // ink pooling: slightly darker just inside the edge
    float pool = mix(0.5, 1.0, smoothstep(0.36, 0.62, field));

    // warm, slightly desaturated grade of the studio photo
    vec3 photo = texture2D(uPhoto, coverUv(vUv)).rgb;
    float l = dot(photo, vec3(0.299, 0.587, 0.114));
    vec3 graded = mix(vec3(l), photo, 0.6) * vec3(1.06, 0.98, 0.88);
    graded = pow(graded, vec3(1.05)) * 1.08;

    // under the ink the photo still shows faintly (1 - uInkOpacity)
    vec3 inked = mix(graded * 0.6, uInk, uInkOpacity);
    vec3 col = mix(inked, graded * pool, reveal);
    col += uGold * rim * 0.4;

    // soft vignette + film grain
    float v = smoothstep(1.25, 0.3, length((vUv - 0.5) * asp * vec2(0.85, 1.15)));
    col *= mix(0.6, 1.0, v);
    col += (hash(vUv * 1024.0 + fract(uTime) * 61.0) - 0.5) * 0.025;

    gl_FragColor = vec4(col, 1.0);
  }
`

// Raw sRGB values: this canvas skips colour conversion entirely, so hex values are used as-is
const hexToVec3 = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16)
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

export default function InkReveal({ className = '', onReady }) {
  const mountRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    mount.appendChild(renderer.domElement)

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const quad = new THREE.PlaneGeometry(2, 2)

    // --- simulation (ping-pong) ---
    const rtOptions = {
      type: renderer.capabilities.isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
    }
    let read = new THREE.WebGLRenderTarget(4, 4, rtOptions)
    let write = new THREE.WebGLRenderTarget(4, 4, rtOptions)

    const simMaterial = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: SIM_FRAGMENT,
      uniforms: {
        uPrev: { value: null },
        uA: { value: new THREE.Vector2(-1, -1) },
        uB: { value: new THREE.Vector2(-1, -1) },
        uRadius: { value: 0.09 },
        uStrength: { value: 0 },
        uDecay: { value: 0.995 },
        uAspect: { value: 1 },
        uTime: { value: 0 },
        uTexel: { value: new THREE.Vector2(1 / 4, 1 / 4) },
      },
      depthTest: false,
      depthWrite: false,
    })
    const simScene = new THREE.Scene()
    simScene.add(new THREE.Mesh(quad, simMaterial))

    // --- display ---
    const displayMaterial = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: DISPLAY_FRAGMENT,
      uniforms: {
        uMask: { value: null },
        uPhoto: { value: null },
        uAspect: { value: 1 },
        uImgAspect: { value: 0.75 },
        uFocus: { value: new THREE.Vector2(...PHOTO.focus) },
        uTime: { value: 0 },
        uInk: { value: hexToVec3('#0A0A0A') },
        uInkOpacity: { value: SETTINGS.inkOpacity },
        uGold: { value: hexToVec3('#D4AF37') },
      },
      depthTest: false,
      depthWrite: false,
    })
    const displayScene = new THREE.Scene()
    displayScene.add(new THREE.Mesh(quad, displayMaterial))

    let photoLoaded = false
    const photo = new THREE.TextureLoader().load(PHOTO.src, (tex) => {
      displayMaterial.uniforms.uImgAspect.value = tex.image.width / tex.image.height
      photoLoaded = true
    })
    photo.colorSpace = THREE.NoColorSpace
    photo.minFilter = THREE.LinearFilter
    photo.generateMipmaps = false
    displayMaterial.uniforms.uPhoto.value = photo

    // --- sizing ---
    let width = 1
    let height = 1
    const resize = () => {
      width = mount.clientWidth || 1
      height = mount.clientHeight || 1
      renderer.setSize(width, height, false)
      const sw = Math.max(64, Math.round(width / 3))
      const sh = Math.max(64, Math.round(height / 3))
      read.setSize(sw, sh)
      write.setSize(sw, sh)
      simMaterial.uniforms.uTexel.value.set(1 / sw, 1 / sh)
      simMaterial.uniforms.uAspect.value = width / height
      displayMaterial.uniforms.uAspect.value = width / height
      // smaller brush on narrow (phone) screens
      simMaterial.uniforms.uRadius.value = width < 640 ? SETTINGS.brushRadiusMobile : SETTINGS.brushRadius
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)

    // --- brush input ---
    const brush = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, energy: 0 }
    let lastInput = -Infinity

    const toUv = (clientX, clientY) => {
      const rect = mount.getBoundingClientRect()
      return [(clientX - rect.left) / rect.width, 1 - (clientY - rect.top) / rect.height]
    }
    const paintAt = (clientX, clientY, boost = 1) => {
      const [x, y] = toUv(clientX, clientY)
      if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) return
      const dx = (x - brush.x) * (width / height)
      const dy = y - brush.y
      brush.energy = Math.min(1, brush.energy + Math.sqrt(dx * dx + dy * dy) * 9 * boost)
      brush.x = x
      brush.y = y
      lastInput = performance.now()
    }
    const onPointerMove = (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') paintAt(e.clientX, e.clientY)
    }
    const onTouchMove = (e) => {
      const t = e.touches[0]
      if (t) paintAt(t.clientX, t.clientY, 1.4)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchstart', onTouchMove, { passive: true })

    // --- loop (paused when off-screen or the tab is hidden) ---
    let running = true
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting
      if (running) start()
    })
    io.observe(mount)
    const onVisibility = () => {
      running = !document.hidden
      if (running) start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    const clock = new THREE.Clock()
    let elapsed = 0
    let firstFrameShown = false
    let raf = 0

    const step = () => {
      raf = 0
      if (!running) return
      const delta = Math.min(clock.getDelta(), 0.05)
      elapsed += delta
      const now = performance.now()

      // automatic brush: strong during the intro, gentle when idle
      const intro = elapsed < 3.2
      const idle = now - lastInput > 2500
      if (intro || idle) {
        const t = elapsed * 0.55
        const ax = 0.5 + 0.3 * Math.sin(t * 0.83) + 0.1 * Math.sin(t * 2.1 + 1.3)
        const ay = 0.52 + 0.26 * Math.sin(t * 1.17 + 0.6) + 0.08 * Math.cos(t * 2.7)
        const k = 1 - Math.pow(0.02, delta)
        brush.x += (ax - brush.x) * k
        brush.y += (ay - brush.y) * k
        brush.energy = Math.max(brush.energy, intro ? 0.75 : 0.4)
      }

      const u = simMaterial.uniforms
      u.uPrev.value = read.texture
      u.uA.value.set(brush.px, brush.py)
      u.uB.value.set(brush.x, brush.y)
      u.uStrength.value = brush.energy * Math.min(1, delta * 60)
      u.uDecay.value = Math.pow(SETTINGS.fade, delta * 60)
      u.uTime.value = elapsed
      renderer.setRenderTarget(write)
      renderer.render(simScene, camera)
      renderer.setRenderTarget(null)
      ;[read, write] = [write, read]

      brush.px = brush.x
      brush.py = brush.y
      brush.energy *= Math.pow(0.82, delta * 60)

      displayMaterial.uniforms.uMask.value = read.texture
      displayMaterial.uniforms.uTime.value = elapsed
      renderer.render(displayScene, camera)

      if (photoLoaded && !firstFrameShown) {
        firstFrameShown = true
        setVisible(true)
        onReady?.()
      }
      raf = requestAnimationFrame(step)
    }
    function start() {
      if (!raf) {
        clock.getDelta()
        raf = requestAnimationFrame(step)
      }
    }
    start()

    return () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchstart', onTouchMove)
      read.dispose()
      write.dispose()
      photo.dispose()
      quad.dispose()
      simMaterial.dispose()
      displayMaterial.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onReady])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
