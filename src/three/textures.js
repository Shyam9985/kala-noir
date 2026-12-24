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

/**
 * Running min or max of a line of `n` values (`pick` is Math.min or Math.max) over a
 * window of radius r. Uses block prefixes and suffixes, so the cost does not grow with r.
 */
function rankLine(read, write, n, r, pick, before, after) {
  const k = 2 * r + 1
  for (let i = 0; i < n; i++) before[i] = i % k === 0 ? read(i) : pick(before[i - 1], read(i))
  for (let i = n - 1; i >= 0; i--) after[i] = i === n - 1 || (i + 1) % k === 0 ? read(i) : pick(after[i + 1], read(i))
  for (let i = 0; i < n; i++) {
    const from = Math.max(0, i - r)
    const to = Math.min(n - 1, i + r)
    // the window either starts on a block, ends on the line's end, or spans two blocks
    write(i, from % k === 0 ? before[to] : to === n - 1 && Math.floor(from / k) === Math.floor(to / k) ? after[from] : pick(after[from], before[to]))
  }
}

/** Separable min/max filter over a square window of radius r (returns a new array) */
export function rankFilter(src, w, h, r, pick) {
  const tmp = new Float32Array(src.length)
  const out = new Float32Array(src.length)
  const before = new Float32Array(Math.max(w, h))
  const after = new Float32Array(Math.max(w, h))
  for (let y = 0; y < h; y++) {
    const row = y * w
    rankLine((i) => src[row + i], (i, v) => { tmp[row + i] = v }, w, r, pick, before, after)
  }
  for (let x = 0; x < w; x++) {
    rankLine((i) => tmp[i * w + x], (i, v) => { out[i * w + x] = v }, h, r, pick, before, after)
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
