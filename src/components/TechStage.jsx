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
  useEffect(() => {
    let live = true
    const host = box.current
    import('./techStage.js').then(({ default: make }) => live && make(host, { quiet: still(), spot: small ? inCard : beside })).then((made) => {
      if (!made) return
      if (!live) { made.stop(); return }
      stage.current = made
      if (want.current) made.show(want.current)
    }).catch(() => { /* no WebGL: the flat logo stays */ })
    return () => { live = false; stage.current?.stop(); stage.current = null }
  }, [small])
  useEffect(() => { if (name) stage.current?.show(name) }, [name])
  return (
    <div className={small ? 'tech-stage small' : 'tech-stage'} style={name ? { '--glow': glows[name] } : undefined} aria-hidden="true">
      {!small && <i className="tech-glow" />}
      <div className="tech-3d" ref={box}>{!small && name && <span className="tech-flat"><TechIcon name={name} size={200} brand /></span>}</div>
    </div>
  )
}
