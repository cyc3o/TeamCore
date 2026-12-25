// A small neural network: two numbers in, one answer out, trained by gradient descent (Adam) on the dots it is shown.
const H = 12

export function brain(seed = 1) {
  let s = seed * 9301 + 49297
  const rand = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
  const total = H * 3 + H * (H + 1) + H + 1
  const w = Float64Array.from({ length: total }, () => (rand() - 0.5) * 1.6)
  const g = new Float64Array(total), m = new Float64Array(total), v = new Float64Array(total)
  const a = new Float64Array(H), b = new Float64Array(H), da = new Float64Array(H), db = new Float64Array(H)
  const two = H * 3, three = two + H * (H + 1)
  let t = 0

  function ask(x, y) {
    for (let i = 0; i < H; i++) a[i] = Math.tanh(w[i * 3] * x + w[i * 3 + 1] * y + w[i * 3 + 2])
    let out = w[three + H]
    for (let i = 0; i < H; i++) {
      const at = two + i * (H + 1)
      let sum = w[at + H]
      for (let j = 0; j < H; j++) sum += w[at + j] * a[j]
      b[i] = Math.tanh(sum); out += w[three + i] * b[i]
    }
    return 1 / (1 + Math.exp(-out))
  }

  // One look at every dot, then one small correction. Returns how far off it was and how many it got right.
  function learn(dots) {
    g.fill(0)
    let loss = 0, right = 0
    for (const { x, y, c } of dots) {
      const p = ask(x, y), off = p - c
      loss -= Math.log(Math.max(1e-9, c ? p : 1 - p)); right += (p > 0.5) === (c === 1)
      g[three + H] += off
      for (let i = 0; i < H; i++) { g[three + i] += off * b[i]; db[i] = off * w[three + i] * (1 - b[i] * b[i]) }
      da.fill(0)
      for (let i = 0; i < H; i++) {
        const at = two + i * (H + 1)
        for (let j = 0; j < H; j++) { g[at + j] += db[i] * a[j]; da[j] += db[i] * w[at + j] }
        g[at + H] += db[i]
      }
      for (let j = 0; j < H; j++) { const d = da[j] * (1 - a[j] * a[j]); g[j * 3] += d * x; g[j * 3 + 1] += d * y; g[j * 3 + 2] += d }
    }
    t++
    const n = dots.length, mt = 1 - 0.9 ** t, vt = 1 - 0.999 ** t
    for (let i = 0; i < total; i++) {
      const d = g[i] / n + w[i] * 0.0004
      m[i] = 0.9 * m[i] + 0.1 * d; v[i] = 0.999 * v[i] + 0.001 * d * d
      w[i] -= 0.012 * (m[i] / mt) / (Math.sqrt(v[i] / vt) + 1e-8)
    }
    return { loss: loss / n, right: right / n }
  }
  return { ask, learn }
}

const at = (n) => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v) }
// Three starting pictures: a ring around a crowd, two hooked arms, and four corners.
export const puzzles = [
  () => Array.from({ length: 54 }, (_, i) => { const c = i % 2, r = c ? 0.12 + at(i) * 0.26 : 0.68 + at(i) * 0.2, o = i * 2.399; return { x: Math.cos(o) * r * 1.15, y: Math.sin(o) * r, c } }),
  () => Array.from({ length: 56 }, (_, i) => { const c = i % 2, o = (i / 56) * Math.PI, n = () => (at(i + 7) - 0.5) * 0.16; return c ? { x: Math.cos(o) * 0.72 - 0.34, y: 0.22 - Math.sin(o) * 0.8 + n(), c } : { x: 0.38 - Math.cos(o) * 0.72, y: Math.sin(o) * 0.8 - 0.22 + n(), c } }),
  () => Array.from({ length: 56 }, (_, i) => { const q = i % 4, c = q === 0 || q === 3 ? 1 : 0; return { x: (q % 2 ? 1 : -1) * (0.18 + at(i) * 0.72), y: (q > 1 ? 1 : -1) * (0.18 + at(i + 50) * 0.66), c } }),
]
