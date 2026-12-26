import { useEffect, useRef } from 'react'
import TechIcon from './TechIcon.jsx'
import { glows } from '../techs.js'
import { still } from './useSeen.js'

// Where the object stands: beside the words on a wide screen, under them on a narrow one.
const beside = (w, h) => (w > 900 ? [Math.min(w * 0.77, w / 2 + 420), h * 0.53, Math.min(h * 0.36, w * 0.16)] : [w / 2, h - 190, Math.min(w * 0.34, 132)])
const inCard = (w, h) => [w / 2, h / 2, w * 0.37]

// One technology as a moving 3D object (techStage.js). A new name sends the old object off and brings the next one on.
export default function TechStage({ name, small }) {
  const box = useRef(null), stage = useRef(null), want = useRef(name)
  want.current = name
  // Browsers take the graphics card away now and then (a sleeping laptop, little memory, a long-open tab). The object then comes straight
  // back, drawn by the processor instead (graphics.js); the flat logo only stands in until it is ready.
  useEffect(() => {
    let live = true, wait = 0, tries = 0, busy = false, soft = false
    const host = box.current
    const again = () => { clearTimeout(wait); if (live && tries < 6) wait = setTimeout(start, Math.min(15000, 100 * 3 ** tries++)) }
    const lost = () => { if (busy && !stage.current) return; stage.current?.stop(); stage.current = null; soft = true; again() }
    async function start() {
      if (!live || busy || stage.current) return
      busy = true
      try {
        const { default: make } = await import('./techStage.js')
        const made = live && await make(host, { quiet: still(), spot: small ? inCard : beside, lost, soft })
        if (!made) return
        if (!live) { made.stop(); return }
        stage.current = made
        if (want.current) await made.show(want.current)
        if (made.dead) throw new Error('graphics lost')
      } catch { busy = false; lost() } finally { busy = false }
    }
    const back = () => { if (!document.hidden && !stage.current) { tries = 0; start() } }
    start()
    document.addEventListener('visibilitychange', back)
    return () => { live = false; clearTimeout(wait); document.removeEventListener('visibilitychange', back); stage.current?.stop(); stage.current = null }
  }, [small])
  useEffect(() => { if (name) stage.current?.show(name)?.catch(() => {}) }, [name])
  return (
    <div className={small ? 'tech-stage small' : 'tech-stage'} style={name ? { '--glow': glows[name] } : undefined} aria-hidden="true">
      {!small && <i className="tech-glow" />}
      <div className="tech-3d" ref={box}>{!small && name && <span className="tech-flat"><TechIcon name={name} size={200} brand /></span>}</div>
    </div>
  )
}
