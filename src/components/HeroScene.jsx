import { useEffect, useRef } from 'react'
import { placing, shaderFor } from './heroScenes.js'
import { still } from './useSeen.js'

// The same picture at its full original size, for screens with the pixels to show it.
export const heroPicture = (pic) => `/assets/pages/hero-${pic}${innerWidth * (devicePixelRatio || 1) > 1700 ? '-big' : ''}.webp`

const corners = new Float32Array([-1, -1, 3, -1, -1, 3])

function program(gl, fragment) {
  const p = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, source)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null }
    gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  return p
}

// The picture behind a page's title, in motion. The still picture stays underneath, so nothing is lost without WebGL.
export default function HeroScene({ pic, nearer }) {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current // kept, because React clears the ref before a leaving page is cleaned up
    const fragment = shaderFor(pic)
    if (!fragment || still()) return
    // A fresh canvas each time: once its context is released, a canvas cannot be used again.
    const canvas = document.createElement('canvas')
    // Without a graphics card the same picture drifts slowly instead.
    const drift = () => { const i = document.createElement('i'); i.className = 'hero-drift'; el.append(i); return () => i.remove() }
    const gl = canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true, alpha: false, antialias: false, depth: false, powerPreference: 'low-power' })
    const run = gl && program(gl, fragment)
    if (!run) return drift()
    let calm
    el.append(canvas)
    let raf = 0, t = 0, last = 0, seen = true, ready = false, gone = false
    const image = new Image()
    gl.useProgram(run)
    const u = Object.fromEntries(['t', 'tall', 'size', 'view'].map((n) => [n, gl.getUniformLocation(run, n)]))
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(gl.getAttribLocation(run, 'a'), 2, gl.FLOAT, false, 0, 0)

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight, tall = image.height / image.width
      // Sharp up to 2560 across; more pixels than that would only cost frames.
      const dpr = Math.min(devicePixelRatio || 1, 2, 2560 / w)
      canvas.width = w * dpr
      canvas.height = h * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(u.size, canvas.width, canvas.height)
      gl.uniform1f(u.tall, tall)
      gl.uniform4f(u.view, ...placing(pic, nearer, w, h, tall))
    }
    const draw = () => { gl.uniform1f(u.t, t); gl.drawArrays(gl.TRIANGLES, 0, 3) }
    const frame = (now) => {
      t += Math.min(now - last, 50) / 1000
      last = now
      draw()
      raf = requestAnimationFrame(frame)
    }
    const play = () => {
      cancelAnimationFrame(raf)
      if (ready && seen && !gone) { last = performance.now(); raf = requestAnimationFrame(frame) }
    }
    const resize = new ResizeObserver(() => { if (ready && !gone) { fit(); draw() } })
    const view = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; play() })
    image.onload = () => {
      if (gone) return
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
      ready = true
      fit()
      draw()
      canvas.className = 'ready'
      resize.observe(el)
      view.observe(el)
    }
    image.src = heroPicture(pic)
    canvas.addEventListener('webglcontextlost', () => { gone = true; if (!calm) { cancelAnimationFrame(raf); canvas.remove(); calm = drift() } })
    return () => {
      calm ||= () => {}
      calm()
      gone = true
      cancelAnimationFrame(raf)
      resize.disconnect()
      view.disconnect()
      canvas.remove()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [pic, nearer])
  return <div className="hero-scene" ref={box} aria-hidden="true" />
}
