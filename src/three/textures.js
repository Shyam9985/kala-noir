import * as THREE from 'three'

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })

const toTexture = (canvas) => {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

/** Separable min/max filter over a square window of radius r (in place on a copy) */
export function rankFilter(src, w, h, r, pick) {
  const tmp = new Float32Array(src.length)
  const out = new Float32Array(src.length)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = src[y * w + x]
      for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) v = pick(v, src[y * w + k])
      tmp[y * w + x] = v
    }
  }
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      let v = tmp[y * w + x]
      for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) v = pick(v, tmp[k * w + x])
      out[y * w + x] = v
    }
  }
  return out
}

/**
 * Converts a tattoo photo into an "ink only" texture for the arm preview.
 *
 * Ink is found by local contrast (a morphological "black-hat" filter): dark
 * marks that are small compared to their surroundings. Large smooth dark
 * areas - shadows along the arm, grey walls, clothing - are ignored.
 * The result also fades towards the photo edges, since tattoos are usually
 * centred and edges tend to hold watermarks or background.
 * This is an approximation - it works best for black & grey work.
 */
export async function createInkTexture(src) {
  const img = await loadImage(src)
  const maxSide = 1024
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
  const w = Math.round(img.width * scale)
  const h = Math.round(img.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const data = ctx.getImageData(0, 0, w, h)
  const px = data.data

  // ink mask is computed at a lower resolution to keep it fast
  const ms = Math.min(1, 384 / Math.max(w, h))
  const mw = Math.max(1, Math.round(w * ms))
  const mh = Math.max(1, Math.round(h * ms))
  const small = document.createElement('canvas')
  small.width = mw
  small.height = mh
  const sctx = small.getContext('2d', { willReadFrequently: true })
  sctx.drawImage(canvas, 0, 0, mw, mh)
  const sp = sctx.getImageData(0, 0, mw, mh).data
  const lum = new Float32Array(mw * mh)
  for (let i = 0; i < lum.length; i++) {
    lum[i] = (0.299 * sp[i * 4] + 0.587 * sp[i * 4 + 1] + 0.114 * sp[i * 4 + 2]) / 255
  }

  // closing = dilate (max) then erode (min): fills in dark details narrower than the window
  const r = Math.max(4, Math.round(Math.max(mw, mh) * 0.06))
  const closed = rankFilter(rankFilter(lum, mw, mh, r, Math.max), mw, mh, r, Math.min)
  const mask = new Float32Array(mw * mh)
  for (let i = 0; i < mask.length; i++) {
    const depth = closed[i] - lum[i] // how much darker than its surroundings
    mask[i] = Math.min(1, Math.max(0, (depth - 0.05) / 0.16))
  }

  const sampleMask = (x, y) => {
    const sx = Math.min(mw - 1, Math.max(0, x * ms))
    const sy = Math.min(mh - 1, Math.max(0, y * ms))
    const x0 = Math.floor(sx), y0 = Math.floor(sy)
    const x1 = Math.min(mw - 1, x0 + 1), y1 = Math.min(mh - 1, y0 + 1)
    const fx = sx - x0, fy = sy - y0
    const top = mask[y0 * mw + x0] * (1 - fx) + mask[y0 * mw + x1] * fx
    const bottom = mask[y1 * mw + x0] * (1 - fx) + mask[y1 * mw + x1] * fx
    return top * (1 - fy) + bottom * fy
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      let alpha = sampleMask(x, y)

      // elliptical fade: full strength in the middle, gone at the edges
      const dx = (x / w - 0.5) / 0.5
      const dy = (y / h - 0.5) / 0.5
      alpha *= Math.min(1, Math.max(0, (1 - Math.sqrt(dx * dx + dy * dy)) / 0.3))

      // ink drawn as a deep tone of the original colour
      px[i] *= 0.4
      px[i + 1] *= 0.4
      px[i + 2] *= 0.4
      px[i + 3] = Math.round(alpha * 255)
    }
  }
  ctx.putImageData(data, 0, 0)

  const texture = toTexture(canvas)
  texture.userData.aspect = w / h
  return texture
}
