import { BackSide, Color, Curve, CustomBlending, ExtrudeGeometry, FrontSide, Group, Mesh, OneFactor, OneMinusSrcAlphaFactor, Path, PerspectiveCamera, Quaternion, Scene, ShaderMaterial, Shape, TubeGeometry, Vector3, WebGLRenderer } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Glass blocks joined by metal links. One unit is one CSS pixel, so every block stands exactly over its own caption.

const vertex = `varying vec3 n, v; varying vec3 o;
void main() { o = position; n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); v = -p.xyz; gl_Position = projectionMatrix * p; }`
// A small photo studio in a formula: a big light above, a tall one at the left, a violet one low at the right.
const studio = `varying vec3 n, v; varying vec3 o; uniform float glow, bad, dim;
vec3 studio(vec3 r) {
  vec3 c = mix(vec3(.02,.03,.1), vec3(.12,.17,.42), r.y * .5 + .5);
  c += vec3(.92,.96,1.) * smoothstep(.62, .82, r.y) * smoothstep(.75, .45, abs(r.x));
  c += vec3(.6,.72,1.) * smoothstep(.3, .1, abs(r.x + .66)) * smoothstep(.75, .3, abs(r.y - .05)) * .9;
  c += vec3(.55,.3,1.) * smoothstep(.5, .95, dot(r, normalize(vec3(.8,-.45,.3)))) * .8;
  return c;
}
vec3 warn(vec3 c) { return mix(c, vec3(dot(c, vec3(.45,.45,.3))) * vec3(1.45,.3,.36), bad); }`
const glassPaint = `${studio} uniform float back;
void main() {
  vec3 N = normalize(n) * (back > .5 ? -1. : 1.), V = normalize(v);
  float f = pow(1. - clamp(dot(N, V), 0., 1.), 2.4);
  vec3 s = studio(reflect(-V, N));
  vec3 tint = mix(vec3(.13,.2,.72), vec3(.32,.46,1.), o.y + .5);
  vec3 c; float a;
  if (back > .5) { a = .3; c = tint * (.2 + f * .55) + s * .2; }
  else { a = .12 + f * .4; c = tint * (.06 + f * .8) + s * (.24 + f * .8); }
  c += vec3(.3,.46,1.) * glow * (.16 + f * .7);
  gl_FragColor = vec4(warn(c), a) * dim;
}`
const solidPaint = `${studio} uniform vec3 paint; uniform float metal;
void main() {
  vec3 N = normalize(n), V = normalize(v), s = studio(reflect(-V, N));
  float d = clamp(dot(N, normalize(vec3(-.35,.8,.55))), 0., 1.), f = pow(1. - clamp(dot(N, V), 0., 1.), 3.);
  vec3 c = mix(paint * (.42 + d * .62) + s * .22, paint * (s * 1.15 + .1) + f * .25, metal);
  c += vec3(.35,.5,1.) * glow * mix(.35, .75, metal);
  // What is inside stays readable when its block turns red.
  gl_FragColor = vec4(mix(mix(c, c * vec3(1.05,.82,.84), bad), warn(c), metal), 1.) * dim;
}`
const mat = (fragmentShader, uniforms, more) => new ShaderMaterial({
  vertexShader: vertex, fragmentShader, uniforms: { glow: { value: 0 }, bad: { value: 0 }, dim: { value: 1 }, ...uniforms },
  transparent: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, ...more,
})

// A chain link: two straight sides and two half circles, one unit long.
class Oval extends Curve {
  getPoint(u, out = new Vector3()) {
    const r = 0.27, side = 0.46, round = Math.PI * r, all = 2 * (side + round)
    let d = (u % 1) * all
    if (d < side) return out.set(d - side / 2, r, 0)
    if ((d -= side) < round) return out.set(side / 2 + Math.sin(d / r) * r, Math.cos(d / r) * r, 0)
    if ((d -= round) < side) return out.set(side / 2 - d, -r, 0)
    d -= side
    return out.set(-side / 2 - Math.sin(d / r) * r, -Math.cos(d / r) * r, 0)
  }
}
const oval = (thick, along = 72) => new TubeGeometry(new Oval(), along, thick, 12, true)

// What each block holds, drawn within one unit: a product being assembled, code, a link, a shield.
const raise = (shape, depth = 0.12) => new ExtrudeGeometry(shape, { depth, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 4, curveSegments: 20 }).translate(0, 0, -depth / 2)
const outline = (points) => { const s = new Shape(); points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s }
const plain = (g) => { const p = g.index ? g.toNonIndexed() : g; p.deleteAttribute('uv'); p.clearGroups(); return p }
const join = (...g) => mergeGeometries(g.map(plain))
const glyphs = [
  () => join(...[[-1, -1, 1], [1, -1, 1], [-1, 1, 1], [-1, -1, -1], [1, -1, -1], [-1, 1, -1], [1.35, 1.45, 0.4]].map(([x, y, z]) => new RoundedBoxGeometry(0.25, 0.25, 0.25, 3, 0.05).translate(x * 0.14, y * 0.14, z * 0.14))),
  () => { const arm = [[-0.38, 0], [-0.17, 0.22], [-0.1, 0.15], [-0.24, 0], [-0.1, -0.15], [-0.17, -0.22]]; return join(raise(outline(arm)), raise(outline(arm.map(([x, y]) => [-x, y]).reverse())), raise(outline([[0.03, 0.27], [0.1, 0.25], [-0.03, -0.27], [-0.1, -0.25]]))) },
  () => join(oval(0.1).scale(0.52, 0.52, 0.52).rotateX(0.5).translate(-0.14, 0, 0), oval(0.1).scale(0.52, 0.52, 0.52).rotateX(-1.07).translate(0.14, 0, 0)).rotateZ(0.6),
  () => {
    const s = new Shape(); s.moveTo(0, 0.36); s.bezierCurveTo(0.1, 0.27, 0.2, 0.25, 0.29, 0.25); s.bezierCurveTo(0.31, -0.06, 0.22, -0.26, 0, -0.37); s.bezierCurveTo(-0.22, -0.26, -0.31, -0.06, -0.29, 0.25); s.bezierCurveTo(-0.2, 0.25, -0.1, 0.27, 0, 0.36)
    const tick = new Path(); [[-0.15, 0], [-0.04, -0.12], [0.17, 0.1], [0.12, 0.15], [-0.04, -0.02], [-0.1, 0.05]].forEach(([x, y], i) => (i ? tick.lineTo(x, y) : tick.moveTo(x, y))); tick.closePath()
    s.holes.push(tick)
    return raise(s, 0.14)
  },
]

const LINKS = 3
const ease = (from, to, dt, speed) => to + (from - to) * Math.exp(-dt * speed)
const spring = (s, to, dt, k = 90, c = 11) => { s.v += ((to - s.x) * k - s.v * c) * dt; s.x += s.v * dt; return s.x }

// Built in small steps with a breath between them, so the page keeps scrolling smoothly meanwhile.
const breath = () => new Promise((r) => setTimeout(r, 24))

export default async function chainScene(host, slots, { quiet }) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  const canvas = renderer.domElement
  const scene = new Scene(), camera = new PerspectiveCamera(22, 1, 10, 9000)
  await breath()
  const shell = new RoundedBoxGeometry(1, 1, 1, 6, 0.17), ring = oval(0.085), inside = []
  for (const make of glyphs) { await breath(); inside.push(make()) }
  await breath()
  const white = new Color('#eef2ff'), steel = new Color('#c9d4ff')
  let blocks = [], joins = [], size = 100, across = true, t = 0, last = 0, raf = 0, seen = false, gone = false
  let broken = -1, brokeAt = 0, hover = -1, pulse = -1.5
  const mouse = { x: 0, y: 0 }

  const block = (n) => {
    const g = new Group()
    const back = new Mesh(shell, mat(glassPaint, { back: { value: 1 } }, { side: BackSide, depthWrite: false }))
    const front = new Mesh(shell, mat(glassPaint, { back: { value: 0 } }, { side: FrontSide, depthWrite: false }))
    back.renderOrder = 2; front.renderOrder = 4
    g.add(back, front)
    let core
    if (n >= 0 && n < inside.length) { core = new Mesh(inside[n], mat(solidPaint, { paint: { value: white }, metal: { value: 0 } })); core.renderOrder = 3; g.add(core) }
    scene.add(g)
    return { n, g, core, mats: g.children.map((m) => m.material), home: new Vector3(), away: { x: 0, v: 0 }, drop: { x: 0, v: 0 }, lift: { x: 0, v: 0 }, enter: { x: quiet ? 1 : 0, v: 0 }, bad: 0, glow: 0 }
  }
  const link = () => { const m = new Mesh(ring, mat(solidPaint, { paint: { value: steel }, metal: { value: 1 } })); m.renderOrder = 1; scene.add(m); return m }
  const clear = () => { for (const b of blocks) { scene.remove(b.g); b.mats.forEach((m) => m.dispose()) } for (const j of joins) j.rings.forEach((m) => { scene.remove(m); m.material.dispose() }) }

  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight, box = host.getBoundingClientRect()
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2, 3840 / w))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Far enough back that blocks at the ends of a wide window keep their shape.
    camera.position.z = Math.max(h * 2.6, w * 1.1)
    camera.fov = (Math.atan(h / 2 / camera.position.z) * 360) / Math.PI
    camera.near = camera.position.z * 0.3; camera.far = camera.position.z * 2
    camera.updateProjectionMatrix()
    const at = slots.map((s) => { const r = s.getBoundingClientRect(); return new Vector3(r.left - box.left + r.width / 2 - w / 2, h / 2 - (r.top - box.top + r.height / 2), 0) })
    across = Math.abs(at[1].x - at[0].x) > Math.abs(at[1].y - at[0].y)
    const step = at[1].clone().sub(at[0]), gap = across ? step.x : -step.y
    size = Math.min(across ? 152 : 80, gap * 0.5)
    // Enough plain blocks on either side for the chain to run out of the window.
    const extra = across ? Math.ceil(Math.max(0, w / 2 - gap * 1.5 + size) / gap) : 1
    if (blocks.length !== at.length + extra * 2) {
      clear()
      blocks = Array.from({ length: at.length + extra * 2 }, (_, i) => block(i - extra))
      joins = blocks.slice(1).map((b, i) => ({ n: blocks[i].n, rings: Array.from({ length: LINKS }, link), cut: 0, back: { x: 1, v: 0 } }))
      if (raf || quiet) blocks.forEach((b) => (b.enter.x = 1))
    }
    for (const b of blocks) {
      if (b.n >= 0 && b.n < at.length) b.home.copy(at[b.n])
      else { const end = b.n < 0 ? 0 : at.length - 1, near = b.n < 0 ? at[0].clone().sub(at[1]) : at[end].clone().sub(at[end - 1]); b.home.copy(at[end]).addScaledVector(near, b.n < 0 ? -b.n : b.n - end) }
    }
  }

  const A = new Vector3(), B = new Vector3(), D = new Vector3(), Q = new Quaternion(), Q2 = new Quaternion(), X = new Vector3(1, 0, 0), Z = new Vector3(0, 0, 1)
  const place = (dt) => {
    const since = t - brokeAt
    pulse += dt * 1.15
    if (pulse > (broken >= 0 ? broken + 0.6 : 5.5)) pulse = -2.2
    for (const b of blocks) {
      const off = broken >= 0 && b.n > broken, on = broken >= 0 && b.n >= broken && since > (b.n - broken) * 0.16
      b.bad = quiet ? +(on) : ease(b.bad, on ? 1 : 0, dt, 9)
      const near = Math.exp(-((b.n - pulse) ** 2) * 5) * (broken >= 0 && b.n > broken ? 0 : 1)
      b.glow = quiet ? 0.15 : ease(b.glow, Math.max(near, b.n === hover ? 0.7 : 0), dt, 10)
      spring(b.away, broken < 0 ? 0 : off ? 0.2 : -0.07, dt)
      spring(b.drop, off ? 0.08 + Math.min(b.n - broken, 3) * 0.05 : 0, dt, 60, 8)
      spring(b.lift, b.n === hover ? 1 : 0, dt, 170, 14)
      if (t > 0.1 + Math.max(0, b.n + 1) * 0.12) spring(b.enter, 1, dt, 70, 11)
      const wave = Math.sin(t * 0.8 + b.n * 1.35), sway = Math.sin(t * 0.55 + b.n * 2.1), p = b.g.position
      p.copy(b.home)
      const along = b.away.x * size, aside = wave * size * 0.07 + (b.n % 2 ? 1 : -1) * size * (across ? 0.11 : 0)
      if (across) { p.x += along; p.y += aside - b.drop.x * size } else { p.y -= along; p.x += aside * 0.6 - b.drop.x * size * 0.2 }
      p.y += b.lift.x * size * 0.07
      p.z = b.lift.x * size * 0.25
      const s = size * (0.4 + b.enter.x * 0.6)
      b.g.scale.setScalar(s)
      b.g.rotation.set(0.36 + sway * 0.06 - mouse.y * 0.16, -0.52 + wave * 0.12 + mouse.x * 0.3 + b.lift.x * 0.3, sway * 0.04 - b.drop.x * 0.9)
      const edge = Math.max(0, b.n < 0 ? -b.n : b.n - 3), dim = Math.min(1, Math.max(0, b.enter.x * 1.2)) * (edge ? Math.max(0.3, 0.75 - edge * 0.12) : 1)
      for (const m of b.mats) { m.uniforms.bad.value = b.bad; m.uniforms.glow.value = b.glow; m.uniforms.dim.value = dim }
      b.dim = dim
      if (b.core) { b.core.rotation.set(-0.2, 0.42 + Math.sin(t * 0.7 + b.n) * 0.4, 0); b.core.scale.setScalar(0.82 + b.glow * 0.08) }
    }
    joins.forEach((j, i) => {
      const a = blocks[i], b = blocks[i + 1], snapped = broken >= 0 && j.n === broken
      if (snapped) { j.cut += dt; j.back.x = 0; j.back.v = 0 } else { j.cut = 0; spring(j.back, 1, dt, 130, 12) }
      A.copy(a.g.position); B.copy(b.g.position); D.copy(B).sub(A)
      const span = D.length(); D.divideScalar(span)
      const inset = size * 0.5, free = span - inset * 2, one = (Math.min(free, (blocks[1].home.distanceTo(blocks[0].home)) - size) / (LINKS - 0.42 * (LINKS - 1))) * 1.12
      Q.setFromUnitVectors(X, D)
      j.rings.forEach((m, k) => {
        const middle = k === (LINKS - 1) / 2, u = (k + 0.5) / LINKS
        // While whole, links share the span; once cut, the outer two stay with their own block and hang.
        const dist = snapped && !middle ? (k ? span - inset - one * 0.42 : inset + one * 0.42) : inset + free * (0.5 + (u - 0.5) * 0.94)
        m.position.copy(A).addScaledVector(D, dist)
        Q2.setFromAxisAngle(X, (k % 2 ? 1.05 : -0.5) + Math.sin(t * 0.9 + i + k) * 0.12)
        m.quaternion.copy(Q).multiply(Q2)
        let s = one
        if (middle) {
          const c = Math.min(j.cut, 2)
          m.position.y -= c * c * size * 3.4 - c * size * 0.7
          m.position.z += c * size
          m.quaternion.premultiply(Q2.setFromAxisAngle(Z, c * 5))
          if (!snapped) s *= 0.3 + j.back.x * 0.7
          m.visible = j.cut < 1.1
        } else if (snapped) { const h = 1 - Math.exp(-j.cut * 4) * Math.cos(j.cut * 11); m.quaternion.premultiply(Q2.setFromAxisAngle(Z, (k ? 1 : -1) * 0.55 * h)); if (across) m.position.y -= one * 0.2 * h }
        m.scale.setScalar(s * Math.min(1, Math.max(0.01, Math.min(a.enter.x, b.enter.x))))
        const g = m.material.uniforms, at = j.n + (k + 1) / (LINKS + 1)
        g.glow.value = quiet || broken >= 0 && at > broken ? 0 : Math.exp(-((at - pulse) ** 2) * 9) * 0.9
        g.bad.value = middle && snapped ? 1 : a.bad * (snapped ? 0.75 : 1)
        g.dim.value = Math.min(a.dim, b.dim)
      })
    })
  }
  const draw = (dt = 0) => { place(dt); renderer.render(scene, camera) }
  // A still picture for people who asked for less motion: everything goes straight to where it would come to rest.
  const settle = () => { for (let i = 0; i < 90; i++) place(1 / 60); renderer.render(scene, camera) }
  const frame = (now) => {
    const dt = Math.min(now - last, 40) / 1000
    last = now; t += dt
    draw(dt)
    raf = requestAnimationFrame(frame)
  }
  const play = () => { cancelAnimationFrame(raf); raf = 0; if (seen && !quiet && !gone) { last = performance.now(); raf = requestAnimationFrame(frame) } }

  fit()
  await breath()
  const resize = new ResizeObserver(() => { if (gone) return; fit(); quiet ? settle() : draw() })
  const view = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; play() })
  const move = (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; const r = host.getBoundingClientRect(); mouse.y = Math.max(-1, Math.min(1, 1 - ((e.clientY - r.top) / r.height) * 2)) }
  if (!quiet && matchMedia('(hover:hover)').matches) addEventListener('pointermove', move, { passive: true })
  canvas.addEventListener('webglcontextlost', () => { gone = true; cancelAnimationFrame(raf); canvas.remove(); host.classList.remove('ready') })
  // Shaders are prepared before the first frame, so scrolling in never waits for them.
  renderer.compileAsync(scene, camera).then(() => {
    if (gone) return
    quiet ? settle() : draw()
    host.append(canvas); host.classList.add('ready')
    resize.observe(host); view.observe(host)
  })
  return {
    cut(n) { broken = n; brokeAt = quiet ? t - 9 : t; if (quiet && !gone) settle() },
    point(n) { hover = n },
    stop() {
      gone = true
      cancelAnimationFrame(raf); resize.disconnect(); view.disconnect(); removeEventListener('pointermove', move)
      clear(); [shell, ring, ...inside].forEach((g) => g.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove()
    },
  }
}
