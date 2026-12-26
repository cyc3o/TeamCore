import { BackSide, Matrix3, Matrix4, StaticDrawUsage } from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import Band, { STRIDE } from './softBand.js'

// Draws the same scenes as the graphics card would, with the processor alone, on a plain 2D canvas, always in full quality.
// The picture is cut into bands, one for each worker, so the processor's cores share the work and the page itself is never held up:
// a slower computer shows fewer pictures a second, never a coarser one.

const fine = () => { const d = devicePixelRatio || 1; return d <= 1 ? 1.5 : Math.min(2, d * 1.25) }

const kinds = new WeakMap()
const kindOf = (m) => {
  let k = kinds.get(m)
  if (k === undefined) { const u = m.uniforms, own = m.fragmentShader.includes('float lamp('); k = u.len ? 3 : u.soft ? 2 : u.back ? (own ? 1 : 5) : own ? 0 : 4; kinds.set(m, k) }
  return k
}
// Which numbers each paint takes, in the order softBand.js reads them.
const extra = [['metal'], ['back', 'tall'], ['soft'], ['t', 'n', 'base', 'len'], ['metal', 'bright'], ['back', 'tall', 'rich']]

// Most shapes repeat a corner for every triangle that meets there. Shared corners are worked out once.
const lean = new WeakMap()
let ids = 0
const slim = (geo) => {
  let g = lean.get(geo)
  if (!g) {
    const live = geo.attributes.position.usage !== StaticDrawUsage, from = geo.index || live ? geo : mergeVertices(geo, 1e-3), { position, normal, uv } = from.attributes
    g = { id: ++ids, live, shape: { pos: position.array, nor: normal?.array, uv: uv?.array, idx: from.index?.array } }
    lean.set(geo, g)
  }
  return g
}

export default class Soft {
  constructor() {
    this.soft = true
    this.domElement = document.createElement('canvas'); this.ink = this.domElement.getContext('2d', { willReadFrequently: true })
    this.w = this.h = 0; this.crew = []; this.busy = 0; this.parts = []; this.known = new Set(); this.covered = []
    this.mv = new Matrix4(); this.mvp = new Matrix4(); this.nm = new Matrix3()
  }
  setPixelRatio() {}
  setSize(w, h) {
    const s = fine(); this.w = Math.max(1, Math.round(w * s)); this.h = Math.max(1, Math.round(h * s))
    if (!this.crew.length) this.hire(this.w * this.h < 90000 ? 1 : Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)))
  }
  hire(n) {
    this.share = Array.from({ length: n }, () => 1 / n)
    this.crew = this.share.map((_, i) => {
      try {
        const worker = new Worker(new URL('./softWorker.js', import.meta.url), { type: 'module' })
        worker.onmessage = ({ data }) => this.done(i, data)
        worker.onerror = () => { if (this.crew.length) { this.crew.forEach((c) => c.terminate?.()); this.busy = 0; this.known.clear(); this.alone() } }
        return worker
      } catch { return null }
    })
    if (this.crew.includes(null)) this.alone()
  }
  // Without workers the page draws the picture itself.
  alone() { const band = new Band(); this.share = [1]; this.crew = [{ postMessage: (job) => setTimeout(() => this.crew.length && this.done(0, { part: band.draw(job), ms: 1 })) }] }
  // The shapes are made ready a few at a time, so the page never waits for them.
  async compileAsync(root) {
    const all = []; root.traverse((o) => { if (o.isMesh) all.push(o.geometry) })
    let t = performance.now()
    for (const g of all) { slim(g); if (performance.now() - t > 8) { await new Promise((r) => setTimeout(r, 8)); t = performance.now() } }
  }
  dispose() { this.crew.forEach((c) => c.terminate?.()); this.crew = []; this.parts = [] }
  forceContextLoss() {}
  render(scene, camera) {
    if (!this.crew.length || !this.w) return
    if (this.busy) { this.next = [scene, camera]; return }
    this.next = null
    const list = [], shapes = []
    scene.updateMatrixWorld(); camera.updateMatrixWorld()
    scene.traverseVisible((o) => { if (o.isMesh && o.material.uniforms.dim.value > 0.004) { o.far = this.mv.multiplyMatrices(camera.matrixWorldInverse, o.matrixWorld).elements[14]; list.push(o) } })
    list.sort((a, b) => a.renderOrder - b.renderOrder || a.far - b.far || a.id - b.id)
    const T = new Float32Array(list.length * STRIDE)
    list.forEach((mesh, i) => {
      const o = i * STRIDE, m = mesh.material, u = m.uniforms, kind = kindOf(m), g = slim(mesh.geometry), p = u.paint || u.low, q = u.high
      if (g.live || !this.known.has(g.id)) { this.known.add(g.id); shapes.push([g.id, g.shape]) }
      T[o] = g.id; T[o + 1] = kind; T[o + 2] = +((m.side === BackSide) !== (mesh.matrixWorld.determinant() < 0)); T[o + 3] = +m.depthWrite
      this.mv.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld).toArray(T, o + 4); this.mvp.multiplyMatrices(camera.projectionMatrix, this.mv).toArray(T, o + 20); this.nm.getNormalMatrix(this.mv).toArray(T, o + 36)
      T[o + 45] = u.dim.value; T[o + 46] = u.glow.value; T[o + 47] = u.bad.value; p.value.toArray(T, o + 48); q?.value.toArray(T, o + 51)
      extra[kind].forEach((name, n) => { T[o + 54 + n] = u[name].value })
    })
    this.busy = this.crew.length; this.parts = []; this.took = []; this.size = [this.w, this.h]
    let y = 0, sum = 0
    this.crew.forEach((c, i) => { sum += this.share[i]; const end = i === this.crew.length - 1 ? this.h : Math.round(this.h * sum); c.postMessage({ w: this.w, h: this.h, y0: y, y1: Math.max(y + 1, end), table: T, shapes }); y = Math.max(y + 1, end) })
  }
  done(i, { part, ms }) {
    if (!this.crew.length) return
    if (part) this.parts.push(part)
    this.took[i] = ms
    if (--this.busy) return
    const c = this.domElement, [w, h] = this.size
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h } else for (const p of this.covered) this.ink.clearRect(p.x, p.y, p.w, p.h)
    for (const p of this.parts) this.ink.putImageData(new ImageData(p.out, p.w, p.h), p.x, p.y)
    this.covered = this.parts.map(({ x, y, w, h }) => ({ x, y, w, h }))
    // Whoever took longest gets a narrower band next time.
    if (this.crew.length > 1) { const mean = this.took.reduce((a, b) => a + b) / this.took.length; const s = this.share.map((v, n) => Math.max(0.04, v * Math.min(1.25, Math.max(0.8, (mean + 0.5) / (this.took[n] + 0.5)) ) ** 0.6)), all = s.reduce((a, b) => a + b); this.share = s.map((v) => v / all) }
    if (this.next) this.render(...this.next)
  }
}
