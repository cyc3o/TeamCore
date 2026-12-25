import { useEffect, useRef, useState } from 'react'
import { RefreshCw } from '../../icons.js'
import { still, useSeen } from '../useSeen.js'
import { brain, puzzles } from './brain.js'

const COLS = 64, ROWS = 36
const ground = [240, 243, 255], sides = [[255, 138, 61], [73, 113, 255]]

// A real neural network, training in the page: it colours the field by what it thinks belongs there, and every dot added changes its mind.
export default function Learner() {
  const box = useRef(null), field = useRef(null), words = useRef(null), run = useRef(null)
  const [side, setSide] = useState(1)
  const seen = useSeen(box, 0.15)

  useEffect(() => {
    const canvas = field.current, ctx = canvas.getContext('2d'), small = document.createElement('canvas'), sctx = small.getContext('2d')
    small.width = COLS; small.height = ROWS
    const pixels = sctx.createImageData(COLS, ROWS)
    let net, dots, steps, fresh, frame = 0, puzzle = 0, w = 0, h = 0, wide = 1, last = { right: 0 }, ticks = 0
    const say = () => { words.current.textContent = `Trained ${steps.toLocaleString('en-US')} Times · ${Math.round(last.right * 100)}% Right` }
    function draw() {
      for (let r = 0, i = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++, i += 4) {
        const p = net.ask(((c + 0.5) / COLS * 2 - 1) * wide, (r + 0.5) / ROWS * 2 - 1), sure = Math.abs(p * 2 - 1) ** 1.3 * 0.62, to = sides[p > 0.5 ? 1 : 0]
        for (let k = 0; k < 3; k++) pixels.data[i + k] = ground[k] + (to[k] - ground[k]) * sure
        pixels.data[i + 3] = 255
      }
      sctx.putImageData(pixels, 0, 0)
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(small, 0, 0, w, h)
      const size = Math.min(w, h) * 0.017 + 1
      for (const d of dots) {
        ctx.beginPath(); ctx.arc((d.x / wide + 1) / 2 * w, (d.y + 1) / 2 * h, size, 0, 7)
        ctx.fillStyle = d.c ? '#2f55e8' : '#ec6410'; ctx.fill(); ctx.lineWidth = size * 0.36; ctx.strokeStyle = '#fff'; ctx.stroke()
      }
    }
    const settled = () => (last.loss < 0.02 && fresh > 300) || fresh > 5000
    function tick() {
      for (let i = 0; i < 6; i++) { last = net.learn(dots); steps++; fresh++ }
      if (ticks++ % 2 === 0) { draw(); say() }
      frame = settled() ? 0 : requestAnimationFrame(tick)
    }
    const api = run.current = {
      on: false,
      wake() { if (!api.on || frame) return; if (still()) { for (let i = 0; i < 700; i++) { last = net.learn(dots); steps++; fresh++ } draw(); say() } else if (!settled()) frame = requestAnimationFrame(tick) },
      rest() { cancelAnimationFrame(frame); frame = 0 },
      fresh(next) { api.rest(); if (next) puzzle++; dots = puzzles[puzzle % puzzles.length]().map((d) => ({ ...d, x: d.x * Math.min(wide, 1.35) })); net = brain(puzzle + 3); steps = 0; fresh = 0; last = { right: 0 }; draw(); say(); api.wake() },
      add(e, c) { const r = canvas.getBoundingClientRect(); dots.push({ x: ((e.clientX - r.left) / r.width * 2 - 1) * wide, y: (e.clientY - r.top) / r.height * 2 - 1, c }); if (dots.length > 160) dots.shift(); fresh = 0; draw(); api.wake() },
    }
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2), r = canvas.getBoundingClientRect()
      if (!r.width) return
      w = canvas.width = Math.round(r.width * ratio); h = canvas.height = Math.round(r.height * ratio); wide = w / h
      if (dots) draw(); else api.fresh()
    })
    size.observe(canvas)
    return () => { api.on = false; api.rest(); size.disconnect() }
  }, [])
  useEffect(() => { run.current.on = seen; if (seen) run.current.wake(); else run.current.rest() }, [seen])

  const stroke = useRef(null)
  const move = (e) => {
    if (!stroke.current || e.pointerType === 'touch' || Math.hypot(e.clientX - stroke.current.x, e.clientY - stroke.current.y) < 24) return
    stroke.current = { x: e.clientX, y: e.clientY }; run.current.add(e, side)
  }
  return (
    <div className="lab-learn" ref={box}>
      <canvas ref={field} role="img" aria-label="A small neural network learning to tell two groups of dots apart"
        onPointerDown={(e) => { if (e.pointerType !== 'touch') { stroke.current = { x: e.clientX, y: e.clientY }; run.current.add(e, side) } }}
        onPointerMove={move} onPointerUp={() => { stroke.current = null }} onPointerLeave={() => { stroke.current = null }}
        onClick={(e) => { if (e.nativeEvent.pointerType === 'touch') run.current.add(e, side) }} />
      <p className="lab-note" ref={words}>Trained 0 Times</p>
      <div className="lab-bar">
        {['Orange', 'Blue'].map((n, i) => <button key={n} className="lab-dot" style={{ '--c': i ? '#4971ff' : '#ff8a3d' }} aria-label={`Add ${n} dots`} aria-pressed={side === i} onClick={() => setSide(i)} />)}
        <button onClick={() => run.current.fresh(true)}><RefreshCw size={16} />New Puzzle</button>
      </div>
    </div>
  )
}
