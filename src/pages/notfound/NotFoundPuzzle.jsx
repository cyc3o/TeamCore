import { useEffect, useRef, useState } from 'react'
import { still, useSeen } from '../../components/useSeen.js'

// The five parts of the logo (the shapes of assets/mark-front.svg): the middle of each,
// and where it lies when the logo is in pieces, as [right, down, turn].
const parts = [
  { at: [151, 155], loose: [-150, -140, -22], d: 'M230.519 161.933L212.738 191.729C212.221 192.599 211.287 193.125 210.272 193.125H115.6C114.593 193.125 113.65 192.59 113.133 191.729L71.6686 122.21C70.5261 120.296 71.9043 117.866 74.1349 117.866H204.278C205.285 117.866 206.219 118.392 206.744 119.263L230.528 158.987C231.063 159.902 231.063 161.027 230.519 161.933Z' },
  { at: [105, 333], loose: [-122, -84, 28], d: 'M186.415 303.537L111.266 429.51H23.6389L138.848 236.376H146.356L186.415 303.537Z' },
  { at: [189, 144], loose: [172, -58, 16], d: 'M377.291 175.008C377.599 174.492 377.599 173.848 377.291 173.331L344.204 117.875L333.976 100.72L318.789 75.2589L317.02 72.3029L274.368 0.798048C274.068 0.299345 273.543 0.000123836 272.962 0.000123836H1.64087C0.371445 0.000123836 -0.417411 1.38742 0.235436 2.4755L43.1692 74.461C43.4684 74.9597 43.9943 75.2589 44.5746 75.2589H227.698H230.92C231.064 75.2589 231.198 75.3349 231.272 75.4589L256.578 117.875L273.207 145.748L290.031 173.96C290.107 174.087 290.109 174.245 290.035 174.373L289.973 174.483L278.847 193.134L265.681 215.204C265.373 215.721 265.373 216.365 265.681 216.881L276.979 235.75L307.663 287.026C308.298 288.087 309.839 288.087 310.474 287.026L333.858 247.819L333.976 247.629L341.058 235.76L366.474 193.143L377.291 175.008Z' },
  { at: [223, 332], loose: [-55, 98, -35], d: 'M307.382 370.473L272.536 428.884H254.601L240.221 404.783L196.407 331.329L179.451 302.912L139.078 236.376L226.792 235.75L240.13 258.029L284.016 331.356V331.365L293.808 347.705L307.382 370.473Z' },
  { at: [387, 311], loose: [84, 72, 20], d: 'M500.806 193.134L475.381 235.75L444.951 286.754L401.138 360.199V360.208L376.347 401.764L376.085 402.199L360.171 428.884H272.536L307.381 370.473L307.409 370.427L332.199 328.872L332.462 328.437L357.252 286.881L357.324 286.754L387.745 235.75L401.138 213.309L413.17 193.134H500.806Z' },
]
const home = [0, 0, 0]
const mended = parts.map(() => home)
const broken = parts.map((p) => p.loose)
const isHome = (p) => p === home
const depth = [6, 5, 4, 3, 2, 1] // the sides of the solid are the shape repeated a little further down

// The mark arrives whole, falls apart, and goes back together by dragging, by tapping, or all at once.
export default function NotFoundPuzzle() {
  const [places, setPlaces] = useState(still() ? broken : mended)
  const [fell, setFell] = useState(still)
  const [held, setHeld] = useState(-1)
  const [cascade, setCascade] = useState(true) // moving all together, one just after another
  const box = useRef(null)
  const faces = useRef(null)
  const drag = useRef(null)
  const seen = useSeen(box, 0.3)
  const whole = fell && held < 0 && places.every(isHome)

  useEffect(() => {
    if (!seen || fell) return
    const t = setTimeout(() => { setFell(true); setPlaces(broken) }, 550)
    return () => clearTimeout(t)
  }, [seen, fell])

  // A finger on a loose piece drags it, a finger anywhere else scrolls the page.
  // Browsers do not follow touch-action inside a drawing, so the scroll is stopped here.
  useEffect(() => {
    const el = faces.current
    const stop = (e) => { if (e.target.closest('.nf-loose')) e.preventDefault() }
    el.addEventListener('touchstart', stop, { passive: false })
    return () => el.removeEventListener('touchstart', stop)
  }, [])

  const put = (i, place) => setPlaces((all) => all.map((p, n) => (n === i ? place : p)))
  const all = () => { setCascade(true); setPlaces(whole ? broken : mended) }

  const down = (e, i) => {
    if (!fell || e.button || drag.current) return
    const svg = e.currentTarget.ownerSVGElement
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { i, id: e.pointerId, x: e.clientX, y: e.clientY, from: places[i], unit: 790 / svg.getBoundingClientRect().width, moved: false }
    setCascade(false)
  }
  const move = (e) => {
    const g = drag.current
    if (!g || g.id !== e.pointerId) return
    const dx = (e.clientX - g.x) * g.unit, dy = (e.clientY - g.y) * g.unit
    if (!g.moved && Math.hypot(dx, dy) < 8) return
    g.moved = true
    setHeld(g.i)
    const [cx, cy] = parts[g.i].at
    // a piece cannot leave the panel, and it straightens a little in the hand
    const x = Math.min(600 - cx, Math.max(-100 - cx, g.from[0] + dx)), y = Math.min(520 - cy, Math.max(-90 - cy, g.from[1] + dy))
    put(g.i, [x, y, g.from[2] * 0.4])
  }
  const up = (e) => {
    const g = drag.current
    if (!g || g.id !== e.pointerId) return
    drag.current = null
    setHeld(-1)
    const [x, y] = places[g.i]
    if (e.type === 'pointerup' && (!g.moved || Math.hypot(x, y) < 75)) put(g.i, home)
  }
  const press = (e, i) => {
    if (!fell || (e.key !== 'Enter' && e.key !== ' ')) return
    e.preventDefault()
    setCascade(false)
    put(i, home)
  }

  const layer = (draw, buttons) => parts.map(({ at: [cx, cy], d }, i) => {
    const [x, y, r] = places[i]
    const hands = buttons && {
      role: 'button', tabIndex: 0, 'aria-label': `Logo piece ${i + 1}, ${isHome(places[i]) ? 'in place' : 'loose'}`,
      onPointerDown: (e) => down(e, i), onPointerMove: move, onPointerUp: up, onPointerCancel: up, onKeyDown: (e) => press(e, i),
    }
    return (
      <g key={i} {...hands} className={`nf-piece ${isHome(places[i]) ? '' : 'nf-loose'} ${held === i ? 'nf-held' : ''}`}
        style={{ transform: `translate(${cx + x}px,${cy + y}px)`, '--late': cascade ? `${i * 70}ms` : '0ms' }}>
        <g className="nf-turn" style={{ transform: `rotate(${r}deg)` }}>
          <g className="nf-sway" style={{ animationDelay: `${i * -0.9}s` }}><g transform={`translate(${-cx} ${-cy})`}>{draw(d)}</g></g>
        </g>
      </g>
    )
  })

  return (
    <div className={`nf-puzzle ${seen ? 'nf-seen' : ''}`} ref={box}>
      <div className="nf-words" aria-live="polite">
        <h2>{whole ? 'Back in One Piece.' : 'Something Came Apart.'}</h2>
        <p>{whole ? 'The page is still missing, but every link here leads somewhere real.' : 'Drag the pieces back into place, or tap one and it finds its own way.'}</p>
      </div>
      <svg viewBox="0 0 790 698" role="group" aria-label="The Ryvont logo in five pieces">
        <g transform="translate(145 135)">
          <g className="nf-ghost">{parts.map(({ d }) => <path key={d} d={d} />)}</g>
          <g className={whole ? 'nf-whole' : ''}>
            <g className="nf-sides" aria-hidden="true">{layer((d) => depth.map((n) => <path key={n} d={d} transform={`translate(${n * -2} ${n * 2.4})`} />))}</g>
            <g className="nf-faces" ref={faces}>{layer((d) => <path d={d} />, true)}</g>
          </g>
        </g>
      </svg>
      <button className="btn light nf-all" onClick={all} disabled={!fell}>{whole ? 'Break It Again' : 'Put It Together'}</button>
    </div>
  )
}
