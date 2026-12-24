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
