import { useEffect, useRef } from 'react'
import { still, useSeen } from '../../../components/useSeen.js'
import './texelvane.css'

// A vase on a turntable, drawn pixel by pixel on a plain canvas. It is round, so its outline never changes: where each pixel lies on the surface
// is worked out once, and a frame only looks up which bit of surface has turned to that place, how it is carved and what has been painted on it.
// All lengths are in units of the 620 by 540 stage.
const TAU = Math.PI * 2, W = 330, H = 440, TOP = 26, TILT = 0.2, TALL = 400
const REPEAT = 12, U = 256, V = 1024, ROUND = REPEAT * U // the carving repeats twelve times round the vase
const MU = 768, MV = 512 // the paint, once round
const FINE = 480 // steps a slope is kept in
const MAT = 512, REACH = 1.4 // light by the direction a surface faces
const CENTRE = { x: 236, y: 38 } // the canvas' left top corner is CENTRE.x - W / 2, CENTRE.y

// Half the width of the vase from the lip down to the foot.
const outline = [[0, 58], [7, 61], [16, 55], [44, 43], [74, 47], [104, 80], [140, 122], [186, 146], [226, 142], [276, 112], [326, 78], [362, 66], [380, 70], [390, 79], [400, 76]]
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const radius = (y) => {
  let i = 1
  while (i < outline.length - 2 && outline[i + 1][0] < y) i++
  if (y < outline[1][0]) i = 0
  const p = (n) => outline[Math.min(outline.length - 1, Math.max(0, n))], [x0, y0] = p(i - 1), [x1, y1] = p(i), [x2, y2] = p(i + 1), [x3, y3] = p(i + 2)
  const d = x2 - x1, t = (y - x1) / d, m1 = i ? ((y2 - y0) / (x2 - x0)) * d : y2 - y1, m2 = x3 > x2 ? ((y3 - y1) / (x3 - x1)) * d : y2 - y1
  return y1 * (2 * t ** 3 - 3 * t ** 2 + 1) + m1 * (t ** 3 - 2 * t ** 2 + t) + y2 * (3 * t ** 2 - 2 * t ** 3) + m2 * (t ** 3 - t ** 2)
}

// The carving: rings, a row of petals on the shoulder, flutes that run down to the foot. A bit of it is one number: its two slopes, then where each glaze gives way to its second material.
function carve() {
  const h = new Float32Array(U * V), out = new Int32Array(U * V), WA = new Uint8Array(U * V), WB = new Uint8Array(U * V)
  const ring = (y, at, w) => Math.exp(-(((y - at) / w) ** 2))
  for (let j = 0; j < V; j++) {
    const y = (j / V) * TALL, r = radius(y), arc = (r * TAU) / REPEAT
    const rings = 3 * ring(y, 82, 4) + 2.4 * ring(y, 158, 3) + 2.4 * ring(y, 208, 3) + 3 * ring(y, 366, 4)
    const flute = smooth(210, 268, y) * (1 - smooth(338, 358, y)), k = (y - 92) / 60
    for (let i = 0; i < U; i++) {
      const u = i / U - 0.5, o = j * U + i
      // a petal: its half width in units of the surface, wide at the shoulder and pointed above
      const half = k > 0 && k < 1 ? arc * 0.43 * Math.sin(Math.PI * k ** 0.72) ** 0.8 : -9, inside = half - Math.abs(u) * arc
      const vein = Math.exp(-((u * arc) ** 2) / 3) * smooth(0, 10, inside)
      const bead = Math.hypot((Math.abs(u) - 0.25) * arc, y - 183), dome = Math.sqrt(Math.max(0, 1 - (bead / 13) ** 2))
      h[o] = rings + 4.6 * smooth(-1, 9, inside) - 1.8 * vein + 6 * dome + flute * 6.5 * Math.sqrt(Math.max(0, 1 - (u / 0.5) ** 2 * 0.98))
      const line = Math.max(smooth(3.6, 1.6, Math.abs(y - 82)), smooth(3.6, 1.6, Math.abs(y - 158)), smooth(3.6, 1.6, Math.abs(y - 208)), smooth(4.2, 2.8, Math.abs(y - 366)), smooth(9, 7.6, y))
      WA[o] = 255 * Math.max(line, smooth(-1, 1, inside), smooth(13.2, 11.4, bead))
      WB[o] = 255 * Math.max(line, smooth(13.2, 11.4, bead), smooth(-1, 0.9, inside) * smooth(4.4, 2.6, inside), smooth(0.485, 0.47, Math.abs(u)) < 0.5 ? flute : 0)
    }
  }
  const lim = (v) => Math.max(-0.26, Math.min(0.26, v))
  for (let j = 0; j < V; j++) {
    const du = (radius((j / V) * TALL) * TAU) / ROUND, dv = TALL / V, up = Math.max(0, j - 1), dn = Math.min(V - 1, j + 1)
    for (let i = 0; i < U; i++) {
      const su = lim((-0.42 * (h[j * U + ((i + 2) & 255)] - h[j * U + ((i - 2) & 255)])) / (4 * du))
      const sv = lim((-0.42 * (h[dn * U + i] - h[up * U + i])) / (2 * dv)), o = j * U + i
      out[o] = (Math.round(su * FINE) << 24) | ((Math.round(sv * FINE) & 255) << 16) | (WA[o] << 8) | WB[o]
    }
  }
  return out
}

// One material under the studio's lights: a window high on the left, a tall soft box on the right, sky above and the warm table below.
const materials = {
  clay: { base: [214, 198, 188], gloss: 0.05, blur: 0.5 }, coral: { base: [240, 84, 46], gloss: 0.8, blur: 0.05 }, gold: { base: [255, 190, 84], gloss: 1, blur: 0.16, metal: true },
  violet: { base: [88, 58, 206], gloss: 0.8, blur: 0.05 }, pearl: { base: [255, 226, 214], gloss: 0.55, blur: 0.12 },
}
function light({ base, gloss, blur, metal }) {
  const out = new Int32Array(MAT * MAT), box = (v, c, half) => smooth(half + blur, half - blur, Math.abs(v - c))
  for (let j = 0; j < MAT; j++) for (let i = 0; i < MAT; i++) {
    let x = ((i / MAT) * 2 - 1) * REACH, y = -((j / MAT) * 2 - 1) * REACH
    const l = Math.hypot(x, y); if (l > 0.998) { x *= 0.998 / l; y *= 0.998 / l }
    const z = Math.sqrt(1 - x * x - y * y), key = Math.max(0, x * -0.52 + y * 0.56 + z * 0.645), side = Math.max(0, x * 0.93 + y * 0.1 + z * 0.35), sky = 0.5 + 0.5 * y
    const rx = 2 * z * x, ry = 2 * z * y, rz = 2 * z * z - 1, edge = 0.05 + 0.95 * (1 - z) ** 5
    // what the surface mirrors: two lamps over a room that is bright above and dim below
    const lamp = rz > -0.75 ? 1.5 * box(rx, -0.56, 0.17) * box(ry, 0.5, 0.24) + 0.75 * box(rx, 0.83, 0.07) * box(ry, 0.12, 0.5) : 0, room = 0.3 + 0.5 * smooth(-0.25, 0.75, ry)
    const c = [0, 1, 2].map((n) => {
      const tone = [[0.94, 0.95, 1.08][n], [1.05, 0.93, 0.86][n]], amb = tone[1] * 0.52 * (1 - sky) + tone[0] * 0.44 * sky
      const lit = amb + key * [0.72, 0.69, 0.66][n] + side ** 3 * [0.16, 0.12, 0.24][n]
      if (metal) return base[n] * (0.24 * lit + 0.16 + 0.62 * room * tone[0] + 0.7 * lamp * gloss + 0.25 * edge)
      return base[n] * lit + 255 * gloss * (lamp * (0.42 + edge) + room * tone[0] * edge * 0.75)
    })
    const [r, g, b] = c.map((v) => 255 * (1 - Math.exp(-((v / 255) ** 1.35) * 1.75)) / (1 - Math.exp(-1.75)))
    out[j * MAT + i] = (255 << 24) | (Math.min(255, b) << 16) | (Math.min(255, g) << 8) | Math.min(255, r)
  }
  return out
}
const mix = (a, b, t) => {
  const s = 256 - t
  return (((Math.imul(a & 0xff00ff, s) + Math.imul(b & 0xff00ff, t)) >>> 8) & 0xff00ff) | ((Math.imul((a >>> 8) & 0xff, s) + Math.imul((b >>> 8) & 0xff, t)) & 0xff00)
}

// Where every pixel lies on the surface. Each column is walked from the lip to the foot and keeps what is nearest to the eye.
function lay(scale) {
  const w = Math.round(W * scale), h = Math.round(H * scale), n = w * h, C = Math.cos(TILT), S = Math.sin(TILT)
  const near = new Float32Array(n).fill(-1e9), G = new Float32Array(n * 6), at = new Uint16Array(n), row = new Uint16Array(n), dim = new Uint16Array(n), fixed = new Int32Array(n), cover = new Uint8Array(n)
  const steps = Math.round(TALL * scale * 2), rs = Array.from({ length: steps + 1 }, (_, i) => radius((i / steps) * TALL)), k = MAT / 2 / REACH
  // the way a pixel faces, and the two directions along the surface there, already in steps of the light table; pr and py say how the wall slopes
  const face = (o, X, z, r, pr, py) => {
    const sn = X / r, cs = z / r
    G.set([k * -py * sn + MAT / 2, -k * (pr * C + py * cs * S) + MAT / 2, (k * cs) / FINE, (-k * sn * S) / FINE, (k * pr * sn) / FINE, (-k * (py * C - pr * cs * S)) / FINE], o * 6)
    at[o] = Math.round((Math.atan2(X, z) / TAU + 1) * ROUND) % ROUND
  }
  for (let x = 0; x < w; x++) {
    const X = (x + 0.5) / scale - W / 2
    // the flat top of the lip, behind and in front of the opening
    for (const half of [-1, 1]) if (Math.abs(X) < rs[0]) {
      const a = Math.sqrt(rs[0] ** 2 - X * X), b = Math.abs(X) < rs[0] - 5 ? Math.sqrt((rs[0] - 5) ** 2 - X * X) : 0, ends = [TOP + half * a * S, TOP + half * b * S].map((v) => v * scale)
      for (let py = Math.floor(Math.min(...ends)); py <= Math.max(...ends); py++) { const o = py * w + x; near[o] = half * b * C - 1; face(o, X, half * (a + b) / 2, rs[0], 0.96, -0.28); row[o] = 4; dim[o] = 256 }
    }
    for (const inner of [false, true]) {
      let before = null
      for (let i = 0; i <= (inner ? steps / 5 : steps); i++) {
        const y = (i / steps) * TALL, r = rs[i] - (inner ? 5 : 0)
        if (r <= Math.abs(X)) { before = null; continue }
        const z = Math.sqrt(r * r - X * X) * (inner ? -1 : 1), Y = (TOP + y * C + z * S) * scale, deep = z * C - y * S
        if (before !== null) for (let py = Math.ceil(Math.min(before, Y) - 0.5); py < Math.max(before, Y) - 0.5; py++) {
          const o = py * w + x
          if (py < 0 || py >= h || near[o] > deep) continue
          near[o] = deep
          if (inner) { const v = 0.3 + 0.5 * smooth(70, 0, y) * (0.7 + (0.3 * X) / r); fixed[o] = (255 << 24) | ((124 * v) << 16) | ((112 * v) << 8) | (142 * v); continue }
          fixed[o] = 0
          const dr = (rs[Math.min(steps, i + 1)] - rs[Math.max(0, i - 1)]) / ((2 * TALL) / steps), len = Math.hypot(dr, 1), pr = dr / len
          face(o, X, z, r, pr, -1 / len); row[o] = Math.min(V - 1, (y / TALL) * V)
          dim[o] = 256 * (1 - 0.3 * smooth(34, 6, Math.abs(y - 24)) * smooth(5, 18, y) - 0.24 * smooth(345, 400, y) - 0.1 * smooth(110, 60, y))
        }
        before = Y
      }
    }
  }
  // The outline, with soft edges: every ring of the vase is an ellipse, and the widest one at a height gives the edge there.
  const rows = []
  for (let y = 0; y < h; y++) {
    let from = w, to = 0
    for (let sub = 0; sub < 4; sub++) {
      const Y = (y + (sub + 0.5) / 4) / scale - TOP; let wide = -1
      const mid = Y / C, a = Math.max(0, Math.floor(((mid - 34) / TALL) * steps)), b = Math.min(steps, Math.ceil(((mid + 34) / TALL) * steps))
      for (let i = a; i <= b; i++) { const q = (Y - (i / steps) * TALL * C) / (rs[i] * S); if (q * q < 1) wide = Math.max(wide, rs[i] * Math.sqrt(1 - q * q)) }
      if (wide < 0) continue
      const half = wide * scale, x0 = Math.max(0, Math.floor(w / 2 - half - 1)), x1 = Math.min(w, Math.ceil(w / 2 + half + 1))
      from = Math.min(from, x0); to = Math.max(to, x1)
      for (let x = x0; x < x1; x++) cover[y * w + x] += 63.75 * Math.min(1, Math.max(0, half - Math.abs(x + 0.5 - w / 2) + 0.5))
    }
    rows.push([from, to])
    // The rim of the opening is softened too: a pixel half over it takes some of the other side.
    const q = (y + 0.5) / scale - TOP, ri = rs[0] - 5
    if (Math.abs(q) < ri * S + 2) for (let x = from; x < to; x++) {
      const X = (x + 0.5) / scale - W / 2, e = Math.hypot(X / ri, q / ri / S), slope = Math.hypot(X / ri / ri, q / (ri * S) ** 2) / (e || 1), over = 0.5 + ((1 - e) / (slope || 1)) * scale, o = y * w + x
      if (over <= 0 || over >= 1) continue
      const c = fixed[o]
      if (c) fixed[o] = mix(c, 0x9fa8c4, (256 * (1 - over)) | 0) | (255 << 24); else dim[o] *= 1 - 0.5 * over
    }
    // A pixel the walk stepped over takes its neighbour's place.
    const copy = (o, p) => { near[o] = near[p]; fixed[o] = fixed[p]; at[o] = at[p]; row[o] = row[p]; dim[o] = dim[p]; for (let q = 0; q < 6; q++) G[o * 6 + q] = G[p * 6 + q] }
    for (let x = (w >> 1) - 1; x >= from; x--) if (near[y * w + x] < -1e8) copy(y * w + x, y * w + x + 1)
    for (let x = w >> 1; x < to; x++) if (near[y * w + x] < -1e8) copy(y * w + x, y * w + x - 1)
    for (let x = from; x < to; x++) if (near[y * w + x] < -1e8) cover[y * w + x] = 0
  }
  return { w, h, G, at, row, dim, fixed, cover, rows }
}

function paint(img, view, cut, paintMap, turn, old, fresh) {
  const { w, G, at, row, dim, fixed, cover, rows } = view, [m0, m1, wo] = old, [n0, n1, wn] = fresh
  for (let y = 0; y < rows.length; y++) for (let o = y * w + rows[y][0], end = y * w + rows[y][1]; o < end; o++) {
    const alpha = cover[o]
    if (!alpha) continue
    let c = fixed[o]
    if (!c) {
      let u = at[o] + turn; if (u >= ROUND) u -= ROUND
      const v = row[o], t = v * U + (u & 255), g = o * 6
      const b = cut[t]
      let su = b >> 24, sv = (b << 8) >> 24, f = 0
      const mu = u >> 2, mv = v >> 1, q = mv * MU + mu, m = paintMap[q]
      if (m === 255) f = 256
      else {
        // the edge of the wet paint: a clean border with a little thickness that catches the light
        const m2 = paintMap[mu === MU - 1 ? q - MU + 1 : q + 1], m3 = mv < MV - 1 ? paintMap[q + MU] : m, s = (u & 3) / 4, r = (v & 1) / 2, m4 = mv < MV - 1 ? paintMap[mu === MU - 1 ? q + 1 : q + MU + 1] : m2, e = (m + (m2 - m) * s) * (1 - r) + (m3 + (m4 - m3) * s) * r
        f = e < 90 ? 0 : e > 160 ? 256 : ((e - 90) * 3.66) | 0
        if (f) { su -= Math.max(-58, Math.min(58, (m2 - m) * 2)); sv -= Math.max(-58, Math.min(58, (m3 - m) * 2)) }
      }
      const i = ((G[g + 1] + su * G[g + 3] + sv * G[g + 5]) | 0) * MAT + ((G[g] + su * G[g + 2] + sv * G[g + 4]) | 0)
      if (f < 256) { const p = (b >> wo) & 255; c = p === 0 ? m0[i] : p === 255 ? m1[i] : mix(m0[i], m1[i], p) }
      if (f) { const p = (b >> wn) & 255, d = p === 0 ? n0[i] : p === 255 ? n1[i] : mix(n0[i], n1[i], p); c = f === 256 ? d : mix(c, d, f) }
      const k = dim[o]
      c = ((Math.imul(c & 0xff00ff, k) >>> 8) & 0xff00ff) | (Math.imul((c >>> 8) & 0xff, k) & 0xff00)
    }
    img[o] = (c & 0xffffff) | (alpha << 24)
  }
}

// The brush paints one strip from top to bottom, hops on, and paints the next from bottom to top, while the vase turns once.
const SPIN = TAU / 10, STROKE = 0.89, HOP = SPIN * STROKE, STROKES = 12, REST = 1.7, ROUNDTIME = STROKE * STROKES + REST, AHEAD = 0.42
const place = (t) => {
  const n = Math.min(STROKES - 1, Math.floor(t / STROKE)), s = Math.min(1, t / STROKE - n), down = (1 - Math.cos(Math.PI * s)) / 2
  return { u: AHEAD + HOP * (n - 0.5 + smooth(0.84, 1, s)), y: 4 + 388 * (n % 2 ? 1 - down : down), lean: Math.sin(Math.PI * s) * (n % 2 ? -1 : 1) }
}
const onScreen = (u, y) => { const r = radius(y); return [CENTRE.x + r * Math.sin(u), CENTRE.y + TOP + y * Math.cos(TILT) + r * Math.cos(u) * Math.sin(TILT)] }
const streak = Float32Array.from({ length: MU }, (_, i) => (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.5 + (Math.abs(Math.sin((i >> 2) * 78.233) * 12543.123) % 1) * 0.5)
function stamp(map, u, y) {
  const r = Math.max(40, radius(y)), half = Math.min(MU / 2 - 1, ((58 / r) * MU) / TAU), cx = (u / TAU) * MU, cy = (y / TALL) * MV, tall = 17
  for (let j = Math.max(0, Math.ceil(cy - tall)); j <= Math.min(MV - 1, cy + tall); j++) for (let i = Math.ceil(cx - half); i <= cx + half; i++) {
    const n = ((i % MU) + MU) % MU, d = 1 - Math.abs(i - cx) / half, e = 1 - Math.abs(j - cy) / tall
    const v = 255 * Math.min(1, Math.max(0, d * 6 - streak[n] * 1.2)) * Math.min(1, Math.max(0, e * 3 - streak[n] * 0.9)), o = j * MU + n
    if (v > map[o]) map[o] = v
  }
}
const colours = ['#d6c6bc', '#f0542e', '#5a3cd0'], wells = [436, 499, 562], WELL = 478

export default function Texelvane() {
  const box = useRef(null), canvas = useRef(null), brush = useRef(null), hair = useRef(null), balls = useRef([])
  const seen = useSeen(box, 0.1), live = useRef(false), wake = useRef(null)

  useEffect(() => {
    const el = box.current, ink = canvas.current.getContext('2d'), calm = still(), map = new Uint8Array(MU * MV), lit = {}
    let view, img, bits, cut, turn = 0, from = 0, clock = ROUNDTIME - REST * 0.45, laid = 0, last = 0, frame = 0, skip = false, cost = 0, gone = false
    const get = (name) => (lit[name] ||= light(materials[name]))
    const coat = (n) => (n === 0 ? [get('clay'), get('clay'), 0] : n === 1 ? [get('coral'), get('gold'), 8] : [get('violet'), get('pearl'), 0])
    const size = () => {
      const scale = (canvas.current.clientWidth / W) * Math.min(2, Math.max(1.5, devicePixelRatio || 1))
      if (!scale || (view && Math.abs(view.w - W * scale) < 2)) return
      view = lay(scale); canvas.current.width = view.w; canvas.current.height = view.h
      img = ink.createImageData(view.w, view.h); bits = new Int32Array(img.data.buffer)
    }
    const choose = (n) => { hair.current.style.fill = colours[n]; balls.current.forEach((b, i) => b.classList.toggle('on', i === n)) }
    const draw = () => {
      const t0 = performance.now(), shift = Math.floor((((turn / TAU) % 1) + 1) * ROUND) % ROUND
      paint(bits, view, cut, map, shift, coat(from), coat((from + 1) % 3)); ink.putImageData(img, 0, 0)
      cost += (performance.now() - t0 - cost) * 0.1
      // the brush: on the surface while it paints, then over to the next colour and back
      let x, y, lean = 0, press = 1, up = 0
      if (clock < STROKE * STROKES) { const p = place(clock); [x, y] = onScreen(p.u - SPIN * clock, p.y); lean = p.lean * 5 } else {
        const s = (clock - STROKE * STROKES) / REST, end = place(STROKE * STROKES), a = onScreen(end.u - SPIN * STROKE * STROKES, end.y), b = [wells[(from + 2) % 3], WELL], c = onScreen(place(0).u, 4)
        const go = smooth(0, 0.42, s), back = smooth(0.58, 1, s), lift = Math.sin(Math.PI * go) * 40 + Math.sin(Math.PI * back) * 30
        x = a[0] + (b[0] - a[0]) * go + (c[0] - b[0]) * back; y = a[1] + (b[1] - a[1]) * go + (c[1] - b[1]) * back - lift; up = go - back; press = 1 - 0.07 * Math.sin(Math.PI * smooth(0.4, 0.6, s))
      }
      brush.current.style.transform = `translate(${(x / 6.2).toFixed(3)}cqw,${(y / 6.2).toFixed(3)}cqw) rotate(${((72 - 38 * smooth(60, 330, y)) * (1 - 0.86 * up) + lean).toFixed(2)}deg) scaleY(${press.toFixed(3)})`
    }
    const advance = (dt) => {
      turn += SPIN * dt; const was = clock; clock += dt
      const middle = STROKE * STROKES + REST * 0.5
      if (was < middle && clock >= middle) choose((from + 2) % 3)
      if (clock >= ROUNDTIME) { clock -= ROUNDTIME; laid = 0; from = (from + 1) % 3; map.fill(0); base = turn - SPIN * clock }
      // the strip since the last frame, in steps smaller than the brush
      for (; laid <= Math.min(clock, STROKE * STROKES); laid += 0.012) { const p = place(laid); stamp(map, p.u + base, p.y) }
    }
    let base = 0
    const loop = (now) => {
      frame = 0
      if (!live.current || gone || !canvas.current) { last = 0; return }
      frame = requestAnimationFrame(loop)
      // at most sixty pictures a second; a slow computer shows half as many, in the same quality
      if (last && now - last < (cost > 9 ? 28 : 14)) return
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now
      advance(dt); draw()
    }
    wake.current = () => { if (!calm && !gone && view && cut && !frame && live.current) frame = requestAnimationFrame(loop) }
    // Made ready in short steps, so the page's own entrance is not held up.
    const jobs = [() => { cut = carve() }, size, ...Object.keys(materials).map((n) => () => get(n)), () => {
      balls.current.forEach((b, i) => {
        const s = b.width, c = b.getContext('2d'), d = c.createImageData(s, s), p = new Uint32Array(d.data.buffer), m = get(['clay', 'coral', 'violet'][i])
        for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const X = ((x + 0.5) / s) * 2 - 1, Y = ((y + 0.5) / s) * 2 - 1, r = Math.hypot(X, Y), k = MAT / 2 / REACH; p[y * s + x] = (m[((Y * k + MAT / 2) | 0) * MAT + ((X * k + MAT / 2) | 0)] & 0xffffff) | ((255 * Math.min(1, Math.max(0, ((1 - r) * s) / 2))) << 24) }
        c.putImageData(d, 0, 0)
      })
      // it begins as bare clay, with the brush already loaded for the first coat
      from = 2; choose(1); map.fill(255); laid = 1e9
      if (calm) { from = 0; map.fill(0); clock = 0; laid = 0; for (let t = 0; t < 5.6; t += 0.04) advance(0.04) }
      draw(); el.classList.add('ready'); wake.current()
    }]
    let timer
    // The canvas goes a moment before the clean-up runs, so its absence counts as gone too.
    const next = () => { if (gone || !canvas.current) return; const j = jobs.shift(); if (!j) return; j(); timer = setTimeout(next, 0) }
    timer = setTimeout(next, 60)
    let wait
    const fit = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { if (view && canvas.current && !jobs.length) { size(); draw() } }, 150) })
    fit.observe(el)
    return () => { gone = true; clearTimeout(timer); clearTimeout(wait); cancelAnimationFrame(frame); fit.disconnect() }
  }, [])

  useEffect(() => { live.current = seen; wake.current?.() }, [seen])

  // The layers part a little with the mouse.
  useEffect(() => {
    const el = box.current, slot = el.parentNode
    if (still() || !matchMedia('(hover:hover)').matches) return
    let f = 0, at
    const move = (e) => { at = e; f ||= requestAnimationFrame(() => { f = 0; const r = slot.getBoundingClientRect(); el.style.setProperty('--px', ((at.clientX - r.left) / r.width - 0.5).toFixed(3)); el.style.setProperty('--py', ((at.clientY - r.top) / r.height - 0.5).toFixed(3)) }) }
    const leave = () => { cancelAnimationFrame(f); f = 0; el.style.setProperty('--px', 0); el.style.setProperty('--py', 0) }
    slot.addEventListener('pointermove', move); slot.addEventListener('pointerleave', leave)
    return () => { leave(); slot.removeEventListener('pointermove', move); slot.removeEventListener('pointerleave', leave) }
  }, [])

  return (
    <div ref={box} className="st">
      <svg className="st-table" viewBox="0 0 340 110">
        <defs><linearGradient id="st-rim"><stop stopColor="#b9a6e6" /><stop offset=".3" stopColor="#f6f1ff" /><stop offset=".62" stopColor="#d9cbf5" /><stop offset="1" stopColor="#9c86d2" /></linearGradient><linearGradient id="st-face" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#e4d9fb" /></linearGradient>
          <radialGradient id="st-shade"><stop offset=".4" stopColor="#3b2170" stopOpacity=".62" /><stop offset="1" stopColor="#3b2170" stopOpacity="0" /></radialGradient></defs>
        <path d="M4 38v26a166 34 0 0 0 332 0V38z" fill="url(#st-rim)" /><ellipse cx="170" cy="38" rx="166" ry="34" fill="url(#st-face)" /><ellipse cx="182" cy="42" rx="118" ry="23" fill="url(#st-shade)" />
      </svg>
      <canvas ref={canvas} className="st-vase" />
      <div className="st-wells">{colours.map((c, i) => <canvas key={c} ref={(n) => { balls.current[i] = n }} width="120" height="120" />)}</div>
      <div className="st-lean"><svg ref={brush} className="st-brush" viewBox="0 0 90 380">
        <defs><linearGradient id="st-wood"><stop stopColor="#4b2fb0" /><stop offset=".3" stopColor="#a68cff" /><stop offset=".5" stopColor="#6d4be0" /><stop offset="1" stopColor="#2f1b7c" /></linearGradient><linearGradient id="st-tin"><stop stopColor="#8b8aa6" /><stop offset=".25" stopColor="#fff" /><stop offset=".5" stopColor="#b9b8d0" /><stop offset=".8" stopColor="#f1f0fa" /><stop offset="1" stopColor="#77769a" /></linearGradient>
          <linearGradient id="st-hair" x2="0" y2="1"><stop stopColor="#3a2438" /><stop offset=".45" stopColor="#6b4350" stopOpacity=".9" /><stop offset=".8" stopColor="#6b4350" stopOpacity="0" /></linearGradient></defs>
        <path d="M38 14q7-14 14 0c6 60 12 110 12 160 0 30-4 60-4 92H30c0-32-4-62-4-92 0-50 6-100 12-160z" fill="url(#st-wood)" />
        <path ref={hair} d="M14 312c-4 24-2 46 6 62q3 6 7 2l3-5 5 7q3 4 6 0l4-6 4 7q3 3 6 0l5-7 4 5q4 4 7-2c7-16 9-39 5-63z" />
        <path d="M14 312c-4 24-2 46 6 62q3 6 7 2l3-5 5 7q3 4 6 0l4-6 4 7q3 3 6 0l5-7 4 5q4 4 7-2c7-16 9-39 5-63z" fill="url(#st-hair)" />
        <path d="M26 318q-3 24 3 46M37 318v46M48 318v48M59 318q2 24-1 46" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2" />
        <path d="M29 262h32c1 20 7 34 16 52H13c9-18 15-32 16-52z" fill="url(#st-tin)" /><path d="M27 272h36M25 281h40" stroke="#55547a" strokeOpacity=".45" strokeWidth="2" />
      </svg></div>
    </div>
  )
}
