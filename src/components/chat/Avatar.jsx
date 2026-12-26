import { useEffect, useId, useRef } from 'react'
import { still } from './motion.js'

// Ryvo: a glass lens with two lights in it. Moods: calm, happy, think, sorry, wow, love, talk, read.
// The lights follow the pointer and the glass follows a little less, which gives it depth.
export default function Avatar({ mood = 'calm', live }) {
  const id = useId(), box = useRef(null), eyes = useRef(null)
  useEffect(() => {
    if (!live || still()) return
    let t, u, wait = 0
    const set = (x, y) => { box.current.style.setProperty('--x', x.toFixed(2)); box.current.style.setProperty('--y', y.toFixed(2)) }
    const blink = () => { t = setTimeout(() => { if (!document.hidden) eyes.current.animate([{ transform: 'none' }, { transform: 'scaleY(.06)' }, { transform: 'none' }], { duration: 230, easing: 'ease-in-out' }); blink() }, 2400 + Math.random() * 3600) }
    // With no pointer to follow it looks around by itself now and then.
    const roam = () => { u = setTimeout(() => { set(Math.random() * 1.6 - 0.8, Math.random() - 0.5); setTimeout(() => box.current && set(0, 0), 1100); roam() }, 3800 + Math.random() * 3000) }
    const look = (e) => {
      if (e.timeStamp - wait < 60) return
      wait = e.timeStamp
      const r = box.current.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, far = Math.hypot(x, y) || 1, k = Math.min(1, far / 220) / far
      set(x * k, y * k)
    }
    blink()
    if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', look, { passive: true }); else roam()
    return () => { clearTimeout(t); clearTimeout(u); removeEventListener('pointermove', look) }
  }, [live])
  return (
    <svg className={`av av-${mood}`} ref={box} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}b`} cx=".34" cy=".16" r=".95"><stop stopColor="#a9c2ff" /><stop offset=".34" stopColor="#5a85ff" /><stop offset=".7" stopColor="#2c4be6" /><stop offset="1" stopColor="#1d2aa8" /></radialGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2=".25" y2="1"><stop stopColor="#232d6b" /><stop offset=".5" stopColor="#0c1139" /><stop offset="1" stopColor="#060922" /></linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".6" /><stop offset=".45" stopColor="#fff" stopOpacity=".05" /><stop offset="1" stopColor="#9db8ff" stopOpacity=".45" /></linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#b9d3ff" /></linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#${id}b)`} /><circle cx="50" cy="50" r="49.200" fill="none" stroke={`url(#${id}r)`} strokeWidth="1.600" />
      <g className="av-glass">
        <rect x="17" y="30" width="66" height="42" rx="21" fill={`url(#${id}g)`} stroke={`url(#${id}r)`} strokeWidth="1.400" />
        <g className="av-look"><g ref={eyes} className="av-eyes" fill={`url(#${id}l)`}><rect className="av-l" x="34.500" y="41.500" width="9" height="19" rx="4.500" /><rect className="av-r" x="56.500" y="41.500" width="9" height="19" rx="4.500" /></g>
          <g className="av-bars" fill={`url(#${id}l)`}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} style={{ '--i': i }} x={32 + i * 8} y="42" width="4" height="18" rx="2" />)}</g></g>
        <path d="M24 44q4-10 17-10.500h20" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
