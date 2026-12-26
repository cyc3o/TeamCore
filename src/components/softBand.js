// The part of soft.js that fills in dots. It runs in workers, each drawing its own band of the picture, and knows nothing of three.js:
// it gets the shapes once, and then one table of numbers per picture (soft.js, STRIDE numbers for each piece).
// It works out this site's own paints (techStage.js, studio.js) at the corners of each triangle and blends between them.

export const STRIDE = 60
let P, Q, a0, a1, a2, a3, shine, bad0
const ease = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const unit = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
const lamp = (x, y) => ease(0.5, 0.9, y) * ease(0.8, 0.4, Math.abs(x)) + ease(0.3, 0.1, Math.abs(x + 0.66)) * ease(0.75, 0.3, Math.abs(y - 0.05)) * 0.8
const L = 1 / Math.hypot(0.35, 0.8, 0.55), S = 1 / Math.hypot(0.8, 0.45, 0.3)

const S3 = [0, 0, 0]
const studio = (x, y, z) => {
  const k = y * 0.5 + 0.5, a = ease(0.62, 0.82, y) * ease(0.75, 0.45, Math.abs(x)), b = ease(0.3, 0.1, Math.abs(x + 0.66)) * ease(0.75, 0.3, Math.abs(y - 0.05)) * 0.9
  const c = ease(0.5, 0.95, (x * 0.8 - y * 0.45 + z * 0.3) * S) * 0.8
  S3[0] = 0.3 + 0.32 * k + a * 0.92 + b * 0.6 + c * 0.55; S3[1] = 0.36 + 0.36 * k + a * 0.96 + b * 0.72 + c * 0.3; S3[2] = 0.66 + 0.32 * k + a + b + c
}
const O = [0, 0, 0, 0] // the colour being worked out: red, green, blue, cover
const warn = (bad, m = 1) => { if (bad * m > 0) { const w = O[0] * 0.45 + O[1] * 0.45 + O[2] * 0.3, k = bad * m; O[0] += (w * 1.45 - O[0]) * k; O[1] += (w * 0.3 - O[1]) * k; O[2] += (w * 0.36 - O[2]) * k } }

// Each paint gets the direction of the surface (N), of the eye (V), the height on the object, and its uniforms.
const paints = Object.values({
  solid(nx, ny, nz, vx, vy, vz, h) {
    const nv = nx * vx + ny * vy + nz * vz, rx = 2 * nv * nx - vx, ry = 2 * nv * ny - vy, p = P, m = a0, glow = Math.min(0.85, shine * 0.5)
    const d = (ny * 0.8 - nx * 0.35 + nz * 0.55) * L * 0.5 + 0.5, f = (1 - unit(nv)) ** 3, k = ease(0.12, 0.8, d + (ry * 0.5 + 0.5 - d) * m * 0.7), w = Math.min(p.r, p.g, p.b)
    const up = Math.min(0.9, lamp(rx, ry) * (0.3 + 0.32 * m) + f * 0.14)
    for (let i = 0; i < 3; i++) { const c = i ? (i > 1 ? p.b : p.g) : p.r, deep = (c * c * 0.5 + c * 0.22) * (1 + w * (i ? (i > 1 ? 0.3 : -0.07) : -0.18)); let o = deep + (c - deep) * k; o += (1 - o) * up; O[i] = o + (Math.min(1, c * 1.2 + 0.1) - o) * glow }
    O[3] = 1
  },
  glass(nx, ny, nz, vx, vy, vz, h) {
    const back = a0 > 0.5; if (back) { nx = -nx; ny = -ny; nz = -nz }
    const nv = nx * vx + ny * vy + nz * vz, f = (1 - unit(nv)) ** 2.4, k = unit(h / a1 + 0.5), a = Math.min(1, (back ? 0.26 + f * 0.3 : 0.2 + f * 0.5) + shine * (0.16 + f * 0.2))
    const l = lamp(2 * nv * nx - vx, 2 * nv * ny - vy) * 0.5, p = P, q = Q
    const r = p.r + (q.r - p.r) * k, g = p.g + (q.g - p.g) * k, b = p.b + (q.b - p.b) * k
    O[0] = (r + (1 - r) * l) * a; O[1] = (g + (1 - g) * l) * a; O[2] = (b + (1 - b) * l) * a; O[3] = a
  },
  light(nx, ny, nz, vx, vy, vz, h) {
    const s = a0, a = 1 + ((s ? unit(nx * vx + ny * vy + nz * vz) ** 2.2 : 1) - 1) * s, p = P
    O[0] = p.r * a; O[1] = p.g * a; O[2] = p.b * a; O[3] = a * 0.96
  },
  flow(nx, ny, nz, vx, vy, vz, h) {
    const at = h * a1 - a0, d = at - Math.floor(at), a = Math.min(1, a2 + ease(1 - a3, 1, d) * 1.2 + shine), p = P
    O[0] = p.r * a; O[1] = p.g * a; O[2] = p.b * a; O[3] = a
  },
  studioSolid(nx, ny, nz, vx, vy, vz, h) {
    const nv = nx * vx + ny * vy + nz * vz, p = P, m = a0, br = a1, bad = bad0, gl = shine * (0.35 + 0.4 * m)
    studio(2 * nv * nx - vx, 2 * nv * ny - vy, 2 * nv * nz - vz)
    const d = unit((ny * 0.8 - nx * 0.35 + nz * 0.55) * L), f = (1 - unit(nv)) ** 3
    for (let i = 0; i < 3; i++) { const c = i ? (i > 1 ? p.b : p.g) : p.r, s = S3[i], x = c * (0.42 + d * 0.62) + s * 0.22; let o = x + (c * (s * 1.15 + 0.1) + f * 0.25 - x) * m; o += (c * (0.86 + d * 0.2) - o) * br; o += (c + ((i ? (i > 1 ? 1 : 0.5) : 0.35) - c) * m) * gl
      O[i] = o * (1 + ((i ? (i > 1 ? 0.84 + 0.1 * br : 0.82 + 0.11 * br) : 1.05 - 0.05 * br) - 1) * bad * (1 - m)) }
    O[3] = 1; warn(bad, m)
  },
  studioGlass(nx, ny, nz, vx, vy, vz, h) {
    const back = a0 > 0.5; if (back) { nx = -nx; ny = -ny; nz = -nz }
    const nv = nx * vx + ny * vy + nz * vz, f = (1 - unit(nv)) ** 2.4, k = unit(h / a1 + 0.5), p = P, q = Q, gl = shine
    studio(2 * nv * nx - vx, 2 * nv * ny - vy, 2 * nv * nz - vz)
    const a = back ? 0.3 + f * 0.3 : 0.16 + f * 0.5, more = a2 * (back ? 0.34 : 0.1), t = (back ? a * 0.95 : a * 0.8) + more, s = back ? 0.05 : a * 0.34, g = gl * (0.1 + f * 0.3)
    O[0] = (p.r + (q.r - p.r) * k) * t + S3[0] * s + q.r * g; O[1] = (p.g + (q.g - p.g) * k) * t + S3[1] * s + q.g * g; O[2] = (p.b + (q.b - p.b) * k) * t + S3[2] * s + q.b * g
    O[3] = a + more + gl * (0.12 + f * 0.2); warn(bad0)
  },
})

let room = 0, X, Y, Z, R, G, B, A, mark, turn = 0
const grow = (n) => { if (n <= room) return; room = Math.max(n, room * 2, 4096); [X, Y, Z, R, G, B, A] = Array.from({ length: 7 }, () => new Float32Array(room)); mark = new Uint32Array(room); turn = 0 }

export default class Band {
  shapes = new Map(); size = 0; box = null
  // Draws rows y0 to y1 of a picture w across and h high; gives back the part that has something on it.
  draw({ w, h, y0, y1, table, shapes }) {
    for (const [id, shape] of shapes) this.shapes.set(id, shape)
    const need = w * (y1 - y0)
    if (need > this.size) { this.size = need; this.px = new Uint8ClampedArray(need * 4); this.dots = new Uint32Array(this.px.buffer); this.deep = new Float32Array(need).fill(9) }
    else { this.dots.fill(0, 0, need); this.deep.fill(9, 0, need) }
    this.box = [w, y1, 0, y0]
    for (let o = 0; o < table.length; o += STRIDE) this.mesh(table, o, w, h, y0, y1)
    const [l, t, r, b] = this.box
    if (r <= l || b <= t) return null
    const { px, dots } = this, bw = r - l, out = new Uint8ClampedArray(bw * (b - t) * 4), whole = new Uint32Array(out.buffer)
    for (let y = t, n = 0; y < b; y++) for (let i = (y - y0) * w + l, e = i + bw; i < e; i++, n++) {
      const v = dots[i], a = v >>> 24
      if (!a) continue
      if (a === 255) { whole[n] = v; continue }
      const j = i * 4, m = n * 4, k = 255 / a; out[m] = px[j] * k; out[m + 1] = px[j + 1] * k; out[m + 2] = px[j + 2] * k; out[m + 3] = a
    }
    return { x: l, y: t, w: bw, h: b - t, out }
  }
  mesh(T, o, w, h, y0, y1) {
    const { pos, nor, uv, idx } = this.shapes.get(T[o]), n = pos.length / 3, mv = T.subarray(o + 4, o + 20), p = T.subarray(o + 20, o + 36), nm = T.subarray(o + 36, o + 45)
    grow(n)
    let lx = 1e9, ly = 1e9, hx = -1e9, hy = -1e9
    for (let i = 0, j = 0; i < n; i++, j += 3) {
      const x = pos[j], y = pos[j + 1], z = pos[j + 2], k = 1 / (p[3] * x + p[7] * y + p[11] * z + p[15])
      const sx = X[i] = ((p[0] * x + p[4] * y + p[8] * z + p[12]) * k * 0.5 + 0.5) * w, sy = Y[i] = (0.5 - (p[1] * x + p[5] * y + p[9] * z + p[13]) * k * 0.5) * h
      Z[i] = (p[2] * x + p[6] * y + p[10] * z + p[14]) * k
      if (sx < lx) lx = sx; if (sx > hx) hx = sx; if (sy < ly) ly = sy; if (sy > hy) hy = sy
    }
    if (!(hx > 0 && hy > y0 && lx < w && ly < y1)) return
    const b = this.box; b[0] = Math.max(0, Math.min(b[0], Math.floor(lx))); b[1] = Math.max(y0, Math.min(b[1], Math.floor(ly))); b[2] = Math.min(w, Math.max(b[2], Math.ceil(hx) + 1)); b[3] = Math.min(y1, Math.max(b[3], Math.ceil(hy) + 1))
    const flow = T[o + 1] === 3, paint = paints[T[o + 1]], back = T[o + 2], keep = T[o + 3], dim = T[o + 45], { px, deep } = this, me = ++turn
    shine = T[o + 46]; bad0 = T[o + 47]; P = { r: T[o + 48], g: T[o + 49], b: T[o + 50] }; Q = { r: T[o + 51], g: T[o + 52], b: T[o + 53] }; a0 = T[o + 54]; a1 = T[o + 55]; a2 = T[o + 56]; a3 = T[o + 57]
    const shade = (i) => {
      mark[i] = me
      const j = i * 3, x = pos[j], y = pos[j + 1], z = pos[j + 2]
      if (flow) paint(0, 0, 1, 0, 0, 1, uv[i * 2])
      else {
        const vx = -(mv[0] * x + mv[4] * y + mv[8] * z + mv[12]), vy = -(mv[1] * x + mv[5] * y + mv[9] * z + mv[13]), vz = -(mv[2] * x + mv[6] * y + mv[10] * z + mv[14]), q = 1 / Math.sqrt(vx * vx + vy * vy + vz * vz)
        const a = nor[j], c = nor[j + 1], d = nor[j + 2], nx = nm[0] * a + nm[3] * c + nm[6] * d, ny = nm[1] * a + nm[4] * c + nm[7] * d, nz = nm[2] * a + nm[5] * c + nm[8] * d, s = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1)
        paint(nx * s, ny * s, nz * s, vx * q, vy * q, vz * q, y)
      }
      R[i] = O[0] * dim * 255; G[i] = O[1] * dim * 255; B[i] = O[2] * dim * 255; A[i] = Math.min(1, O[3] * dim)
    }
    const count = idx ? idx.length : n
    for (let t = 0; t < count; t += 3) {
      let i = t, j = t + 1, k = t + 2; if (idx) { i = idx[i]; j = idx[j]; k = idx[k] }
      const ax = X[i], ay = Y[i], bx = X[j], by = Y[j], cx = X[k], cy = Y[k], area = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
      if (back ? area <= 0 : area >= 0) continue // turned away
      const top = Math.max(y0, Math.ceil(Math.min(ay, by, cy) - 0.5)), low = Math.min(y1 - 1, Math.ceil(Math.max(ay, by, cy) - 0.5) - 1)
      if (top > low) continue
      const left = Math.min(ax, bx, cx), right = Math.max(ax, bx, cx)
      if (right < 0 || left > w) continue
      if (mark[i] !== me) shade(i); if (mark[j] !== me) shade(j); if (mark[k] !== me) shade(k)
      const q = 1 / area, e1x = (cy - ay) * q, e1y = -(cx - ax) * q, e2x = -(by - ay) * q, e2y = (bx - ax) * q
      const ri = R[i], gi = G[i], bi = B[i], ai = A[i], zi = Z[i], r1 = R[j] - ri, r2 = R[k] - ri, g1 = G[j] - gi, g2 = G[k] - gi, b1 = B[j] - bi, b2 = B[k] - bi, a1 = A[j] - ai, a2 = A[k] - ai, z1 = Z[j] - zi, z2 = Z[k] - zi
      const rx = r1 * e1x + r2 * e2x, gx = g1 * e1x + g2 * e2x, bbx = b1 * e1x + b2 * e2x, aax = a1 * e1x + a2 * e2x, zx = z1 * e1x + z2 * e2x
      const full = ai + Math.min(0, a1, a2) > 0.995
      for (let y = top; y <= low; y++) {
        const yc = y + 0.5
        let xa = 1e9, xb = -1e9, x
        if ((ay <= yc) !== (by <= yc)) { x = ax + ((yc - ay) * (bx - ax)) / (by - ay); if (x < xa) xa = x; if (x > xb) xb = x }
        if ((by <= yc) !== (cy <= yc)) { x = bx + ((yc - by) * (cx - bx)) / (cy - by); if (x < xa) xa = x; if (x > xb) xb = x }
        if ((cy <= yc) !== (ay <= yc)) { x = cx + ((yc - cy) * (ax - cx)) / (ay - cy); if (x < xa) xa = x; if (x > xb) xb = x }
        const from = Math.max(0, Math.ceil(xa - 0.5)), to = Math.min(w, Math.ceil(xb - 0.5))
        if (from >= to) continue
        const dx = from + 0.5 - ax, dy = yc - ay, s1 = dx * e1x + dy * e1y, s2 = dx * e2x + dy * e2y
        let r = ri + r1 * s1 + r2 * s2, g = gi + g1 * s1 + g2 * s2, bb = bi + b1 * s1 + b2 * s2, a = ai + a1 * s1 + a2 * s2, z = zi + z1 * s1 + z2 * s2
        for (let d = (y - y0) * w + from, o4 = d * 4, end = (y - y0) * w + to; d < end; d++, o4 += 4) {
          if (z <= deep[d]) {
            if (full) { px[o4] = r; px[o4 + 1] = g; px[o4 + 2] = bb; px[o4 + 3] = 255 }
            else { const s = 1 - a; px[o4] = r + px[o4] * s; px[o4 + 1] = g + px[o4 + 1] * s; px[o4 + 2] = bb + px[o4 + 2] * s; px[o4 + 3] = a * 255 + px[o4 + 3] * s }
            if (keep) deep[d] = z
          }
          r += rx; g += gx; bb += bbx; a += aax; z += zx
        }
      }
    }
  }
}
