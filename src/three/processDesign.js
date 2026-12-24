import { rankFilter } from './imageFilters'

/**
 * Artwork for the "Our Process" story. Everything is derived from one real photo of a
 * tattoo done at the studio (a Lord Ganesha forearm piece):
 *
 *   - the forearm in the photo is "unrolled" into a flat sheet,
 *   - bare skin is rebuilt from it by smoothing the ink away,
 *   - the ink itself becomes the pencil drawing and the purple stencil.
 *
 * So the story ends on the real tattoo, on real skin. To use another photo, change
 * PHOTO below (the arm should be upright and facing the camera).
 */

export const SHEET = { width: 1.7, height: 2.4 } // size of the paper in 3D units
export const CANVAS = { width: 640, height: 904 } // same proportions, in pixels

export const PHOTO = {
  src: '/assets/images/tattoos/realism/realism-3.jpeg',
  width: 1200, // size the measurements below were taken at
  rows: [220, 1351], // photo rows spread over the full height of the sheet
  // outline of the forearm in the photo: [row, left edge, right edge]
  edges: [
    [150, 473, 750], [250, 464, 732], [300, 451, 726], [450, 457, 740], [600, 472, 735],
    [1000, 513, 723], [1200, 519, 726], [1300, 513, 726], [1360, 505, 728],
  ],
  tattoo: [400, 1300], // rows covered by the tattoo
}

const W = CANVAS.width
const H = CANVAS.height
const MEAN_WIDTH = 255 // average forearm width in the photo, in pixels

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Left and right edge of the forearm at a photo row */
function edgesAt(row) {
  const e = PHOTO.edges
  if (row <= e[0][0]) return [e[0][1], e[0][2]]
  for (let i = 1; i < e.length; i++) {
    if (row <= e[i][0]) {
      const t = (row - e[i - 1][0]) / (e[i][0] - e[i - 1][0])
      return [e[i - 1][1] + (e[i][1] - e[i - 1][1]) * t, e[i - 1][2] + (e[i][2] - e[i - 1][2]) * t]
    }
  }
  return [e[e.length - 1][1], e[e.length - 1][2]]
}

/** Relative width of the forearm, v = 0 at the top of the sheet, 1 at the bottom (wrist) */
export function armWidth(v) {
  const [left, right] = edgesAt(PHOTO.rows[0] + clamp01(v) * (PHOTO.rows[1] - PHOTO.rows[0]))
  return (right - left) / MEAN_WIDTH
}

// rows of the sheet covered by the tattoo, with a little margin
const span = PHOTO.rows[1] - PHOTO.rows[0]
const TOP = ((PHOTO.tattoo[0] - PHOTO.rows[0]) / span) * H - 20
const BOTTOM = ((PHOTO.tattoo[1] - PHOTO.rows[0]) / span) * H + 20
const FEATHER = 90

/** Numbers the sheet shader needs (see processMaterial.js), in canvas pixels */
export const WIPE = { top: TOP, bottom: BOTTOM, feather: FEATHER }

const makeCanvas = (w = W, h = H) => {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return canvas
}

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    // decode() keeps the JPEG decoding off the main thread where the browser supports it
    img.onload = () => (img.decode ? img.decode().then(() => resolve(img), () => resolve(img)) : resolve(img))
    img.onerror = reject
    img.src = src
  })

/** Soft copy of a canvas (shrunk and enlarged again) */
function blurred(source, factor) {
  const small = makeCanvas(Math.round(W / factor), Math.round(H / factor))
  small.getContext('2d').drawImage(source, 0, 0, small.width, small.height)
  const out = makeCanvas()
  const ctx = out.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(small, 0, 0, W, H)
  return out
}

/**
 * Loads the photo and builds the layers the story is made of, as three canvases:
 *   skin  - the bare arm
 *   photo - the finished tattoo
 *   masks - red: pencil drawing, green: loose first sketch, blue: purple stencil
 * The work is done in short slices so scrolling stays smooth while it runs.
 */
export async function createLayers() {
  const img = await loadImage(PHOTO.src)
  let sliceStart = performance.now()
  const breathe = async () => {
    if (performance.now() - sliceStart < 6) return
    await new Promise((resolve) => setTimeout(resolve, 0))
    sliceStart = performance.now()
  }
  // (sizes and pixel arrays are read once here: asking the image or canvas for them
  // inside the loops below is surprisingly slow)
  const iw = img.width
  const ih = img.height
  const scale = iw / PHOTO.width
  const source = makeCanvas(iw, ih)
  const sctx = source.getContext('2d', { willReadFrequently: true })
  sctx.drawImage(img, 0, 0)
  const src = sctx.getImageData(0, 0, iw, ih).data
  const sample = (x, y, c) => {
    const x0 = Math.min(iw - 2, Math.max(0, Math.floor(x)))
    const y0 = Math.min(ih - 2, Math.max(0, Math.floor(y)))
    const fx = clamp01(x - x0)
    const fy = clamp01(y - y0)
    const i = (y0 * iw + x0) * 4 + c
    const top = src[i] * (1 - fx) + src[i + 4] * fx
    const bottom = src[i + iw * 4] * (1 - fx) + src[i + iw * 4 + 4] * fx
    return top * (1 - fy) + bottom * fy
  }

  // 1. unroll the forearm: the sheet's width is the whole way round the arm, the photo
  //    shows the front half; the back half simply mirrors it (and is later cleared of ink)
  const across = new Float32Array(W) // position across the arm in the photo, 0..1
  const front = new Float32Array(W) // how much of the tattoo is kept in this column
  const drawn = new Float32Array(W) // same for the stencil, which stops short of the arm's edge
  const sketched = new Float32Array(W) // the pencil drawing fades out even earlier, like a vignette
  for (let x = 0; x < W; x++) {
    const theta = ((x + 0.5) / W) * Math.PI * 2 - Math.PI
    across[x] = (Math.sin(theta) + 1) / 2
    front[x] = smooth(0.03, 0.32, Math.cos(theta))
    drawn[x] = smooth(0.2, 0.55, Math.cos(theta))
    sketched[x] = smooth(0.2, 0.9, Math.cos(theta))
  }
  const unrolled = makeCanvas()
  const uctx = unrolled.getContext('2d', { willReadFrequently: true })
  const flat = uctx.createImageData(W, H)
  const flatPx = flat.data
  for (let y = 0; y < H; y++) {
    await breathe()
    const row = PHOTO.rows[0] + ((y + 0.5) / H) * span
    const [left, right] = edgesAt(row)
    for (let x = 0; x < W; x++) {
      const px = (left + across[x] * (right - left)) * scale
      const i = (y * W + x) * 4
      flatPx[i] = sample(px, row * scale, 0)
      flatPx[i + 1] = sample(px, row * scale, 1)
      flatPx[i + 2] = sample(px, row * scale, 2)
      flatPx[i + 3] = 255
    }
  }
  uctx.putImageData(flat, 0, 0)

  // 2. bare skin: at low resolution, a "closing" filter fills every dark mark with the
  //    lighter skin around it; enlarging the result again leaves smooth skin tones
  const lw = 160
  const lh = Math.round((lw * H) / W)
  const low = makeCanvas(lw, lh)
  const lctx = low.getContext('2d', { willReadFrequently: true })
  lctx.imageSmoothingQuality = 'high'
  lctx.drawImage(unrolled, 0, 0, lw, lh)
  const lowData = lctx.getImageData(0, 0, lw, lh)
  const lowPx = lowData.data
  for (let c = 0; c < 3; c++) {
    const channel = new Float32Array(lw * lh)
    for (let i = 0; i < channel.length; i++) channel[i] = lowPx[i * 4 + c]
    await breathe()
    const opened = rankFilter(channel, lw, lh, 26, Math.max)
    await breathe()
    const closed = rankFilter(opened, lw, lh, 26, Math.min)
    for (let i = 0; i < channel.length; i++) lowPx[i * 4 + c] = closed[i]
  }
  lctx.putImageData(lowData, 0, 0)
  const skin = blurred(blurred(low, W / lw), 14)
  const kctx = skin.getContext('2d', { willReadFrequently: true })
  const skinData = kctx.getImageData(0, 0, W, H)
  const bare = skinData.data

  // the filter keeps the brightest tones; pull it back to the brightness of the real skin
  const sum = [0, 0, 0, 0, 0, 0]
  for (let i = 0; i < W * H; i += 7) {
    const lumSkin = bare[i * 4] + bare[i * 4 + 1] + bare[i * 4 + 2]
    const lumReal = flatPx[i * 4] + flatPx[i * 4 + 1] + flatPx[i * 4 + 2]
    if (lumReal > lumSkin * 0.88) {
      for (let c = 0; c < 3; c++) {
        sum[c] += flatPx[i * 4 + c]
        sum[c + 3] += bare[i * 4 + c]
      }
    }
  }
  const gain = [0, 1, 2].map((c) => (sum[c + 3] > 0 ? Math.min(1, sum[c] / sum[c + 3]) : 1))

  // 3. the layers
  const photo = makeCanvas()
  const masks = makeCanvas()
  const pencil = makeCanvas() // the drawing in grey, only used to blur it into the loose sketch
  const photoData = uctx.createImageData(W, H)
  const maskData = uctx.createImageData(W, H)
  const pencilData = uctx.createImageData(W, H)
  const photoPx = photoData.data
  const maskPx = maskData.data
  const pencilPx = pencilData.data
  for (let y = 0; y < H; y++) {
    await breathe()
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4
      const grain = 1 + (Math.random() - 0.5) * 0.035 // fine skin texture
      let lumSkin = 0
      let lumReal = 0
      for (let c = 0; c < 3; c++) {
        const s = bare[i + c] * gain[c]
        bare[i + c] = s * grain
        lumSkin += s
        lumReal += flatPx[i + c]
        photoPx[i + c] = s + (flatPx[i + c] - s) * front[x]
      }
      photoPx[i + 3] = 255
      // ink = how much darker the photo is than the bare skin
      const dark = clamp01(((lumSkin - lumReal) / Math.max(1, lumSkin) - 0.15) / 0.45)
      const ink = dark * drawn[x]
      // light background shading is left out of the drawing so it does not read as a grey box
      const lead = Math.pow(smooth(0.08, 0.9, dark), 0.9) * sketched[x] * 235
      maskPx[i] = lead
      maskPx[i + 3] = 255
      pencilPx[i] = lead
      pencilPx[i + 1] = lead
      pencilPx[i + 2] = lead
      pencilPx[i + 3] = 255
      // the stencil is line work: the outlines of the design plus its darkest areas
      let outline = 0
      if (x > 0 && x < W - 1 && y > 0 && y < H - 1) {
        const lum = (j) => flatPx[j] + flatPx[j + 1] + flatPx[j + 2]
        const dx = lum(i + 4) - lum(i - 4)
        const dy = lum(i + W * 4) - lum(i - W * 4)
        outline = Math.sqrt(dx * dx + dy * dy) / 765
      }
      maskPx[i + 2] = Math.min(1, smooth(0.05, 0.2, outline) * 0.85 + smooth(0.6, 0.95, ink) * 0.4) * drawn[x] * 230
    }
  }
  kctx.putImageData(skinData, 0, 0)
  photo.getContext('2d').putImageData(photoData, 0, 0)

  // the loose first sketch is the same drawing, blurred
  await breathe()
  pencil.getContext('2d').putImageData(pencilData, 0, 0)
  const sketch = blurred(pencil, 7).getContext('2d').getImageData(0, 0, W, H).data
  for (let i = 0; i < W * H * 4; i += 4) maskPx[i + 1] = sketch[i]
  masks.getContext('2d').putImageData(maskData, 0, 0)

  return { skin, photo, masks }
}

/** The blank sheet of paper with the studio letterhead */
export function drawPaper(ctx) {
  ctx.globalAlpha = 1
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, W, H)
  ctx.globalAlpha = 0.7
  ctx.fillStyle = '#9a8246'
  ctx.textAlign = 'center'
  ctx.font = '600 26px Cinzel, Georgia, serif'
  ctx.fillText('KALANOIR', W / 2, 62)
  ctx.fillRect(W / 2 - 70, 76, 140, 1.5)
  ctx.globalAlpha = 1
}

/**
 * Where the tool is while a drawing or the tattoo is `amount` (0..1) done: it works from
 * the top down, and `sweep` (an angle that keeps growing) moves it from side to side,
 * `reach` pixels either way around `centre`. Writes canvas pixels into `out`.
 */
export function toolTip(amount, sweep, out, reach = 86, centre = W / 2) {
  const edge = TOP + amount * (H - TOP + FEATHER)
  out[0] = centre + Math.sin(sweep) * reach
  out[1] = Math.min(BOTTOM, edge - FEATHER * 0.5)
  return out
}
