import { BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, DynamicDrawUsage, ExtrudeGeometry, FrontSide, Group, LatheGeometry, LinearSRGBColorSpace, Mesh, PerspectiveCamera, Scene, Shape, ShapePath, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three'
import graphics, { sharp } from './graphics.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { mat } from './studio.js'
import { iconPath } from './TechIcon.jsx'
import scenes from './techScenes.js'

// One small stage that shows any technology of the menu as a moving 3D object (techScenes.js holds the objects).

// Paint, metal and glass under white lamps: a shadow is a deeper shade of the same colour, so nothing turns grey on the pale pages.
const lamps = `varying vec3 n, v; varying vec3 o; uniform float glow, bad, dim;
float lamp(vec3 r) { return smoothstep(.5, .9, r.y) * smoothstep(.8, .4, abs(r.x)) + smoothstep(.3, .1, abs(r.x + .66)) * smoothstep(.75, .3, abs(r.y - .05)) * .8; }
// White has no deeper shade of its own; it gets a blue one.
vec3 deep(vec3 c) { float w = min(c.r, min(c.g, c.b)); return (c * c * .5 + c * .22) * mix(vec3(1.), vec3(.82,.93,1.3), w); }`
const solidPaint = `${lamps} uniform vec3 paint; uniform float metal;
void main() {
  vec3 N = normalize(n), V = normalize(v), r = reflect(-V, N);
  float d = dot(N, normalize(vec3(-.35,.8,.55))) * .5 + .5, f = pow(1. - clamp(dot(N, V), 0., 1.), 3.), l = lamp(r);
  vec3 c = mix(deep(paint), paint, smoothstep(.12, .8, mix(d, r.y * .5 + .5, metal * .7)));
  c += (1. - c) * min(.9, l * mix(.3, .62, metal) + f * .14);
  c = mix(c, min(vec3(1.), paint * 1.2 + .1), min(.85, glow * .5));
  gl_FragColor = vec4(c, 1.) * dim;
}`
const glassPaint = `${lamps} uniform float back, tall; uniform vec3 low, high;
void main() {
  vec3 N = normalize(n) * (back > .5 ? -1. : 1.), V = normalize(v);
  float f = pow(1. - clamp(dot(N, V), 0., 1.), 2.4), a = back > .5 ? .26 + f * .3 : .2 + f * .5;
  vec3 c = mix(low, high, clamp(o.y / tall + .5, 0., 1.));
  a = min(1., a + glow * (.16 + f * .2)); c += (1. - c) * lamp(reflect(-V, N)) * .5;
  gl_FragColor = vec4(c * a, a) * dim;
}`
const lightPaint = `varying vec3 n, v; varying vec3 o; uniform vec3 paint; uniform float glow, bad, dim, soft;
void main() { float f = clamp(dot(normalize(n), normalize(v)), 0., 1.); float a = mix(1., pow(f, 2.2), soft); gl_FragColor = vec4(paint * a, a * .96) * dim; }`
// Light running along a tube: uv.x is the way along it.
const flowVertex = `varying float u; void main() { u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`
const flowPaint = `varying float u; uniform vec3 paint; uniform float t, n, base, dim, glow, bad; uniform float len;
void main() { float d = fract(u * n - t), k = smoothstep(1. - len, 1., d) ; float a = min(1., base + k * 1.2 + glow); gl_FragColor = vec4(paint * a, a) * dim; }`

// The paints work in screen colours, so a brand's colour arrives as it is written.
const hue = (hex) => new Color().setHex(parseInt(hex.slice(1), 16), LinearSRGBColorSpace)
export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)

// Everything a scene can be built from. Shapes are about 3.4 units across, centred on nothing at all: 0, 0, 0.
function toolkit(root) {
  const kit = {
    root, V,
    solid: (hex, o = {}) => mat(solidPaint, { paint: { value: hue(hex) }, metal: { value: o.metal || 0 }, dim: { value: o.dim ?? 1 } }),
    metal: (hex) => kit.solid(hex, { metal: 1 }),
    light: (hex, soft = 0, dim = 1) => mat(lightPaint, { paint: { value: hue(hex) }, soft: { value: soft }, dim: { value: dim } }, { depthWrite: false }),
    group: (parent = root, x = 0, y = 0, z = 0) => { const g = new Group(); g.position.set(x, y, z); parent.add(g); return g },
    add: (geo, material, parent = root, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, material); m.position.set(x, y, z); m.renderOrder = material.depthWrite ? 1 : 5; parent.add(m); return m },
    // Clear glass is drawn twice, its far side first.
    glass: (geo, hex, parent = root, x = 0, y = 0, z = 0) => {
      const g = kit.group(parent, x, y, z), c = hue(hex)
      geo.computeBoundingBox()
      const u = { low: { value: c.clone().multiply(c).lerp(c, 0.45) }, high: { value: c }, tall: { value: geo.boundingBox.max.y - geo.boundingBox.min.y }, glow: { value: 0 } }
      const back = kit.add(geo, mat(glassPaint, { ...u, back: { value: 1 } }, { side: BackSide, depthWrite: false }), g); back.renderOrder = 2
      const front = kit.add(geo, mat(glassPaint, { ...u, back: { value: 0 } }, { side: FrontSide, depthWrite: false }), g); front.renderOrder = 4
      g.glow = u.glow
      return g
    },
    box: (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)),
    ball: (r, seg = 32) => new SphereGeometry(r, seg, Math.round(seg * 0.7)),
    ring: (r, thick, arc = Math.PI * 2) => new TorusGeometry(r, thick, 14, 96, arc),
    tin: (top, bottom, h, seg = 56) => toCreasedNormals(new CylinderGeometry(top, bottom, h, seg), 0.6),
    spike: (r, h, sides) => { const g = new ConeGeometry(r, h, sides).toNonIndexed(); g.computeVertexNormals(); return g },
    lathe: (points) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), 64),
    merge: (...g) => mergeGeometries(g.map((x) => { const p = x.index ? x.toNonIndexed() : x; p.deleteAttribute('uv'); p.clearGroups(); return p })),
    plate: (points, depth = 0.2, bevel = 0.04) => { const s = new Shape(points.map(([x, y]) => new Vector2(x, y))); return kit.raise(s, depth, bevel) },
    many: (sides, r, depth = 0.2, bevel = 0.04, turn = 0) => kit.plate(Array.from({ length: sides }, (_, i) => { const a = turn + (i / sides) * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r] }), depth, bevel),
    raise: (shape, depth, bevel = 0.04) => toCreasedNormals(new ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 4, curveSegments: 18 }).translate(0, 0, -depth / 2), 0.55),
    line: (points, closed = false) => new CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : V(...p))), closed),
    // Straight from point to point, with crisp corners.
    bent: (points, closed = false) => { const all = closed ? [...points, points[0]] : points, out = []; for (let i = 0; i < all.length - 1; i++) for (let n = 0; n < 12; n++) out.push(all[i].map((v, a) => v + (all[i + 1][a] - v) * (n / 12))); if (!closed) out.push(all.at(-1)); return kit.line(out, closed) },
    tube: (curve, r = 0.04, seg = 120) => new TubeGeometry(curve, seg, r, 10, !!curve.closed),
    flow: (curve, hex, o = {}) => { const m = mat(flowPaint, { paint: { value: hue(hex) }, t: { value: 0 }, n: { value: o.n || 2 }, base: { value: o.base ?? 0.22 }, len: { value: o.len || 0.35 } }, { depthWrite: false }); m.vertexShader = flowVertex; const f = kit.add(kit.tube(curve, o.r || 0.022, o.seg || 140), m, o.parent || root); f.run = m.uniforms.t; return f },
    // A logo as raised pieces, each in its place, drawn `size` across. inner takes the letters cut out of it instead.
    logo: (name, size = 2.6, depth = 0.3, { inner = false, bevel = 0.03 } = {}) => {
      const k = size / 24, shapes = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${iconPath(name)}"/></svg>`).paths.flatMap((p) => SVGLoader.createShapes(p))
      const list = inner ? shapes.flatMap((s) => s.holes.map((h) => { const p = new ShapePath(); p.subPaths = [h]; const back = p.toShapes(true)[0] || p.toShapes(false)[0]; return back })) : shapes
      const flip = (pts) => pts.map((p) => new Vector2((p.x - 12) * k, (12 - p.y) * k))
      return list.map((s) => {
        const out = new Shape(flip(s.getPoints(20))); out.holes = (s.holes || []).map((h) => { const p = new Shape(flip(h.getPoints(20))); return p })
        const geo = kit.raise(out, depth, bevel); geo.computeBoundingBox()
        return { geo, middle: geo.boundingBox.getCenter(V()) }
      })
    },
    // A soft body along a moving line: at(u, out) gives the line, wide(u) its thickness.
    rope: (material, count = 70, sides = 14, parent = root) => {
      const g = new BufferGeometry(), pos = new Float32Array((count + 1) * (sides + 1) * 3), nor = new Float32Array(pos.length), idx = []
      for (let i = 0; i < count; i++) for (let j = 0; j < sides; j++) { const a = i * (sides + 1) + j, b = a + sides + 1; idx.push(a, a + 1, b, b, a + 1, b + 1) }
      g.setAttribute('position', new BufferAttribute(pos, 3).setUsage(DynamicDrawUsage)); g.setAttribute('normal', new BufferAttribute(nor, 3).setUsage(DynamicDrawUsage)); g.setIndex(idx)
      const m = kit.add(g, material, parent); m.frustumCulled = false
      const p = Array.from({ length: count + 1 }, () => V()), T = V(), N = V(), B = V()
      m.shape = (at, wide) => {
        for (let i = 0; i <= count; i++) at(i / count, p[i])
        for (let i = 0; i <= count; i++) {
          T.copy(p[Math.min(count, i + 1)]).sub(p[Math.max(0, i - 1)]).normalize()
          if (!i) N.set(Math.abs(T.z) < 0.9 ? 0 : 1, 0, Math.abs(T.z) < 0.9 ? 1 : 0)
          N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N)
          const r = wide(i / count)
          for (let j = 0; j <= sides; j++) { const a = (j / sides) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), o = (i * (sides + 1) + j) * 3
            nor[o] = N.x * c + B.x * s; nor[o + 1] = N.y * c + B.y * s; nor[o + 2] = N.z * c + B.z * s
            pos[o] = p[i].x + nor[o] * r; pos[o + 1] = p[i].y + nor[o + 1] * r; pos[o + 2] = p[i].z + nor[o + 2] * r }
        }
        g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true
        m.line = p
      }
      return m
    },
  }
  return kit
}

const drop = (o) => o.traverse((m) => { m.geometry?.dispose(); m.material?.dispose() })
const breath = () => new Promise((r) => setTimeout(r, 16))

// host: the element to fill. spot(w, h) says where the object goes: [centre x, centre y, radius], in pixels.
export default async function techStage(host, { quiet, spot, lost, soft }) {
  const renderer = await graphics(soft)
  const canvas = renderer.domElement, scene = new Scene(), camera = new PerspectiveCamera(20, 1, 1, 40), look = new Group()
  camera.position.z = 11
  scene.add(look)
  await breath()
  let now = null, next = null, raf = 0, last = 0, seen = true, gone = false, stopped = false, turn = 0
  const mouse = { x: 0, y: 0 }
  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    const [x, y, r] = spot(w, h)
    // Without a graphics card only the part around the object is drawn.
    const l = renderer.soft ? Math.max(0, Math.round(x - r * 2.15)) : 0, t = renderer.soft ? Math.max(0, Math.round(y - r * 2.15)) : 0, cw = (renderer.soft ? Math.min(w, Math.round(x + r * 2.15)) : w) - l, ch = (renderer.soft ? Math.min(h, Math.round(y + r * 2.15)) : h) - t
    if (renderer.soft) canvas.style.cssText = `left:${l}px;top:${t}px;width:${cw}px;height:${ch}px`
    renderer.setPixelRatio(sharp(w)); renderer.setSize(cw, ch, false)
    camera.aspect = w / h; camera.fov = (Math.atan(((1.7 / r) * h) / 2 / 11) * 360) / Math.PI
    camera.setViewOffset(w, h, w / 2 - x + l, h / 2 - y + t, cw, ch)
  }
  const build = (name) => {
    const g = new Group(); g.visible = false; look.add(g)
    const kit = toolkit(g), run = (scenes[name] || scenes.React)(kit)
    return { name, g, run, t: 0, size: { x: quiet ? 1 : 0, v: 0 } }
  }
  const step = (dt) => {
    if (next && now && now.leaving === undefined) now.leaving = 0
    if (now?.leaving !== undefined) { now.leaving += dt / 0.32; if (now.leaving >= 1) { look.remove(now.g); drop(now.g); now = null } }
    if (next && !now) { now = next; next = null; now.g.visible = true }
    if (!now) return
    now.t += dt
    const s = now.size, out = now.leaving || 0
    s.v += ((1 - s.x) * 60 - s.v * 9.5) * dt; s.x += s.v * dt
    now.run(now.t, dt)
    now.g.scale.setScalar(Math.max(0.001, s.x * (1 - out * out)))
    now.g.rotation.set(0, (1 - s.x) * -1.5 + out * out * 1.3, 0)
    look.rotation.x += (mouse.y * -0.16 - look.rotation.x) * Math.min(1, dt * 4); look.rotation.y += (mouse.x * 0.3 - look.rotation.y) * Math.min(1, dt * 4)
  }
  const draw = () => renderer.render(scene, camera)
  const settle = () => { if (next) { if (now) { look.remove(now.g); drop(now.g) } now = next; next = null; now.g.visible = true; now.size.x = 1; now.t = 2.4 } if (now) { for (let i = 0; i < 60; i++) now.run(now.t += 1 / 60, 1 / 60); draw() } }
  const frame = (time) => { const dt = Math.min(time - last, 40) / 1000; last = time; step(dt); draw(); raf = requestAnimationFrame(frame) }
  const play = () => { cancelAnimationFrame(raf); raf = 0; if (seen && !quiet && !gone && (now || next)) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  const resize = new ResizeObserver(() => { if (!gone) { fit(); draw() } })
  const view = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; play() })
  const move = (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = 1 - (e.clientY / innerHeight) * 2 }
  if (!quiet && matchMedia('(hover:hover)').matches) addEventListener('pointermove', move, { passive: true })
  canvas.addEventListener('webglcontextlost', () => { gone = true; cancelAnimationFrame(raf); canvas.remove(); host.classList.remove('ready'); if (!stopped) lost?.() })
  fit(); resize.observe(host); view.observe(host)
  return {
    get dead() { return gone },
    async show(name) {
      const mine = ++turn
      if ((next || now)?.name === name && now?.leaving === undefined) return
      await breath()
      if (gone || mine !== turn) return
      const made = build(name)
      // Its shaders are prepared before it steps on, so the change never stutters.
      made.g.visible = true
      // A driver that never gets them ready is treated like one that is not there.
      const late = await Promise.race([renderer.compileAsync(made.g, camera, scene), new Promise((r) => setTimeout(r, 5000, 'late'))])
      if (late === 'late' && !gone && mine === turn) throw new Error('The graphics card does not answer')
      if (gone || mine !== turn) { look.remove(made.g); drop(made.g); return }
      made.g.visible = false
      if (next) { look.remove(next.g); drop(next.g) }
      next = made
      if (quiet) settle()
      if (!canvas.isConnected) { host.append(canvas); host.classList.add('ready') }
      if (!raf) play()
    },
    stop() { gone = stopped = true; cancelAnimationFrame(raf); resize.disconnect(); view.disconnect(); removeEventListener('pointermove', move); for (const x of [now, next]) if (x) drop(x.g); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); host.classList.remove('ready') },
  }
}
