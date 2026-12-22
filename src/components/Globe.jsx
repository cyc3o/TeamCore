import { useEffect, useRef } from 'react'
// Bundled with the code, not fetched, so the land is there when the page appears.
import shapes from '../assets/globe.json'

const TAU = Math.PI * 2
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// [lon, lat, lon, lat, ...] in degrees to x, y, z on a unit sphere.
function sphere(list) {
  const out = new Float32Array((list.length / 2) * 3)
  for (let i = 0, o = 0; i < list.length; i += 2) {
    const lon = (list[i] * Math.PI) / 180, lat = (list[i + 1] * Math.PI) / 180
    out[o++] = Math.cos(lat) * Math.sin(lon)
    out[o++] = Math.sin(lat)
    out[o++] = Math.cos(lat) * Math.cos(lon)
  }
  return out
}

// Orbits: size, tilt towards the viewer, lean, speed of the light on them, brightness.
const rings = [[1.12, -0.95, -0.8, 0.42, 1], [1.36, -1.12, -0.62, -0.3, 0.9], [1.28, 0.8, 0.5, 0.24, 0.45]]
const TILT = 0.38

// Neon dotted globe behind the logo. Land shapes: Natural Earth (public domain), in globe.json.
export default function Globe() {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const c = el.getContext('2d')
    const land = { dots: sphere(shapes.dots), lines: shapes.lines.map(sphere) }
    let w = 0, h = 0, raf = 0, last = 0, turn = 1.1, seen = false
    let stars = []

    const size = () => {
      w = el.clientWidth
      h = el.clientHeight
      const dpr = Math.min(1.5, devicePixelRatio || 1, Math.sqrt(4e6 / (w * h || 1)))
      el.width = w * dpr
      el.height = h * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = Array.from({ length: Math.round((w * h) / 9000) }, (_, i) => {
        const r = (n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v) }
        return [r(1) * w, r(2) * h, 0.4 + r(3) * 0.9, r(4) * TAU]
      })
    }

    const glow = (x, y, r, stops) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      stops.forEach(([at, color]) => g.addColorStop(at, color))
      c.fillStyle = g
      c.fillRect(x - r, y - r, r * 2, r * 2)
    }

    const draw = (t) => {
      const wide = w > 1180
      const R = wide ? Math.min(h * 0.72, w * 0.4) : Math.min(w * 0.72, 350)
      const X = w * (wide ? 0.8 : 0.56)
      const Y = wide ? h * 1.04 : h - R * 0.1
      const sin = Math.sin(turn), cos = Math.cos(turn), ts = Math.sin(TILT), tc = Math.cos(TILT)
      c.globalCompositeOperation = 'source-over'
      c.clearRect(0, 0, w, h)
      c.globalCompositeOperation = 'lighter'

      for (const [x, y, r, p] of stars) {
        c.globalAlpha = 0.25 + 0.3 * Math.sin(t * 0.8 + p)
        c.fillStyle = '#bcd2ff'
        c.fillRect(x, y, r, r)
      }
      c.globalAlpha = 1

      glow(X, Y, R * 1.75, [[0, '#1d1bd055'], [0.5, '#1d1bd04d'], [1, '#1d1bd000']])

      const orbit = ([size, tilt, lean, speed, light], front) => {
        const at = (k) => {
          const x = Math.cos(k) * size, y0 = Math.sin(k) * size
          const y = y0 * Math.cos(tilt), z = y0 * Math.sin(tilt)
          return [X + (x * Math.cos(lean) - y * Math.sin(lean)) * R, Y + (x * Math.sin(lean) + y * Math.cos(lean)) * R, z]
        }
        c.beginPath()
        let pen = false
        for (let i = 0; i <= 120; i++) {
          const [x, y, z] = at((i / 120) * TAU)
          if (front ? z >= -0.05 : z <= 0.02) { pen ? c.lineTo(x, y) : c.moveTo(x, y); pen = true } else pen = false
        }
        c.strokeStyle = '#c23bff'
        for (const [width, alpha] of [[16, 0.1], [7, 0.24], [2.4, 0.95]]) {
          c.globalAlpha = alpha * light * (front ? 1 : 0.6)
          c.lineWidth = width
          c.stroke()
        }
        // The light that runs round the orbit, with its tail.
        const head = t * speed
        for (let i = 0; i < 26; i++) {
          const [x1, y1, z] = at(head - Math.sign(speed) * i * 0.035)
          if (z >= 0 !== front) continue
          const [x2, y2] = at(head - Math.sign(speed) * (i + 1) * 0.035)
          c.beginPath()
          c.moveTo(x1, y1)
          c.lineTo(x2, y2)
          c.strokeStyle = '#ff7df2'
          c.lineWidth = 4 * (1 - i / 26)
          c.globalAlpha = light * (1 - i / 26)
          c.stroke()
        }
        const [hx, hy, hz] = at(head)
        c.globalAlpha = light
        if (hz >= 0 === front) glow(hx, hy, R * 0.16, [[0, '#ffffff'], [0.12, '#ffb3f8cc'], [0.4, '#d63bff44'], [1, '#d63bff00']])
        c.globalAlpha = 1
      }
      rings.forEach((r) => orbit(r, false))

      // The ball hides what is behind it, then gets its lit edge.
      c.globalCompositeOperation = 'source-over'
      const body = c.createRadialGradient(X + R * 0.25, Y + R * 0.2, R * 0.1, X, Y, R)
      body.addColorStop(0, '#1a12b8'); body.addColorStop(0.6, '#0d0a6b'); body.addColorStop(0.9, '#0a2f86'); body.addColorStop(1, '#1b8fd0')
      c.beginPath()
      c.arc(X, Y, R, 0, TAU)
      c.fillStyle = body
      c.fill()
      c.globalCompositeOperation = 'lighter'
      const rim = c.createRadialGradient(X, Y, R * 0.97, X, Y, R * 1.14)
      rim.addColorStop(0, '#2fb7ff66'); rim.addColorStop(1, '#2fb7ff00')
      c.beginPath()
      c.arc(X, Y, R * 1.14, 0, TAU)
      c.arc(X, Y, R, 0, TAU, true)
      c.fillStyle = rim
      c.fill()

      {
        const ink = c.createRadialGradient(X - R * 0.35, Y - R * 0.45, 0, X - R * 0.35, Y - R * 0.45, R * 1.5)
        ink.addColorStop(0, '#ffd9ff'); ink.addColorStop(0.35, '#d9a6ff'); ink.addColorStop(0.7, '#5fc4ff'); ink.addColorStop(1, '#2f7bd6')
        const { dots, lines } = land
        c.fillStyle = c.strokeStyle = ink
        const dot = Math.max(0.9, R * 0.0032)
        // Two passes, so dots fade towards the edge of the ball.
        for (const [from, to, alpha] of [[0.06, 0.38, 0.4], [0.38, 1.1, 0.85]]) {
          c.beginPath()
          for (let i = 0; i < dots.length; i += 3) {
            const z1 = dots[i + 2] * cos - dots[i] * sin
            const z = z1 * tc + dots[i + 1] * ts
            if (z < from || z >= to) continue
            const x = X + (dots[i] * cos + dots[i + 2] * sin) * R
            const y = Y - (dots[i + 1] * tc - z1 * ts) * R
            c.moveTo(x + dot, y)
            c.arc(x, y, dot, 0, TAU)
          }
          c.globalAlpha = alpha
          c.fill()
        }
        c.beginPath()
        for (const line of lines) {
          let pen = false
          for (let i = 0; i < line.length; i += 3) {
            const z1 = line[i + 2] * cos - line[i] * sin
            if (z1 * tc + line[i + 1] * ts < 0.02) { pen = false; continue }
            const x = X + (line[i] * cos + line[i + 2] * sin) * R
            const y = Y - (line[i + 1] * tc - z1 * ts) * R
            pen ? c.lineTo(x, y) : c.moveTo(x, y)
            pen = true
          }
        }
        for (const [width, alpha] of [[4, 0.16], [1.2, 0.85]]) { c.lineWidth = width; c.globalAlpha = alpha; c.stroke() }
        c.globalAlpha = 1
      }
      glow(X - R * 0.4, Y - R * 0.5, R * 0.6, [[0, '#ff4df04d'], [0.4, '#a030ff2b'], [1, '#a030ff00']])
      rings.forEach((r) => orbit(r, true))
    }

    // Around 30 pictures a second is plenty for a slow turn.
    const frame = (now) => {
      raf = seen && !still() ? requestAnimationFrame(frame) : 0
      if (now - last < 30) return
      turn -= Math.min(0.1, (now - last) / 1000) * 0.07
      last = now
      draw(now / 1000)
    }
    const wake = () => { if (still()) draw(2); else if (!raf && seen) raf = requestAnimationFrame(frame) }

    const resize = new ResizeObserver(() => { size(); draw(last / 1000) })
    resize.observe(el)
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      wake()
    }, { rootMargin: '200px' })
    view.observe(el)
    return () => { resize.disconnect(); view.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return <canvas className="globe" ref={canvas} aria-hidden="true" />
}
