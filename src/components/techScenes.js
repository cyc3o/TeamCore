// Every technology in the menu as one moving object, each doing what that technology is known for.
// A scene builds its parts from the kit (techStage.js) and returns what happens at each moment t, in seconds.

const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos
const mix = (a, b, k) => a + (b - a) * k
const clamp = (x) => Math.min(1, Math.max(0, x))
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k) }
// 0 to 1 with a small overshoot, as if on a spring
const pop = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.5 * x) * cos(9 * x) * (1 - x))
const wrap = (x, n = 1) => ((x % n) + n) % n
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const parts = (k, name, size, depth, paint, parent, o) => k.logo(name, size, depth, o).map((p, i) => Object.assign(k.add(p.geo, typeof paint === 'function' ? paint(i) : paint, parent), { middle: p.middle }))
const loop = (k, a, b, tilt = 0) => k.line(times(48, (i) => { const u = (i / 48) * TAU, x = cos(u) * a, y = sin(u) * b; return [x * cos(tilt) - y * sin(tilt), x * sin(tilt) + y * cos(tilt), 0] }), true)

// An atom of components: each electron is a small block on its own orbit.
const React = (k, size = 1, parent = k.root) => {
  const all = k.group(parent); all.scale.setScalar(size)
  const core = k.add(k.ball(0.27), k.solid('#1fb4ea'), all)
  const halo = k.add(k.ball(0.62), k.light('#61dafb', 1, 0.5), all)
  const orbits = times(3, (i) => {
    const g = k.group(all), path = loop(k, 1.62, 0.6)
    k.add(k.tube(path, 0.034, 160), k.solid('#12a2d6'), g)
    const trail = k.flow(path, '#2f55e8', { r: 0.045, n: 1, base: 0, len: 0.4, parent: g })
    return { g, path, trail, bit: k.add(k.box(0.21, 0.21, 0.21, 0.05), k.solid('#2f6bff'), g), at: i / 3 }
  })
  return (t) => {
    all.rotation.set(0.25 + sin(t * 0.5) * 0.18, sin(t * 0.4) * 0.5, 0)
    core.scale.setScalar(1 + sin(t * 2.4) * 0.05); halo.scale.setScalar(1 + sin(t * 2.4) * 0.12)
    orbits.forEach((o, i) => { const u = wrap(t * 0.24 + o.at); o.g.rotation.set(sin(t * 0.35 + i) * 0.3, 0, (i * PI) / 3); o.path.getPoint(u, o.bit.position); o.bit.rotation.set(t * 1.6, t * 1.2 + i, 0); o.trail.run.value = u })
  }
}

const scenes = {
  React,

  // Pages arrive already rendered and slide in behind the mark.
  'Next.js': (k) => {
    const all = k.group(), dial = k.group(all)
    k.add(k.tin(1.12, 1.12, 0.24).rotateX(PI / 2), k.solid('#141a33'), dial); k.add(k.ring(1.14, 0.05), k.metal('#6f8cff'), dial)
    const n = k.group(dial, 0, 0, 0.2), letter = [[[-0.56, 0.6], [-0.56, -0.6], [-0.38, -0.6], [-0.38, 0.6]], [[-0.56, 0.6], [0.52, -0.86], [0.68, -0.76], [-0.34, 0.6]], [[0.38, 0.6], [0.38, -0.14], [0.56, -0.38], [0.56, 0.6]]].map((p) => k.add(k.plate(p, 0.14, 0.015), k.solid('#ffffff'), n))
    const beam = k.flow(k.line(times(40, (i) => [cos((i / 40) * TAU) * 1.3, sin((i / 40) * TAU) * 1.3, 0]), true), '#2f55e8', { n: 1, r: 0.03, base: 0.08, len: 0.5, parent: all })
    const pages = times(4, (i) => {
      const g = k.group(all); k.glass(k.box(1.5, 1.05, 0.07, 0.07), '#5f82ff', g); k.add(k.box(1.3, 0.09, 0.05, 0.02), k.solid('#ffffff'), g, 0, 0.38, 0.05)
      const lines = times(3, (n) => k.add(k.box([0.9, 0.62, 0.76][n], 0.1, 0.05, 0.04), k.solid(n ? '#7f9bff' : '#4971ff'), g, [-0.2, -0.34, -0.27][n], 0.12 - n * 0.22, 0.05))
      return { g, lines, side: i % 2 ? 1 : -1, at: i / 4 }
    })
    return (t) => {
      all.rotation.set(0.08 + sin(t * 0.6) * 0.06, sin(t * 0.45) * 0.38, 0); beam.run.value = t * 0.35
      letter.forEach((m) => (m.position.z = 0.05 + sin(t * 1.5) * 0.04))
      for (const p of pages) { const u = wrap(t * 0.13 + p.at), here = pop(u * 3.2), away = smooth(0.8, 1, u)
        p.g.position.set(p.side * mix(3.2, 1.25, here), mix(0.2, p.at > 0.4 ? -0.62 : 0.62, here) + away * 0.6, -0.75 - away * 1.6); p.g.rotation.set(0, p.side * mix(-1.2, -0.32, here), 0); p.g.scale.setScalar(Math.max(0.001, smooth(0, 0.08, u) * (1 - away)))
        p.lines.forEach((l, n) => { const w = pop((u - 0.14 - n * 0.05) * 6); l.scale.x = Math.max(0.01, w) }) }
    }
  },

  // One change at the heart, and the ripple of V's updates around it.
  'Vue.js': (k) => {
    const v = (w, h, cut, top) => [[-w, top], [-w + cut, top], [0, top - h + cut * 1.75], [w - cut, top], [w, top], [0, top - h]]
    const all = k.group(); all.position.y = 0.05
    const outer = k.add(k.plate(v(1.5, 2.6, 0.6, 1.28), 0.34), k.solid('#42b883'), all), inner = k.add(k.plate(v(0.9, 1.56, 0.5, 1.28), 0.34), k.solid('#35495e'), all)
    const waves = times(4, (i) => { const p = v(1.5, 2.6, 0.02, 1.28); return { m: k.add(k.tube(k.bent([[-1.5, 1.28, 0], [0, -1.32, 0], [1.5, 1.28, 0]]), 0.026, 90), k.light('#2fbf83'), all), at: i / 4, p } })
    return (t) => {
      const beat = Math.exp(-wrap(t, 2.4) * 3)
      all.rotation.set(0.05, sin(t * 0.55) * 0.55, 0); outer.position.z = sin(t * 1.1) * 0.06; inner.position.z = 0.3 + sin(t * 1.1 + 1) * 0.16 + beat * 0.3; inner.material.uniforms.glow.value = beat * 1.2; outer.material.uniforms.glow.value = Math.exp(-(Math.max(0, wrap(t, 2.4) - 0.2)) * 3) * 0.5
      for (const w of waves) { const u = wrap(t / 2.4 + w.at); w.m.position.z = -0.2 - u * 1.9; w.m.scale.setScalar(1 + u * 0.55); w.m.material.uniforms.dim.value = sin(u * PI) * 0.75 }
    }
  },

  // The shield comes apart into its modules and locks back together.
  Angular: (k) => {
    const all = k.group(), hues = ['#f0386b', '#a63cff', '#ff5a9d', '#6f4bff', '#ff7ac0']
    const p = parts(k, 'Angular', 2.7, 0.42, (i) => k.solid(hues[i]), all, { bevel: 0.05 })
    const ring = k.flow(loop(k, 1.95, 1.95), '#a63cff', { n: 3, base: 0.06, parent: all }), core = k.add(k.ball(0.5), k.light('#ff6ad5', 1, 0.9), all)
    return (t) => {
      const u = wrap(t, 5.5), open = smooth(2.2, 3, u) - pop((u - 3.9) / 0.9)
      const e = clamp(open)
      all.rotation.set(0.1, sin(t * 0.5) * 0.6, 0); ring.rotation.set(1.15, 0, t * 0.3); ring.run.value = t * 0.4; core.material.uniforms.dim.value = e * 1.2
      p.forEach((m, i) => { m.position.copy(m.middle).multiplyScalar(open * 0.62); m.position.z = open * (i % 2 ? 0.7 : -0.4); m.rotation.set(0, open * (i % 2 ? 0.7 : -0.7), open * 0.25) })
    }
  },

  // Loose blocks turn over until every one of them fits the type.
  TypeScript: (k) => {
    const all = k.group(), tiles = times(25, (i) => ({ m: k.add(k.box(0.5, 0.5, 0.3, 0.07), k.solid('#3178c6'), all), x: (i % 5) - 2, y: Math.floor(i / 5) - 2, r: sin(i * 78.2) }))
    const text = parts(k, 'TypeScript', 2.62, 0.14, k.solid('#ffffff'), k.group(all, 0, 0, 0.24), { inner: true })
    return (t) => {
      const u = wrap(t, 6.5)
      all.rotation.set(0.12 + sin(t * 0.5) * 0.08, sin(t * 0.42) * 0.5 - 0.1, 0)
      for (const b of tiles) { const d = (b.x - b.y + 4) * 0.09, loose = 1 - pop((u - 0.2 - d) / 1.1) + smooth(5.4 + d * 0.5, 6.2 + d * 0.3, u); b.m.position.set(b.x * 0.525 * (1 + loose * 0.32), b.y * 0.525 * (1 + loose * 0.32), loose * b.r * 1.1); b.m.rotation.set(loose * PI * (b.r > 0 ? 1 : -1), loose * b.r * 2, 0); b.m.material.uniforms.glow.value = Math.exp(-(((u - 2.4) * 2.4 - d * 5) ** 2)) * 0.9 }
      text.forEach((m, i) => { const s = pop((u - 1.7 - i * 0.16) / 0.8) * (1 - smooth(5.2, 5.5, u)); m.scale.set(1, 1, Math.max(0.001, s)); m.position.z = (1 - s) * -0.4; m.visible = s > 0.02 })
    }
  },

  // The event loop: requests fly in from every node, touch the centre and leave again without waiting.
  'Node.js': (k) => {
    const all = k.group(), heart = k.group(all)
    const shell = k.glass(k.many(6, 1.0, 0.62, 0.08, PI / 2), '#3f9f2c', heart), mark = parts(k, 'Node.js', 1.5, 0.2, k.solid('#ffffff'), heart, { bevel: 0.02 })
    const nodes = times(7, (i) => { const a = (i / 7) * TAU + 0.3, r = i % 2 ? 1.85 : 1.6, p = k.V(cos(a) * r, sin(a) * r * 0.86, sin(i * 2.3) * 0.75); const g = k.group(all); g.position.copy(p); return { p, g, m: k.add(k.many(6, 0.2 + (i % 3) * 0.05, 0.16, 0.03, PI / 2), k.solid(i % 2 ? '#8cd66f' : '#4c9a3c'), g), lit: 0 } })
    nodes.forEach((n, i) => { n.line = k.flow(k.line([n.p, n.p.clone().multiplyScalar(0.55).add(k.V(0, 0.08, 0.1)), k.V(0, 0, 0)]), '#3fae2a', { n: 1, base: 0.16, r: 0.02, len: 0.3, seg: 40, parent: all }); k.flow(k.line([n.p, nodes[(i + 1) % 7].p.clone().add(n.p).multiplyScalar(0.53), nodes[(i + 1) % 7].p]), '#5c9f49', { n: 1, base: 0.14, r: 0.014, seg: 40, parent: all }) })
    const calls = times(4, (i) => ({ m: k.add(k.ball(0.085, 16), k.light('#e9ffdc'), all), halo: k.add(k.ball(0.24, 20), k.light('#5fd837', 1, 0.8), all), at: i / 4, n: 0 }))
    return (t) => {
      all.rotation.set(sin(t * 0.4) * 0.16, sin(t * 0.32) * 0.5, 0)
      let hit = 0
      for (const c of calls) { const w = t * 0.62 + c.at, u = wrap(w), turn = Math.floor(w), a = nodes[(turn * 3 + c.at * 8) % 7 | 0], b = nodes[(turn * 3 + c.at * 8 + 4) % 7 | 0], near = u < 0.5
        const s = near ? a : b, d = near ? 1 - smooth(0, 0.5, u) : smooth(0.5, 1, u); c.m.position.copy(s.p).multiplyScalar(d); c.m.position.z += (1 - d) * 0.45; c.halo.position.copy(c.m.position); hit = Math.max(hit, 1 - Math.abs(u - 0.5) * 7); if (u > 0.93) b.lit = 1 }
      shell.glow.value = Math.max(0, hit) * 0.55; heart.rotation.z = sin(t * 0.5) * 0.08; heart.scale.setScalar(1 + Math.max(0, hit) * 0.04); mark.forEach((m) => (m.position.z = 0.42))
      nodes.forEach((n, i) => { n.lit *= 0.94; n.m.material.uniforms.glow.value = n.lit * 2; n.m.rotation.set(0, sin(t + i) * 0.5, t * 0.3); n.g.scale.setScalar(1 + n.lit * 0.35); n.line.run.value = -t * 0.6 + i * 0.3 })
    }
  },

  // Two real pythons wind around each other and around the mark.
  Python: (k) => {
    const all = k.group(), mark = k.group(all); all.scale.setScalar(0.86)
    const logo = parts(k, 'Python', 1.7, 0.3, (i) => k.solid(i ? '#ffd43b' : '#4b8bbe'), mark, { bevel: 0.05 })
    const at = (u, out) => { const a = u * TAU, b = a * 4; return out.set((1.42 + 0.34 * cos(b)) * cos(a), (1.42 + 0.34 * cos(b)) * sin(a), 0.42 * sin(b)) }
    const snakes = [['#4b9be0', '#1f4f86', 0], ['#ffd43b', '#c98a00', 0.5]].map(([hue, dark, off]) => {
      const body = k.rope(k.solid(hue), 130, 14, all), head = k.group(all)
      k.add(k.ball(0.2, 24).scale(1.35, 0.72, 1), k.solid(hue), head, 0.12)
      for (const s of [-1, 1]) { k.add(k.ball(0.058, 14), k.solid('#ffffff'), head, 0.2, 0.09, s * 0.125); k.add(k.ball(0.032, 12), k.solid('#0a0e20'), head, 0.24, 0.108, s * 0.142) }
      const spots = times(12, () => k.add(k.ball(0.075, 12), k.solid(dark), all)), tongue = k.add(k.box(0.22, 0.012, 0.03, 0.005), k.solid('#ff5470'), head, 0.46)
      return { body, head, spots, tongue, off }
    })
    const A = k.V(), B = k.V()
    return (t) => {
      all.rotation.set(sin(t * 0.4) * 0.22, sin(t * 0.33) * 0.45, 0); mark.rotation.y = sin(t * 0.7) * 0.5; logo.forEach((m, i) => (m.position.z = sin(t * 1.3 + i * PI) * 0.07))
      for (const s of snakes) {
        const start = t * 0.075 + s.off, wide = (u) => 0.15 * Math.pow(sin(PI * Math.min(0.5, 0.06 + u * 0.9)), 0.7) * (u > 0.9 ? 1 - (u - 0.9) * 2.4 : 1)
        const path = (u, out) => { at(start + (u - 1) * 0.43, out); out.multiplyScalar(1 + sin(u * 26 - t * 3.2) * 0.02); return out }
        s.body.shape(path, wide)
        path(1, A); path(1.012, B); s.head.position.copy(A); s.head.quaternion.setFromUnitVectors(k.V(1, 0, 0), B.sub(A).normalize())
        s.tongue.scale.x = Math.max(0.01, sin(t * 9 + s.off * 5) * (sin(t * 1.1 + s.off * 6) > 0.4 ? 1 : 0))
        s.spots.forEach((m, i) => { const u = 0.12 + i * 0.07, n = Math.round(u * 130), p = s.body.line[n]; m.position.copy(p); m.position.z += wide(u) * 0.62; const l = Math.hypot(p.x, p.y) || 1; m.position.x += (p.x / l) * wide(u) * 0.3; m.position.y += (p.y / l) * wide(u) * 0.3 })
      }
    }
  },

  // PHP's own mascot, the blue elephant, out for a walk.
  PHP: (k) => {
    const all = k.group(), body = k.group(all), skin = '#7f8bff', dark = '#5c68ea'
    k.add(k.ball(1, 48).scale(1.12, 0.86, 0.78), k.solid(skin), body)
    const head = k.group(body, 1.0, 0.42, 0)
    k.add(k.ball(0.58, 40).scale(1, 1, 0.95), k.solid(skin), head)
    const ears = [-1, 1].map((s) => { const g = k.group(head, -0.16, 0.12, s * 0.42); k.add(k.ball(0.5, 32).scale(0.82, 1, 0.13), k.solid(dark), g, -0.16, -0.06, s * 0.2); return { g, s } })
    for (const s of [-1, 1]) { k.add(k.ball(0.07, 16), k.solid('#ffffff'), head, 0.42, 0.16, s * 0.36); k.add(k.ball(0.042, 14), k.solid('#0a0e20'), head, 0.46, 0.17, s * 0.4); const tusk = k.rope(k.solid('#ffffff'), 16, 10, head); tusk.shape((u, o) => o.set(0.4 + u * 0.42, -0.26 - sin(u * 2) * 0.12 + u * 0.12, s * 0.24), (u) => 0.055 * (1.02 - u)) }
    const legs = [[0.55, 0.4], [0.62, -0.4], [-0.55, 0.4], [-0.5, -0.4]].map(([x, z], i) => { const g = k.group(body, x, -0.45, z); k.add(k.tin(0.24, 0.27, 0.8, 32), k.solid(dark), g, 0, -0.36); return { g, at: [0, PI, PI, 0][i] } })
    const trunk = k.rope(k.solid(skin), 34, 16, head), tail = k.rope(k.solid(dark), 20, 8, body)
    const word = parts(k, 'PHP', 2.0, 0.1, k.solid('#ffffff'), k.group(body, -0.12, 0, 0.74), { inner: true, bevel: 0.015 })
    const floor = k.flow(loop(k, 1.75, 0.5), '#5a63f0', { n: 3, base: 0.1, parent: all }); floor.position.y = -1.36; floor.rotation.x = 0.35
    return (t) => {
      const w = t * 3.4
      all.rotation.set(0.1, -0.42 + sin(t * 0.4) * 0.3, 0); body.position.y = Math.abs(sin(w)) * 0.06; body.rotation.z = sin(w) * 0.02; head.rotation.z = sin(w * 0.5) * 0.06
      legs.forEach((l) => (l.g.rotation.z = sin(w + l.at) * 0.38)); ears.forEach((e) => (e.g.rotation.y = e.s * (0.15 + Math.abs(sin(t * 1.5)) * 0.5)))
      const lift = smooth(0.1, 0.9, sin(t * 0.7))
      trunk.shape((u, o) => o.set(0.45 + sin(u * 2.4) * 0.42 + lift * u * 0.28, -0.1 - u * (1.05 - lift * 1.3) - sin(u * 3) * lift * 0.35, sin(t * 1.6 + u * 3) * 0.09 * u), (u) => 0.2 * (1 - u * 0.62))
      tail.shape((u, o) => o.set(-1.05 - u * 0.3, 0.2 - u * 0.6, sin(t * 3 + u * 3) * 0.2 * u), (u) => (u > 0.8 ? 0.06 : 0.035)); floor.run.value = -t * 0.3; word.forEach((m) => (m.visible = true))
    }
  },

  // The frame is put up block by block until the mark stands.
  Laravel: (k) => {
    const all = k.group(), s = 0.82, edge = k.solid('#ff4b3e'), frame = (g) => { for (const a of [-1, 1]) for (const b of [-1, 1]) { const h = s / 2; k.add(k.box(s + 0.05, 0.055, 0.055, 0.02), edge, g, 0, a * h, b * h); k.add(k.box(0.055, s + 0.05, 0.055, 0.02), edge, g, a * h, 0, b * h); k.add(k.box(0.055, 0.055, s + 0.05, 0.02), edge, g, a * h, b * h, 0) } }
    const cells = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [0, 2, 0], [2, 1, -1]].map(([x, y, z], i) => { const g = k.group(all); const glass = k.glass(k.box(s * 0.94, s * 0.94, s * 0.94, 0.05), '#ff5a4d', g); frame(g); return { g, glass, x: (x - 1) * s, y: (y - 0.95) * s, z: (z + 0.3) * s, i } })
    return (t) => {
      const u = wrap(t, 7)
      all.rotation.set(0.5, -0.72 + sin(t * 0.4) * 0.28, 0)
      for (const c of cells) { const here = pop((u - 0.1 - c.i * 0.28) / 1.1), off = smooth(6 + c.i * 0.08, 6.5 + c.i * 0.08, u); c.g.position.set(c.x, c.y + (1 - here) * 2.4 + off * 1.6, c.z); c.g.rotation.y = (1 - here) * 2 + off * 1.5; c.g.scale.setScalar(Math.max(0.001, clamp(here * 2) * (1 - off))); c.glass.glow.value = Math.exp(-((u - 3.4 - c.i * 0.18) ** 2) * 14) * 1.1 }
    }
  },

  // A sphere of connected services, with data jumping from point to point.
  '.NET': (k) => {
    const all = k.group(), ball = k.group(all), lines = '#8a5cf5'
    for (let i = 0; i < 6; i++) { const m = k.add(k.ring(1.5, 0.017), k.metal(lines), ball); m.rotation.y = (i / 6) * PI }
    for (const y of [-0.95, -0.5, 0, 0.5, 0.95]) { const m = k.add(k.ring(Math.sqrt(2.25 - y * y), 0.017), k.metal(lines), ball, 0, y); m.rotation.x = PI / 2 }
    const dots = times(26, (i) => { const a = i * 2.39996, y = 1 - ((i + 0.5) / 26) * 2, r = Math.sqrt(1 - y * y); return { m: k.add(k.ball(0.06, 14), k.solid('#7a3cf0'), ball, cos(a) * r * 1.5, y * 1.5, sin(a) * r * 1.5) } })
    const jumps = times(5, (i) => ({ f: k.flow(k.line([dots[i * 5].m.position, dots[i * 5].m.position.clone().add(dots[(i * 5 + 8) % 26].m.position).multiplyScalar(0.5).setLength(2.1), dots[(i * 5 + 8) % 26].m.position]), '#c03cf0', { n: 1, base: 0.05, r: 0.024, len: 0.4, seg: 50, parent: ball }), at: i / 5 }))
    k.add(k.ball(1.42, 48), k.light('#8f6bff', 1, 0.45), all)
    const word = parts(k, '.NET', 2.1, 0.24, k.solid('#512bd4'), k.group(all, 0, 0, 0.2))
    return (t) => { all.rotation.x = 0.16; ball.rotation.y = t * 0.32; jumps.forEach((j) => (j.f.run.value = t * 0.5 + j.at)); dots.forEach((d, i) => { const g = Math.max(0, sin(t * 1.8 + i * 1.7)) ** 6; d.m.material.uniforms.glow.value = g; d.m.scale.setScalar(1 + g * 0.8) }); word.forEach((m, i) => (m.position.y = sin(t * 1.4 - i * 0.6) * 0.05)); }
  },

  // A fresh cup of it.
  Java: (k) => {
    const all = k.group(); all.position.y = -0.35; all.scale.setScalar(0.92)
    k.add(k.lathe([[0, -0.86], [0.52, -0.86], [0.62, -0.8], [0.88, -0.3], [0.98, 0.3], [1.0, 0.62], [0.95, 0.65], [0.91, 0.6], [0.88, 0.3], [0.78, -0.26], [0.5, -0.68], [0, -0.7]]), k.solid('#3f86bf'), all)
    const coffee = k.add(k.tin(0.9, 0.86, 0.05), k.solid('#5a2f1c'), all, 0, 0.44), foam = k.add(k.ring(0.45, 0.03), k.solid('#c98a5a'), all, 0, 0.475); foam.rotation.x = PI / 2
    const grip = k.rope(k.solid('#3f86bf'), 40, 14, all); grip.shape((u, o) => o.set(0.9 + sin(u * PI) * 0.56, 0.36 - u * 0.78, 0), () => 0.09)
    k.add(k.lathe([[0, -0.98], [0.9, -0.98], [1.5, -0.8], [1.52, -0.75], [0.88, -0.9], [0, -0.9]]), k.solid('#f58219'), all)
    const band = k.add(k.ring(0.965, 0.035), k.solid('#ffffff'), all, 0, 0.12); band.rotation.x = PI / 2
    const steam = times(3, (i) => ({ m: k.rope(k.light(['#ff9a3c', '#ffb357', '#ff7a1a'][i], 1, 0.9), 60, 10, all), i }))
    const beans = times(7, (i) => { const g = k.group(all); k.add(k.ball(0.13, 20).scale(1.35, 0.8, 0.95), k.solid('#7a4326'), g); k.add(k.box(0.28, 0.02, 0.03, 0.01), k.solid('#3b1c0e'), g, 0, 0.1); return { g, a: (i / 7) * TAU } })
    return (t) => {
      all.rotation.set(0.42, sin(t * 0.5) * 0.35, sin(t * 0.8) * 0.02); foam.scale.setScalar(0.7 + sin(t * 1.4) * 0.25); coffee.rotation.y = t
      steam.forEach(({ m, i }) => { m.shape((u, o) => o.set((i - 1) * 0.34 + sin(u * 6 - t * 1.9 + i * 1.7) * 0.2 * (0.3 + u), 0.5 + u * 1.75, cos(u * 5 - t * 1.4 + i) * 0.16 * u), (u) => 0.085 * sin(PI * Math.min(1, u * 0.96 + 0.04)) + 0.002) })
      beans.forEach((b, i) => { const a = b.a + t * 0.35; b.g.position.set(cos(a) * 1.78, -0.45 + sin(t * 1.1 + i * 2) * 0.22 + sin(a) * 0.1, sin(a) * 1.3); b.g.rotation.set(t + i, t * 0.7, i) })
    }
  },

  // The React atom, running natively: it steps out of the phone.
  'React Native': (k) => {
    const all = k.group(), phone = k.group(all)
    k.add(k.box(1.6, 3.0, 0.2, 0.1), k.solid('#1d2540'), phone); k.add(k.box(1.46, 2.86, 0.05, 0.02), k.solid('#dff3ff'), phone, 0, 0, 0.095); k.add(k.box(0.42, 0.1, 0.03, 0.015), k.solid('#000000'), phone, 0, 1.26, 0.125)
    const rows = times(3, (i) => k.add(k.box([1.1, 0.8, 0.95][i], 0.13, 0.04, 0.02), k.solid(['#1fa8e0', '#8fb8ea', '#8fb8ea'][i]), phone, [0, -0.15, -0.075][i], -0.75 - i * 0.24, 0.14))
    const second = k.group(all); k.glass(k.box(1.6, 3.0, 0.16, 0.08), '#2fb0e8', second)
    const atom = k.group(all), run = React(k, 0.62, atom), glow = k.add(k.ball(0.9), k.light('#61dafb', 1, 0.4), phone, 0, 0.35, 0)
    return (t) => { const out = 0.5 + 0.5 * sin(t * 0.8 - 1.2); all.rotation.set(0.08, -0.42 + sin(t * 0.45) * 0.4, 0.05); phone.position.y = sin(t * 0.9) * 0.05; second.position.set(0.62, -0.1 + sin(t * 0.9 + 1) * 0.06, -0.7); second.rotation.z = -0.1; run(t); atom.position.set(0, 0.35, 0.35 + out * 0.75); atom.scale.setScalar(1 + out * 0.35); rows.forEach((r, i) => (r.scale.x = 0.75 + 0.25 * sin(t * 1.4 + i))); glow.material.uniforms.dim.value = 0.4 - out * 0.2 }
  },

  // It flutters: the panels beat like wings, with a small flock behind.
  Flutter: (k) => {
    const q = (list) => list.map(([x, y]) => [(x - 12) * 0.115, (12 - y) * 0.115]), shape = { a: [[14.3, 0], [21.7, 0], [6, 15.7], [2.3, 12]], b: [[14.3, 11.1], [21.7, 11.1], [11.6, 21.2], [7.9, 17.5]], c: [[11.6, 21.2], [15.3, 17.5], [21.7, 24], [14.3, 24]] }
    const bird = (parent, z) => { const g = k.group(parent), m = [['a', '#3dbbf6'], ['b', '#3dbbf6'], ['c', '#0a5fae']].map(([s, hue]) => k.add(k.plate(q(shape[s]).reverse(), z, 0.03), k.solid(hue), g)); return { g, m } }
    const all = k.group(), big = bird(all, 0.24), flock = times(5, (i) => ({ ...bird(all, 0.4), i }))
    return (t) => {
      const flap = sin(t * 2.6)
      all.rotation.set(0.05, sin(t * 0.45) * 0.45, 0); big.g.position.y = flap * -0.09
      const beat = (m, f) => { m[0].rotation.set(f * 0.28, f * 0.42, 0); m[0].position.z = Math.abs(f) * 0.12; m[1].rotation.set(f * -0.3, f * 0.42, 0); m[2].rotation.set(f * -0.3, f * -0.36, 0); m[1].position.z = 0.02 }
      beat(big.m, flap)
      flock.forEach((b) => { const a = t * 0.35 + (b.i / 5) * TAU; b.g.position.set(cos(a) * 1.75, sin(a * 2) * 0.55 + sin(a) * 0.8, sin(a) * 0.9 - 0.7); b.g.scale.setScalar(0.17 + (b.i % 3) * 0.035); beat(b.m, sin(t * 6 + b.i * 2)); b.g.rotation.z = -cos(a) * 0.4 })
    }
  },

  // The swift itself, in flight.
  Swift: (k) => {
    const all = k.group(), bird = k.group(all), wings = parts(k, 'Swift', 3.1, 0.2, k.solid('#fb5a2c'), bird, { inner: true, bevel: 0.05 })
    const small = times(2, (i) => { const g = k.group(all); parts(k, 'Swift', 3.1, 0.2, k.solid(i ? '#ff8a3c' : '#ff6f45'), g, { inner: true, bevel: 0.05 }); return g })
    const trails = times(5, (i) => ({ m: k.rope(k.light(i % 2 ? '#ff6a3d' : '#ffa45c', 0, 0.5), 50, 6, all), i }))
    const path = (t, o) => { o.set(sin(t * 0.75) * 0.42, sin(t * 1.5) * 0.3, cos(t * 0.75) * 0.5); return o }, A = k.V()
    return (t) => {
      path(t, bird.position); bird.rotation.set(sin(t * 1.5) * 0.35, sin(t * 0.75) * 0.65, cos(t * 1.5) * 0.22); wings.forEach((m) => (m.scale.z = 1 + sin(t * 5) * 0.2)); all.rotation.y = sin(t * 0.3) * 0.2
      small.forEach((g, i) => { path(t - 0.6 - i * 0.5, g.position); g.position.x += i ? 1.35 : -1.45; g.position.y += i ? 0.95 : -0.95; g.position.z -= 0.9; g.scale.setScalar(0.27 - i * 0.06); g.rotation.set(sin(t * 1.5 - 1) * 0.5, sin(t * 0.75 - i) * 0.8, cos(t * 1.5) * 0.3) })
      trails.forEach(({ m, i }) => m.shape((u, o) => { path(t - u * 1.1, A); const s = (i - 2) * 0.3; return o.set(A.x - u * 2.5 + 0.3 + s * 0.3, A.y + u * 1.0 + s + sin(u * 7 - t * 4 + i) * 0.05 * u, A.z - 0.3 - u * 0.6) }, (u) => 0.022 * sin(PI * Math.min(1, u + 0.02)) + 0.001))
    }
  },

  // One sheet, three folds: the K closes and opens like a paper model.
  Kotlin: (k) => {
    const all = k.group(), s = 1.32, tri = (a, b, c, hue) => { const mx = (a[0] + b[0] + c[0]) / 3, my = (a[1] + b[1] + c[1]) / 3, g = k.group(all); k.add(k.plate([a, b, c].map(([x, y]) => [(x - mx) * s * 0.985, (y - my) * s * 0.985]), 0.32, 0.04), k.solid(hue), g); return { g, x: mx * s, y: my * s } }
    const p = [tri([-1, 1], [-1, -1], [0, 0], '#7f52ff'), tri([-1, 1], [0, 0], [1, 1], '#e0439a'), tri([-1, -1], [1, -1], [0, 0], '#c13ce8')], ghost = times(3, (i) => k.add(k.tube(k.bent([[-1.36, 1.36, 0], [-1.36, -1.36, 0], [1.36, -1.36, 0], [0, 0, 0], [1.36, 1.36, 0]], true), 0.016, 240), k.light('#9a4dff', 0, 0.4), all))
    return (t) => {
      const u = wrap(t, 5), e = 1 - pop(u / 1.3) + smooth(4.1, 4.9, u)
      all.rotation.set(0.06, sin(t * 0.5) * 0.6, 0)
      p.forEach((q, i) => { const a = [PI, PI / 2, -PI / 2][i]; q.g.position.set(q.x + cos(a) * e * 0.75, q.y + sin(a) * e * 0.75, sin(e * PI * 0.5) * (i - 1) * 0.8); q.g.rotation.set(i ? e * PI * (i > 1 ? -1 : 1) : 0, i ? 0 : e * -PI, e * 0.6) })
      ghost.forEach((g, i) => { const w = wrap(t * 0.3 + i / 3); g.position.z = -0.3 - w * 1.7; g.scale.setScalar(1.02 + w * 0.35); g.material.uniforms.dim.value = sin(w * PI) * 0.45 })
    }
  },

  // Tensors pass through the layers and light up what they activate.
  TensorFlow: (k) => {
    const all = k.group(), mark = k.group(all, 0, 0, 0.75), logo = parts(k, 'TensorFlow', 1.75, 0.34, (i) => k.solid(i ? '#ffa800' : '#ff6f00'), mark, { bevel: 0.03 })
    const cells = [], N = 5
    for (let l = 0; l < 3; l++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) cells.push({ m: k.add(k.box(0.36, 0.36, 0.12, 0.05), k.solid(l === 1 ? '#ff9a33' : '#ffb75e'), all, (x - 2) * 0.56, (y - 2) * 0.56, 0.1 - l * 0.75), x: x - 2, y: y - 2, l })
    const rays = times(9, (i) => { const a = i * 2.4, r = 0.35 + (i % 4) * 0.28; return { m: k.add(k.ball(0.055, 12), k.light('#ff5a1f'), all), x: cos(a) * r, y: sin(a) * r, at: i / 9 } })
    return (t) => {
      all.rotation.set(-0.22, -0.55 + sin(t * 0.4) * 0.35, 0.03); logo.forEach((m, i) => (m.position.x = (i ? 1 : -1) * (0.02 + Math.max(0, sin(t * 1.1)) * 0.09)))
      for (const c of cells) { const wave = sin(t * 2.2 + c.l * 1.5 + Math.hypot(c.x - sin(t * 0.7) * 1.5, c.y - cos(t * 0.6) * 1.5) * -1.4), g = Math.max(0, wave) ** 3; c.m.material.uniforms.glow.value = g * 1.5; c.m.position.z = 0.1 - c.l * 0.75 + g * 0.16 }
      for (const r of rays) { const u = wrap(t * 0.45 + r.at); r.m.position.set(r.x, r.y, mix(-2.2, 1.2, u)); r.m.material.uniforms.dim.value = sin(u * PI) }
    }
  },

  // A torch, burning.
  PyTorch: (k) => {
    const all = k.group(), logo = parts(k, 'PyTorch', 2.35, 0.36, (i) => k.solid(i ? '#ee4c2c' : '#ee4c2c'), k.group(all, 0, 0.5), { bevel: 0.06 })
    k.add(k.lathe([[0, -0.72], [0.66, -0.72], [0.72, -0.66], [0.6, -0.92], [0.3, -1.05], [0.2, -1.7], [0.12, -1.85], [0, -1.86]]), k.metal('#d8452a'), all); const rim = k.add(k.ring(0.7, 0.05), k.metal('#ff7a3c'), all, 0, -0.69); rim.rotation.x = PI / 2
    const flames = times(6, (i) => ({ m: k.rope(k.light(['#ff5a2a', '#ff8a3a', '#ffb020'][i % 3], 1, 0.75), 34, 12, all), i })), sparks = times(22, (i) => ({ m: k.add(k.ball(0.04, 10), k.light(i % 3 ? '#ff9a52' : '#ffb020'), all), r: wrap(sin(i * 91.7) * 43.7), i }))
    return (t) => {
      all.rotation.set(0.06, sin(t * 0.5) * 0.5, sin(t * 0.7) * 0.03); logo[0].material.uniforms.glow.value = 0.25 + sin(t * 7) * 0.08 + sin(t * 11.3) * 0.06; if (logo[1]) { logo[1].position.y = sin(t * 2) * 0.08; logo[1].material.uniforms.glow.value = 0.6 }
      flames.forEach(({ m, i }) => { const h = 1.5 + sin(t * 3.1 + i * 2.2) * 0.35, x = (i - 2.5) * 0.2; m.shape((u, o) => o.set(x * (1 - u * 0.5) + sin(u * 5 - t * 5 + i * 1.3) * 0.13 * u, -0.7 + u * h, -0.35 + (i % 2) * 0.15), (u) => 0.3 * Math.pow(1 - u, 0.8) * Math.pow(u + 0.05, 0.35)) })
      sparks.forEach((s) => { const u = wrap(t * (0.22 + s.r * 0.2) + s.r * 7); s.m.position.set((s.r - 0.5) * 1.5 + sin(u * 6 + s.i) * 0.3, -0.6 + u * 2.7, sin(s.i) * 0.6); s.m.scale.setScalar(1.2 - u); s.m.material.uniforms.dim.value = sin(u * PI) })
    }
  },

  // Six woven links around a thought, and words streaming out one by one.
  'OpenAI APIs': (k) => {
    const all = k.group(), knot = k.group(all), curve = k.line(times(40, (i) => { const a = (i / 40) * TAU; return [cos(a) * 0.92 + 0.0, sin(a) * 0.5, sin(a * 2) * 0.12] }), true)
    const links = times(6, (i) => { const g = k.group(knot); g.rotation.z = (i / 6) * TAU; const m = k.add(k.tube(curve, 0.085, 140), k.solid(i % 2 ? '#10a37f' : '#0a5c4a'), g, 0, 0.62, 0); m.rotation.set(0.32, 0, 0.2); return m })
    const core = k.add(k.ball(0.5), k.light('#3fd6ae', 1, 0.8), all), words = times(14, (i) => ({ m: k.add(k.box(0.2 + wrap(i * 0.37) * 0.32, 0.12, 0.08, 0.04), k.solid(['#10a37f', '#3fcfa6', '#4971ff'][i % 3]), all), at: i / 14 }))
    return (t) => {
      all.rotation.set(0.1, sin(t * 0.45) * 0.45, 0); knot.rotation.z = t * 0.22; const b = 1 + sin(t * 1.6) * 0.04; knot.scale.setScalar(b); core.scale.setScalar(0.8 + sin(t * 3.2) * 0.15); links.forEach((l, i) => (l.material.uniforms.glow.value = Math.max(0, sin(t * 2 - (i / 6) * TAU)) ** 4 * 0.35))
      words.forEach((w) => { const u = wrap(t * 0.1 + w.at), a = u * TAU * 1.5; const r = mix(0.2, 2.05, smooth(0, 0.7, u)); w.m.position.set(cos(a) * r, sin(a) * r * 0.62, sin(a) * 0.8 + 0.4); w.m.scale.setScalar(Math.max(0.001, sin(Math.min(1, u) * PI))) })
    }
  },

  // The elephant never forgets: rows keep landing on the tables under it.
  PostgreSQL: (k) => {
    const all = k.group(), face = k.group(all, 0, 0.42, 0.1), logo = parts(k, 'PostgreSQL', 2.3, 0.26, (i) => k.solid(i ? '#1d4a73' : '#1d4a73'), face, { bevel: 0.02 }), back = k.logo('PostgreSQL', 2.3, 0.2)[0]
    const filled = k.add(k.ball(0.98, 40).scale(1.05, 0.95, 0.2), k.solid('#6db3ec'), face, 0, 0.1, -0.12); back.geo.dispose()
    const tables = times(3, (i) => { const g = k.group(all, 0, -1.02 - i * 0.3); k.add(k.tin(1.12, 1.12, 0.22), k.solid(['#4f9be0', '#3b7fc4', '#2c66a6'][i]), g); const light = k.flow(loop(k, 1.14, 1.14), '#2f9bff', { n: 3, base: 0.05, r: 0.02, parent: g }); light.rotation.x = PI / 2; return { g, light } })
    const rows = times(8, (i) => ({ m: k.add(k.box(0.34, 0.1, 0.16, 0.03), k.solid(i % 2 ? '#2f7fd0' : '#6fb1e6'), all), a: (i / 8) * TAU, at: i / 8 }))
    return (t) => {
      all.rotation.set(0.26, sin(t * 0.45) * 0.45, 0); face.position.y = 0.42 + sin(t * 1.1) * 0.05; face.rotation.z = sin(t * 0.8) * 0.04; logo[0].position.z = 0.03; filled.rotation.z = 0
      tables.forEach((b, i) => { b.light.run.value = t * (i % 2 ? -0.3 : 0.3); b.g.position.y = -1.02 - i * 0.3 + sin(t * 1.4 - i * 0.6) * 0.02 })
      rows.forEach((r) => { const u = wrap(t * 0.28 + r.at), a = r.a + u * 2.2; r.m.position.set(cos(a) * mix(1.95, 1.0, smooth(0.3, 0.9, u)), mix(1.2, -0.9, smooth(0, 0.92, u)), sin(a) * mix(1.5, 0.95, u)); r.m.rotation.y = -a; r.m.scale.setScalar(Math.max(0.001, smooth(0, 0.15, u) * (1 - smooth(0.93, 1, u)))) })
    }
  },

  // The dolphin leaps through rings of data.
  MySQL: (k) => {
    const all = k.group(), skin = k.solid('#2b95cc'), body = k.rope(skin, 60, 20, all), fins = k.group(all), tail = k.group(all)
    const fin = (pts, d = 0.05) => k.plate(pts, d, 0.03); k.add(fin([[-0.26, 0], [0.2, 0], [-0.24, 0.42]]), k.solid('#1d74a6'), fins, 0, 0.2, 0)
    const side = [-1, 1].map((s) => { const m = k.add(fin([[-0.14, 0], [0.16, 0], [-0.24, -0.48]]), k.solid('#1d74a6'), fins, 0.42, -0.14, s * 0.2); m.rotation.x = s * -0.7; return m })
    for (const s of [-1, 1]) { const m = k.add(fin(s > 0 ? [[0.1, 0], [-0.3, 0.46], [-0.16, 0]] : [[0.1, 0], [-0.16, 0], [-0.3, -0.46]]), k.solid('#1d74a6'), tail); m.rotation.x = PI / 2 }
    const eyes = [-1, 1].map((s) => ({ m: k.add(k.ball(0.045, 14), k.solid('#04101c'), all), s })), rings = [-1.05, 1.05].map((x, i) => { const g = k.group(all, x, 0.02 - 0.1, 0); const m = k.add(k.ring(0.72, 0.05), k.solid(i ? '#f29111' : '#ffb347'), g); g.rotation.y = 1.15 * (i ? 1 : -1); return m })
    const waves = times(4, (i) => k.rope(k.light(i % 2 ? '#38aee6' : '#2f86b0', 0, 0.75), 70, 6, all)), drops = times(16, (i) => ({ m: k.add(k.ball(0.045, 10), k.light('#2aa5e0'), all), i, r: wrap(sin(i * 53.1) * 91.3) }))
    // A leap is an arch; the body follows its own nose along it.
    const arch = (a, o) => o.set(cos(a) * -1.35, sin(a) * 1.55 - 0.85, 0), A = k.V(), B = k.V(), X = k.V(1, 0, 0)
    const wide = (u) => (u < 0.86 ? 0.3 * Math.pow(sin(PI * Math.min(0.62, u * 0.7 + 0.025)), 1.15) : mix(0.235, 0.05, Math.pow((u - 0.86) / 0.14, 0.55)))
    return (t) => {
      const w = wrap(t * 0.36, 1), nose = mix(-0.25, PI + 1.5, w), len = 1.32
      all.rotation.set(0.08, sin(t * 0.4) * 0.35 - 0.1, 0)
      const at = (u, o) => arch(nose - (1 - u) * len, o)
      body.shape((u, o) => { at(u, o); o.y += sin(u * 5 - t * 9) * 0.03 * (1 - u); return o }, wide)
      const seat = (g, u) => { at(u, A); at(u + 0.02, B); g.position.copy(A); g.quaternion.setFromUnitVectors(X, B.sub(A).normalize()) }
      seat(fins, 0.55); seat(tail, 0.0); tail.rotateZ(sin(t * 9) * 0.35); eyes.forEach((e) => { at(0.85, A); at(0.87, B); B.sub(A).normalize(); e.m.position.set(A.x - B.y * 0.06, A.y + B.x * 0.06, e.s * 0.215) }); side.forEach((m) => (m.rotation.z = sin(t * 5) * 0.12))
      rings.forEach((r, i) => { const near = Math.exp(-((nose - 0.4 - (i ? 2.1 : 0.45)) ** 2) * 5); r.material.uniforms.glow.value = near * 1.3; r.scale.setScalar(1 + near * 0.12) })
      waves.forEach((m, i) => m.shape((u, o) => o.set((u - 0.5) * 4.4, -1.02 - i * 0.13 + sin(u * 9 + t * (1.6 + i * 0.2) + i) * 0.06, 0.35 - i * 0.25), (u) => 0.026 * sin(PI * Math.min(1, u + 0.01)) + 0.001))
      drops.forEach((d) => { const out = d.i % 2, c = out ? 0.86 : 0.1, u = clamp((wrap(w - c + 1) * 2.8) / (1 + d.r)); d.m.position.set((out ? 1.3 : -1.3) + (d.r - 0.5) * 1.1 * u, -0.95 + (u * 1.6 - u * u * 1.9) * (0.7 + d.r), sin(d.i) * 0.4 * u); d.m.material.uniforms.dim.value = u > 0 && u < 1 ? 1 - u : 0 })
    }
  },

  // A leaf grows, and documents bud from its stem.
  MongoDB: (k) => {
    const all = k.group(), big = k.group(all), leaf = parts(k, 'MongoDB', 3.1, 0.22, k.solid('#13aa52'), big, { bevel: 0.09 }), vein = k.flow(k.line([[0, -1.5, 0.2], [0.02, -0.6, 0.24], [0, 0.4, 0.24], [0, 1.3, 0.15]]), '#b8ffcf', { n: 1.5, base: 0.25, r: 0.02, parent: big })
    const small = k.logo('MongoDB', 0.75, 0.05, { bevel: 0.03 })[0].geo, sway = times(12, (i) => ({ m: k.add(small, k.solid(['#35c86f', '#13aa52', '#0b8a42'][i % 3]), all), at: i / 12, i }))
    const docs = times(4, (i) => { const g = k.group(all); k.glass(k.box(0.62, 0.78, 0.06, 0.05), '#22b85f', g); times(3, (n) => k.add(k.box([0.38, 0.28, 0.34][n], 0.055, 0.04, 0.02), k.solid('#0b7a3c'), g, [0, -0.05, -0.02][n], 0.2 - n * 0.17, 0.05)); return { g, at: i / 4 } })
    return (t) => {
      all.rotation.y = sin(t * 0.45) * 0.4; big.rotation.set(sin(t * 0.8) * 0.06, sin(t * 0.7) * 0.35, sin(t * 1.0) * 0.05); leaf[0].scale.set(1 + sin(t * 1.4) * 0.015, 1, 1); vein.run.value = t * 0.5
      sway.forEach((s) => { const u = wrap(t * 0.09 + s.at), a = u * TAU * 1.6 + s.i; s.m.position.set(cos(a) * (0.75 + u * 1.1), mix(-1.6, 1.7, u), sin(a) * 0.9); s.m.rotation.set(sin(t + s.i) * 0.8, a, sin(t * 1.3 + s.i) * 0.7); s.m.scale.setScalar(Math.max(0.001, sin(u * PI) * 0.75)) })
      docs.forEach((d, i) => { const u = wrap(t * 0.12 + d.at), g = pop(clamp(u * 4)) * (1 - smooth(0.85, 1, u)), s = i % 2 ? 1 : -1; d.g.position.set(s * mix(0.2, 1.55, smooth(0, 0.35, u)), mix(-0.9, 0.95, u), 0.35); d.g.rotation.set(0, s * -0.4, s * -0.12 + sin(t * 1.2 + i) * 0.06); d.g.scale.setScalar(Math.max(0.001, g)) })
    }
  },

  // Fast as memory: layers snap apart, answer, and snap shut.
  Redis: (k) => {
    const all = k.group(), hue = ['#ff4438', '#d8352b', '#a3241c'], slabs = times(3, (i) => { const g = k.group(all); k.add(k.box(2.3, 0.4, 2.3, 0.16), k.solid(hue[i]), g); return g })
    const top = k.group(slabs[0], 0, 0.24, 0), logo = k.group(top); logo.rotation.x = -PI / 2; parts(k, 'Redis', 1.6, 0.14, k.solid('#ffffff'), logo)
    const slots = times(18, (i) => { const s = Math.floor(i / 6), n = (i % 6) - 2.5; return { m: k.add(k.box(0.22, 0.13, 0.04, 0.02), k.solid('#ffd6d2'), slabs[s], n * 0.33, 0, 1.15), s, n: i % 6 } })
    const bolts = times(8, (i) => ({ f: k.flow(k.line([[(i % 2 ? 1 : -1) * 2.4, 0.9 - (i % 4) * 0.55, (i > 3 ? 1 : -1) * 0.8], [(i % 2 ? 1 : -1) * 1.5, 0.75 - (i % 4) * 0.5, (i > 3 ? 1 : -1) * 0.5], [0, 0.5 - (i % 3) * 0.6, 0]]), '#ff3b2e', { n: 1, base: 0, r: 0.026, len: 0.3, seg: 40, parent: all }), i }))
    return (t) => {
      const u = wrap(t, 2.6), e = pop(u / 0.55) - pop((u - 1.5) / 0.5)
      all.rotation.set(0.52, 0.72 + sin(t * 0.4) * 0.35, 0); all.position.y = -0.05
      slabs.forEach((g, i) => { g.position.y = (1 - i) * (0.46 + e * 0.34); g.rotation.y = e * (1 - i) * 0.16 })
      slots.forEach((s) => (s.m.material.uniforms.glow.value = wrap(t * 9 + s.s * 2.3, 6) | 0 === s.n ? 0.2 : sin(t * 14 + s.n * 2.1 + s.s * 4) > 0.75 ? 1.3 : 0)); bolts.forEach((b) => (b.f.run.value = t * 1.5 + b.i * 0.37))
    }
  },

  // A flame at the centre; every device around it hears the news at once.
  Firebase: (k) => {
    const all = k.group(), fire = k.group(all), logo = parts(k, 'Firebase', 2.1, 0.32, (i) => k.solid(['#ffa611', '#ff7b1a', '#ffd23f', '#f4511e'][i % 4]), fire, { bevel: 0.05 }), warm = k.add(k.ball(0.95), k.light('#ff8a00', 1, 0.6), all, 0, -0.25, -0.2)
    const waves = times(3, (i) => ({ m: k.add(k.ring(1, 0.018), k.light('#ff9a1f'), all), at: i / 3 })), spots = times(5, (i) => { const a = (i / 5) * TAU + 0.5, g = k.group(all, cos(a) * 1.85, sin(a) * 1.35, 0.1); k.add(k.box(0.36, 0.62, 0.07, 0.035), k.solid('#2a2440'), g); const s = k.add(k.box(0.3, 0.54, 0.03, 0.01), k.solid('#ffc46b'), g, 0, 0, 0.035); return { g, s, d: Math.hypot(cos(a) * 1.85, sin(a) * 1.35) } })
    return (t) => {
      all.rotation.set(0.05, sin(t * 0.5) * 0.45, 0); fire.scale.set(1 + sin(t * 5) * 0.012, 1 + sin(t * 6.3) * 0.025 + sin(t * 9.1) * 0.012, 1); fire.rotation.z = sin(t * 2.2) * 0.03; logo.forEach((m, i) => { m.material.uniforms.glow.value = 0.12 + Math.max(0, sin(t * 4 + i * 1.6)) * 0.22; m.position.z = sin(t * 1.5 + i * 2) * 0.05 }); warm.scale.setScalar(1 + sin(t * 6) * 0.06)
      for (const w of waves) { const u = wrap(t * 0.42 + w.at); w.m.scale.setScalar(0.4 + u * 2.1); w.m.material.uniforms.dim.value = (1 - u) * 0.9 }
      spots.forEach((s, i) => { const u = wrap((t * 0.42 - (s.d - 0.4) / 2.1) * 3) / 3, hit = Math.exp(-u * 9); s.s.material.uniforms.glow.value = hit * 3; s.g.scale.setScalar(1 + hit * 0.12); s.g.rotation.set(0, sin(t * 0.8 + i) * 0.35, sin(t + i * 2) * 0.05) })
    }
  },

  // The crystal, floating in two halves.
  Ethereum: (k) => {
    const all = k.group(), half = (h, up) => { const g = k.spike(1.02, h, 4); if (!up) g.rotateX(PI); g.scale(1, 1, 0.72); return g }
    const top = k.group(all), low = k.group(all); k.glass(half(1.5, true), '#3f5cf0', top, 0, 0.75); k.glass(half(1.02, false), '#3f55d8', low, 0, -0.51)
    k.add(half(1.5, true).scale(0.52, 0.52, 0.52), k.solid('#8ea2ff'), top, 0, 0.42); k.add(half(1.02, false).scale(0.52, 0.52, 0.52), k.solid('#566ee8'), low, 0, -0.3)
    const seam = k.add(k.ball(0.7), k.light('#9fb0ff', 1, 0.7), all); seam.scale.set(1.5, 0.35, 1.1)
    const bits = times(9, (i) => { const g = k.group(all); k.add(k.merge(k.spike(0.1, 0.17, 4).translate(0, 0.085, 0), k.spike(0.1, 0.13, 4).rotateX(PI).translate(0, -0.065, 0)), k.solid(i % 2 ? '#8298ff' : '#627eea'), g); return { g, a: (i / 9) * TAU } }), ring = k.flow(loop(k, 1.75, 1.75), '#4a64ee', { n: 2, base: 0.07, parent: all }); ring.rotation.x = PI / 2 - 0.12
    return (t) => { const gap = 0.12 + (0.5 + 0.5 * sin(t * 1.1)) * 0.16; all.rotation.x = 0.16; top.position.y = gap / 2 - 0.1; low.position.y = -gap / 2 - 0.1; top.rotation.y = low.rotation.y = 0.5 + t * 0.45; seam.position.y = -0.1; seam.material.uniforms.dim.value = 0.5 + gap * 1.6; ring.run.value = t * 0.3; ring.position.y = -0.1; bits.forEach((b, i) => { const a = b.a + t * 0.3; b.g.position.set(cos(a) * 1.75, -0.1 + sin(t * 1.3 + i * 2) * 0.16, sin(a) * 1.75); b.g.rotation.y = t + i }) }
  },

  // A contract clicks shut: two halves turn until their facets agree.
  Solidity: (k) => {
    const all = k.group(), p = parts(k, 'Solidity', 3.0, 0.34, (i) => k.solid(['#5b66c8', '#8493f5', '#3f4ab0', '#97a5ff', '#6b79ea', '#8493f5', '#4a57c4', '#97a5ff'][i % 8]), all, { bevel: 0.04 }), locks = [0.9, -0.9].map((y) => { const f = k.flow(loop(k, 1.5, 0.45), '#5b66e0', { n: 2, base: 0.06, parent: all }); f.position.y = y; f.rotation.x = 1.2; return f }), beam = k.add(k.ball(0.34), k.light('#7f8cff', 1, 1), all)
    return (t) => {
      const u = wrap(t, 5.2), open = 1 - pop((u - 0.2) / 1.2) + smooth(4.3, 5.1, u), done = Math.exp(-((u - 1.35) ** 2) * 9)
      all.rotation.set(0.05, sin(t * 0.5) * 0.65, 0)
      p.forEach((m, i) => { const s = Math.sign(m.middle.y) || 1, a = i * 1.9; m.position.set(cos(a) * open * 0.55, s * open * 0.4, sin(a) * open * 0.9); m.rotation.set(open * 1.2 * s, open * PI * s, 0); m.material.uniforms.glow.value = done * 0.8 })
      locks.forEach((l, i) => { l.run.value = (i ? -1 : 1) * t * 0.4; l.position.y = (i ? -1 : 1) * (1.0 + open * 0.4) }); beam.material.uniforms.dim.value = 0.3 + done * 1.6; beam.scale.setScalar(1 + done)
    }
  },

  // Shape within shape: triangle to octagon, every layer carrying the next.
  Polygon: (k) => {
    const all = k.group(), rings = times(6, (i) => { const n = i + 3, r = 0.45 + i * 0.27, pts = times(n, (j) => { const a = (j / n) * TAU + PI / 2; return k.V(cos(a) * r, sin(a) * r, 0) }), g = k.group(all), hue = ['#ff7ac0', '#c07cff', '#a25eff', '#8d4cf5', '#7b3fe4', '#5f2fc0'][i]; pts.forEach((a, j) => { const b = pts[(j + 1) % n], m = k.add(k.box(a.distanceTo(b) + 0.09, 0.09, 0.16, 0.035), k.solid(hue), g, (a.x + b.x) / 2, (a.y + b.y) / 2); m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x) }); return { g, i } })
    const mark = parts(k, 'Polygon', 0.62, 0.12, k.solid('#6a25e0'), k.group(all), { bevel: 0.012 }), dots = times(8, (i) => ({ m: k.add(k.ball(0.05, 12), k.light('#9a55ff'), all), i }))
    return (t) => { all.rotation.set(-0.12 + sin(t * 0.4) * 0.12, sin(t * 0.45) * 0.5, 0); rings.forEach(({ g, i }) => { const w = sin(t * 0.9 - i * 0.55); g.rotation.z = (i % 2 ? 1 : -1) * t * (0.32 - i * 0.03); g.position.z = 0.55 - i * 0.24 + w * 0.2; g.scale.setScalar(1 + w * 0.03) }); mark.forEach((m) => (m.position.z = 0.75 + sin(t * 0.9) * 0.2)); dots.forEach(({ m, i }) => { const u = wrap(t * 0.2 + i / 8), a = i * 2.4 + u * 1.5; m.position.set(cos(a) * (0.3 + u * 1.7), sin(a) * (0.3 + u * 1.7), 0.8 - u * 1.9); m.material.uniforms.dim.value = sin(u * PI) }) }
  },

  // A wallet opens and coins cross over to the chain.
  'Web3.js': (k) => {
    const all = k.group(k.root, 0, -0.2); const wallet = k.group(all, -0.72, -0.35, 0); k.add(k.box(1.5, 1.05, 0.34, 0.12), k.solid('#f16822'), wallet); k.add(k.box(1.36, 0.1, 0.2, 0.04), k.solid('#8a3208'), wallet, 0, 0.5, 0)
    const flap = k.group(wallet, 0, 0.5, -0.15); k.add(k.box(1.5, 0.62, 0.09, 0.04), k.solid('#ff8a4c'), flap, 0, -0.29, 0.35); const clasp = k.add(k.tin(0.11, 0.11, 0.08).rotateX(PI / 2), k.solid('#ffd9a8'), flap, 0, -0.46, 0.42)
    const mark = parts(k, 'Web3.js', 0.95, 0.08, k.solid('#f16822'), k.group(all, -0.72, 1.25, 0.1), { bevel: 0.01 })
    const cube = k.group(all, 1.2, -0.05, 0), chain = times(3, (i) => { const g = k.group(cube, i * 0.14, 0.72 - i * 0.74, 0); return { g, glass: k.glass(k.box(0.62, 0.62, 0.62, 0.1), '#ff7a30', g), i } })
    const path = k.line([[-0.72, 0.2, 0], [-0.4, 1.15, 0.35], [0.5, 1.2, 0.35], [1.2, 0.5, 0]]), way = k.flow(path, '#ff7a30', { n: 2, base: 0.08, r: 0.018, len: 0.4, seg: 70, parent: all })
    const coins = times(4, (i) => { const g = k.group(all); k.add(k.tin(0.2, 0.2, 0.06, 36).rotateX(PI / 2), k.solid('#ffbe3d'), g); k.add(k.many(4, 0.1, 0.08, 0.01, PI / 2), k.solid('#8a4a08'), g); return { g, at: i / 4 } })
    return (t) => { all.rotation.set(0.12, sin(t * 0.45) * 0.4, 0); way.run.value = t * 0.5; flap.rotation.x = -0.75 - sin(t * 1.4) * 0.12; clasp.rotation.z = t; wallet.rotation.z = sin(t * 1.1) * 0.04; mark.forEach((m) => (m.position.y = sin(t * 1.3) * 0.05)); coins.forEach((c) => { const u = wrap(t * 0.3 + c.at); path.getPoint(smooth(0, 1, u), c.g.position); c.g.rotation.y = t * 4 + c.at * 9; c.g.scale.setScalar(Math.max(0.001, smooth(0, 0.12, u) * (1 - smooth(0.9, 1, u)))) }); chain.forEach((c) => { c.g.rotation.y = 0.5 + sin(t * 0.8 + c.i) * 0.15; const u = wrap(t * 0.3 * 4) / 4; c.glass.glow.value = Math.exp(-(((u * 4 - c.i * 0.25) * 2.2) ** 2)) * 1.1 }) }
  },

  // The oracle: outside facts travel in through the hexagons and settle in the middle.
  Chainlink: (k) => {
    const all = k.group(), logo = parts(k, 'Chainlink', 1.9, 0.5, k.solid('#2a5ada'), all, { bevel: 0.07 }), core = k.add(k.many(6, 0.3, 0.3, 0.05, PI / 2), k.solid('#6f95ff'), all), halo = k.add(k.ball(0.75), k.light('#4f7dff', 1, 0.7), all)
    const outs = times(6, (i) => { const a = (i / 6) * TAU + PI / 6, g = k.group(all, cos(a) * 1.75, sin(a) * 1.75, sin(i * 1.9) * 0.4), pts = times(7, (j) => { const b = (j / 6) * TAU + PI / 2; return [cos(b) * 0.27, sin(b) * 0.27, 0] }); times(6, (j) => { const p = pts[j], q = pts[j + 1], m = k.add(k.box(0.32, 0.075, 0.12, 0.03), k.solid('#5b84f5'), g, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); m.rotation.z = Math.atan2(q[1] - p[1], q[0] - p[0]) }); const f = k.flow(k.line([g.position.clone().multiplyScalar(0.85), g.position.clone().multiplyScalar(0.5).add(k.V(0, 0, 0.5)), k.V(0, 0, 0.2)]), '#375bd2', { n: 1, base: 0.1, r: 0.024, len: 0.35, seg: 50, parent: all }); return { g, f, i } })
    return (t) => { all.rotation.set(sin(t * 0.4) * 0.16, sin(t * 0.45) * 0.55, 0); logo[0].rotation.z = Math.floor(t / 2) * (PI / 3) + pop(wrap(t, 2) / 0.9) * (PI / 3); const b = Math.exp(-wrap(t * 0.6 * 3, 1) * 3); core.scale.setScalar(1 + b * 0.18); core.material.uniforms.glow.value = b; core.rotation.z = -t * 0.4; halo.material.uniforms.dim.value = 0.4 + b * 0.6; outs.forEach((o) => { o.g.rotation.set(0, sin(t + o.i) * 0.5, t * 0.3 * (o.i % 2 ? 1 : -1)); o.f.run.value = t * 0.6 + (o.i % 3) / 3 }) }
  },

  // A file splits into pieces, the pieces spread out, and it is whole again wherever it is asked for.
  IPFS: (k) => {
    const all = k.group(), bits = [], frame = k.group(all), tone = k.solid('#2a9fae')
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const g = k.group(all), glass = k.glass(k.box(0.74, 0.74, 0.74, 0.1), '#2fb0c0', g); k.add(k.box(0.3, 0.3, 0.3, 0.07), k.solid('#0f7f92'), g); bits.push({ g, glass, x, y, z, i: bits.length }) }
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const [w, h, d, x, y, z] of [[1.75, 0.05, 0.05, 0, a, b], [0.05, 1.75, 0.05, a, 0, b], [0.05, 0.05, 1.75, a, b, 0]]) k.add(k.box(w, h, d, 0.02), tone, frame, x * 0.86, y * 0.86, z * 0.86)
    const net = bits.map((b, i) => { const n = bits[(i + 3) % 8], far = (p) => k.V(p.x * 1.15, p.y * 1.0, p.z * 0.95); return k.flow(k.line([far(b), far(b).add(far(n)).multiplyScalar(0.62), far(n)]), '#1fa5b8', { n: 2, base: 0.12, r: 0.016, seg: 40, parent: all }) })
    return (t) => { const u = wrap(t, 6), e = smooth(1.6, 2.7, u) - pop((u - 4.4) / 1.1); all.rotation.set(0.58 + sin(t * 0.3) * 0.06, 0.78 + t * 0.2, 0); frame.scale.setScalar(mix(1, 0.001, clamp(e * 1.6))); bits.forEach((b) => { b.g.position.set(b.x * (0.4 + e * 0.75), b.y * (0.4 + e * 0.6), b.z * (0.4 + e * 0.55)); b.g.rotation.set(e * b.x * 0.7, e * b.y * 1.1, 0); b.g.scale.setScalar(1 - clamp(e) * 0.3); b.glass.glow.value = clamp(e) * Math.max(0, sin(t * 5 + b.i * 2)) * 0.6 }); net.forEach((n, i) => { n.material.uniforms.dim.value = clamp(e); n.run.value = t * 0.7 + i * 0.2 }) }
  },

  // Servers appear as the load rises and go again when it falls; the smile stays.
  AWS: (k) => {
    const all = k.group(); all.position.y = 0.42; all.scale.setScalar(0.88)
    const racks = times(9, (i) => { const g = k.group(all, ((i % 3) - 1) * 0.92, 0, (Math.floor(i / 3) - 1) * 0.8); const boxes = times(4, (n) => { const b = k.group(g, 0, n * 0.33, 0); k.add(k.box(0.76, 0.28, 0.62, 0.05), k.solid(n % 2 ? '#4c63a3' : '#6380c8'), b); const led = k.add(k.box(0.3, 0.05, 0.03, 0.012), k.solid('#ff9900'), b, -0.12, 0, 0.315); k.add(k.ball(0.035, 10), k.solid('#8dffb0'), b, 0.24, 0, 0.31); return { b, led } }); return { g, boxes, i } })
    const arc = k.line([[-1.45, -0.98, 1.1], [-0.75, -1.3, 1.35], [0.05, -1.38, 1.4], [0.8, -1.25, 1.35], [1.36, -0.98, 1.15]]), smile = k.rope(k.solid('#ff9900'), 60, 14, all); smile.shape((u, o) => arc.getPoint(u, o), (u) => 0.045 + 0.075 * sin(PI * Math.min(1, u * 0.85 + 0.05)))
    const tip = k.add(k.plate([[-0.1, 0.2], [0.24, 0.24], [0.2, -0.12], [0.1, 0.08]].reverse(), 0.1, 0.04), k.solid('#ff9900'), all, 1.32, -0.96, 1.17)
    return (t) => { all.rotation.set(0.34, -0.38 + sin(t * 0.4) * 0.35, 0); smile.material.uniforms.glow.value = 0.1 + 0.1 * sin(t * 2); tip.rotation.z = sin(t * 2) * 0.05; racks.forEach((r) => { const want = 1.4 + 1.5 * sin(t * 0.9 + (r.i % 3) * 1.1 + Math.floor(r.i / 3) * 0.7) + 0.8; r.boxes.forEach((b, n) => { const s = clamp(want - n + 0.4); b.b.scale.setScalar(Math.max(0.001, n ? pop(s) : 1)); b.b.position.y = -0.72 + n * 0.33 + (1 - s) * 0.3 * (n ? 1 : 0); b.led.material.uniforms.glow.value = sin(t * 8 + r.i * 3 + n * 5) > 0.2 ? 0.8 : 0 }) }) }
  },

  // One cloud drawn by four colours, with data rising into it.
  'Google Cloud': (k) => {
    const all = k.group(), cloud = k.group(all, 0, 0.2, 0), pts = [[-0.2, -0.72], [-1.15, -0.72], [-1.62, -0.35], [-1.55, 0.18], [-1.12, 0.42], [-0.92, 0.95], [-0.3, 1.25], [0.42, 1.15], [0.88, 0.68], [1.4, 0.45], [1.68, -0.08], [1.4, -0.6], [0.95, -0.72]], whole = k.line(pts.map(([x, y]) => [x, y, 0]), true)
    const part = [['#34a853', 0.0, 0.26], ['#fbbc05', 0.26, 0.4], ['#ea4335', 0.4, 0.68], ['#4285f4', 0.68, 1.0]].map(([hue, a, b]) => { const m = k.rope(k.solid(hue), 60, 18, cloud); m.shape((u, o) => whole.getPointAt(wrap(mix(a - 0.006, b + 0.006, u)), o), () => 0.21); return { m, a, b } })
    const inside = k.add(k.ball(1, 40).scale(1.25, 0.62, 0.25), k.light('#6ea8ff', 1, 0.45), cloud, 0, 0.1, -0.1), run = k.flow(whole, '#ffffff', { n: 1, base: 0, r: 0.225, len: 0.16, parent: cloud })
    const rise = times(12, (i) => ({ m: k.add(k.box(0.15, 0.15, 0.15, 0.04), k.solid(['#4285f4', '#ea4335', '#fbbc05', '#34a853'][i % 4]), all), x: ((i % 6) - 2.5) * 0.42, at: wrap(i * 0.618), i }))
    return (t) => { all.rotation.set(0.05, sin(t * 0.45) * 0.55, 0); cloud.position.y = 0.2 + sin(t * 0.9) * 0.07; run.run.value = t * 0.35; run.material.uniforms.dim.value = 0.3; inside.scale.setScalar(1 + sin(t * 1.3) * 0.05); part.forEach((p, i) => (p.m.position.z = sin(t * 1.2 + i * 1.6) * 0.05)); rise.forEach((r) => { const u = wrap(t * 0.24 + r.at); r.m.position.set(r.x + sin(u * 5 + r.i) * 0.08, mix(-1.9, 0.1, u), sin(r.i * 2) * 0.3); r.m.rotation.set(t + r.i, t * 1.3, 0); r.m.scale.setScalar(Math.max(0.001, sin(u * PI))) }) }
  },

  // The whale takes containers aboard, one by one.
  Docker: (k) => {
    const all = k.group(), whale = k.group(all, 0, -0.3, 0), blue = '#2496ed'
    const body = k.lathe([[0.002, -1.35], [0.3, -1.3], [0.56, -1.1], [0.7, -0.7], [0.72, -0.2], [0.62, 0.4], [0.42, 0.95], [0.22, 1.35], [0.14, 1.6], [0.002, 1.62]]).rotateZ(PI / 2).rotateY(PI); body.scale(1, 0.82, 1)
    k.add(body, k.solid(blue), whale); const belly = body.clone().scale(0.93, 0.9, 0.93).translate(0.05, -0.11, 0); k.add(belly, k.solid('#d8efff'), whale)
    const tail = k.group(whale, -1.5, 0.05, 0), spine = k.rope(k.solid(blue), 24, 14, tail); spine.shape((u, o) => o.set(0.06 - u * 0.42, sin(u * 1.5) * 0.52, 0), (u) => 0.17 * (1 - u * 0.55))
    for (const s of [-1, 1]) { const m = k.add(k.ball(0.34, 24).scale(1, 0.4, 0.62), k.solid(blue), tail, -0.36 + s * 0.25, 0.7, 0); m.rotation.set(0, 0, s * 0.62) }
    for (const s of [-1, 1]) { k.add(k.ball(0.075, 16), k.solid('#ffffff'), whale, 1.0, 0.08, s * 0.5); k.add(k.ball(0.045, 14), k.solid('#04101c'), whale, 1.03, 0.09, s * 0.545); const f = k.add(k.ball(0.3, 20).scale(1, 0.2, 0.5), k.solid('#1b7fce'), whale, 0.3, -0.42, s * 0.62); f.rotation.set(s * -0.5, 0, -0.5) }
    const load = [[-2, 0], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [0, 2]].map(([x, y], i) => { const g = k.group(whale); k.add(k.box(0.42, 0.34, 0.52, 0.03), k.solid(['#6cc4ff', '#2fc4b0', '#3f7be0', '#9fdcff', '#ffb347', '#6cc4ff', '#2fc4b0'][i]), g); times(3, (n) => k.add(k.box(0.03, 0.26, 0.02, 0.008), k.solid('#1d5fa8'), g, (n - 1) * 0.12, 0, 0.265)); return { g, x: x * 0.45 + 0.1, y: 0.68 + y * 0.36, i } })
    const waves = times(5, (i) => k.rope(k.light(i % 2 ? '#4ab4f5' : '#2496ed', 0, 0.7), 80, 6, all)), jet = times(9, (i) => ({ m: k.add(k.ball(0.045, 10), k.light('#3aa8f0'), whale), i }))
    return (t) => {
      const u = wrap(t, 8); all.rotation.set(0.16, -0.3 + sin(t * 0.4) * 0.3, 0); whale.position.y = -0.3 + sin(t * 1.3) * 0.07; whale.rotation.z = sin(t * 1.3 + 0.8) * 0.045; tail.rotation.z = sin(t * 2.2) * 0.22
      load.forEach((c) => { const here = pop((u - 0.2 - c.i * 0.5) / 0.9), off = smooth(7.2, 7.9, u); c.g.position.set(c.x, c.y + (1 - here) * 1.6 + off * 1.2, 0); c.g.rotation.y = (1 - here) * 0.9; c.g.scale.setScalar(Math.max(0.001, clamp(here * 1.6) * (1 - off))) })
      waves.forEach((m, i) => m.shape((v, o) => o.set((v - 0.5) * 4.6, -0.72 - i * 0.12 + sin(v * 8 + t * (1.5 + i * 0.15) + i * 1.1) * 0.07, 0.9 - i * 0.4), (v) => 0.028 * sin(PI * Math.min(1, v + 0.01)) + 0.001)); jet.forEach((d) => { const v = wrap(t * 0.9 + d.i / 9), s = ((d.i % 3) - 1) * 0.3; d.m.position.set(0.98 + s * v, 0.5 + v * 1.3 - v * v * 0.75, 0); d.m.material.uniforms.dim.value = (1 - v) * smooth(0, 0.5, sin(t * 0.9)) })
    }
  },

  // The helmsman's wheel steers, and its pods hold their course around it.
  Kubernetes: (k) => {
    const all = k.group(), wheel = k.group(all), blue = '#326ce5'
    k.add(k.ring(1.02, 0.12), k.solid(blue), wheel); k.add(k.ring(0.82, 0.03), k.solid('#7fa6ff'), wheel); k.add(k.tin(0.27, 0.27, 0.3).rotateX(PI / 2), k.solid('#1d4fc4'), wheel); k.add(k.ball(0.14), k.solid('#ffffff'), wheel, 0, 0, 0.16)
    times(7, (i) => { const g = k.group(wheel); g.rotation.z = (i / 7) * TAU; k.add(k.tin(0.05, 0.065, 1.0, 24), k.solid('#4f82f2'), g, 0, 0.6, 0); k.add(k.lathe([[0, 1.08], [0.055, 1.1], [0.07, 1.22], [0.1, 1.38], [0.075, 1.5], [0, 1.54]]), k.solid('#1d4fc4'), g) })
    const pods = times(7, (i) => { const g = k.group(all); return { g, glass: k.glass(k.box(0.44, 0.44, 0.44, 0.1), '#5b8cff', g), core: k.add(k.box(0.2, 0.2, 0.2, 0.05), k.solid(blue), g), a: (i / 7) * TAU, i } }), lane = k.flow(loop(k, 1.95, 1.95), '#326ce5', { n: 7, base: 0.05, parent: all })
    let turn = 0
    return (t, dt) => { const want = Math.sin(t * 0.55) * 1.9; turn += (want - turn) * Math.min(1, dt * 2.6); all.rotation.set(-0.16, sin(t * 0.4) * 0.5, 0); wheel.rotation.z = turn; lane.rotation.x = 1.2; lane.run.value = t * 0.2; pods.forEach((p) => { const a = p.a + t * 0.28, u = wrap(t * 0.2 + p.i * 0.29, 3), lost = p.i === Math.floor(t / 4) % 7 ? wrap(t, 4) : 9, s = lost < 1 ? 1 - smooth(0.2, 0.9, lost) : lost < 2.4 ? pop((lost - 1.2) / 0.9) : 1; p.g.position.set(cos(a) * 1.95, sin(a) * 1.95 * cos(1.2), sin(a) * 1.95 * sin(1.2)); p.g.rotation.set(t * 0.5 + p.i, t * 0.4, 0); p.g.scale.setScalar(Math.max(0.001, s)); p.glass.glow.value = lost < 2.6 && lost > 1.2 ? 1 : u < 0.2 ? 0.4 : 0 }) }
  },

  // The loop that never stops: build, test, ship, and round again.
  'CI/CD': (k) => {
    const all = k.group(), at = (u, o = k.V()) => { const a = u * TAU, d = 1 + sin(a) ** 2; return o.set((1.95 * cos(a)) / d, (1.95 * 1.15 * sin(a) * cos(a)) / d, sin(a) * 0.36) }, track = k.line(times(80, (i) => at(i / 80)), true)
    const band = k.glass(k.tube(track, 0.27, 260), '#4f8bff', all); const run = k.flow(track, '#1f5fd8', { n: 4, base: 0.12, r: 0.03, parent: all })
    const cars = times(6, (i) => { const g = k.group(all); k.add(k.box(0.36, 0.2, 0.2, 0.08), k.solid(['#2088ff', '#ffb020', '#12b878'][i % 3]), g); return { g, at: i / 6 } }), A = k.V(), B = k.V(), X = k.V(1, 0, 0)
    const posts = [0.0, 0.5, 0.125, 0.375, 0.625, 0.875].map((u, i) => { const p = at(u), g = k.group(all, p.x * 1.0, p.y, p.z); const r = k.add(k.ring(0.36, 0.045), k.solid(i % 2 ? '#1f5fd8' : '#2088ff'), g); at(u + 0.01, A).sub(p).normalize(); r.quaternion.setFromUnitVectors(k.V(0, 0, 1), A); return { r, u } })
    const tick = k.group(all, 0, 0, 0.75); const ok = k.add(k.plate([[-0.3, 0.02], [-0.2, 0.12], [-0.07, -0.02], [0.21, 0.27], [0.31, 0.17], [-0.07, -0.22]].reverse(), 0.1, 0.03), k.solid('#12b878'), tick); k.add(k.ring(0.46, 0.05), k.solid('#12b878'), tick)
    return (t) => { all.rotation.set(0.1 + sin(t * 0.4) * 0.12, sin(t * 0.45) * 0.45, 0); run.run.value = t * 0.6; band.glow.value = 0.1 + 0.1 * sin(t * 2); cars.forEach((c) => { const u = wrap(t * 0.11 + c.at); at(u, A); at(u + 0.004, B); c.g.position.copy(A); c.g.quaternion.setFromUnitVectors(X, B.sub(A).normalize()) }); posts.forEach((p) => { let near = 0; for (const c of cars) { const d = Math.abs(wrap(t * 0.11 + c.at - p.u + 0.5) - 0.5); near = Math.max(near, Math.exp(-d * d * 3000)) } p.r.material.uniforms.glow.value = near * 1.4; p.r.scale.setScalar(1 + near * 0.18) }); const u = wrap(t, 3), s = pop(u / 0.6) * (1 - smooth(2.3, 2.7, u)); tick.scale.setScalar(Math.max(0.001, s)); tick.position.y = 0; ok.rotation.y = (1 - s) * 2 }
  },
}

export default scenes
