import { useEffect, useId, useRef } from 'react'
import { a } from '../../data.js'
import './robot.css'

// The head alone is also the assistant's logo. Moods: calm, happy, think, sorry, wow, love.
export function Head({ mood = 'calm' }) {
  const id = useId(), eyes = useRef(null)
  // It blinks when it feels like it. Nothing runs in between.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let t
    const blink = () => { t = setTimeout(() => { if (!document.hidden && eyes.current.checkVisibility?.({ visibilityProperty: true }) !== false) eyes.current.animate([{ transform: 'none' }, { transform: 'scaleY(.08)' }, { transform: 'none' }], { duration: 260, easing: 'ease-in-out' }); blink() }, 2600 + Math.random() * 3800) }
    blink()
    return () => clearTimeout(t)
  }, [])
  return (
    <g className={`rb-head is-${mood}`}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2=".5" y2="1"><stop stopColor="#fff" /><stop offset=".6" stopColor="#eaf0ff" /><stop offset="1" stopColor="#b4c3f5" /></linearGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1a2358" /><stop offset="1" stopColor="#070a20" /></linearGradient>
      </defs>
      <g className="rb-aerial"><path d="M80 24V12" stroke="#9fb2f0" strokeWidth="4" strokeLinecap="round" /><circle cx="80" cy="9" r="6" fill="#4971ff" /></g>
      <rect x="25" y="46" width="14" height="26" rx="7" fill="#6f8dff" /><rect x="121" y="46" width="14" height="26" rx="7" fill="#6f8dff" />
      <rect x="31" y="22" width="98" height="74" rx="35" fill={`url(#${id}s)`} />
      <rect x="41" y="33" width="78" height="53" rx="25" fill={`url(#${id}v)`} />
      <path d="M53 43q8-6 22-6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".28" />
      <g className="rb-gaze">
        <g className="rb-eyes" ref={eyes} fill="#8fe3ff"><rect x="57" y="48" width="11" height="17" rx="5.500" /><rect x="92" y="48" width="11" height="17" rx="5.500" /></g>
        <g className="rb-smile" fill="none" stroke="#8fe3ff" strokeWidth="5" strokeLinecap="round"><path d="M55 60q7.500-11 15 0" /><path d="M90 60q7.500-11 15 0" /></g>
        <g className="rb-hearts" fill="#ff7fa5"><path d="M62.500 67c-9-6-9-14-4-15 2.400-.4 4 1.500 4 3 0-1.500 1.600-3.400 4-3 5 1 5 9-4 15z" /><path d="M97.500 67c-9-6-9-14-4-15 2.400-.4 4 1.500 4 3 0-1.500 1.600-3.400 4-3 5 1 5 9-4 15z" /></g>
        <g className="rb-brows" fill="none" stroke="#8fe3ff" strokeWidth="3" strokeLinecap="round"><path d="M55 47l11-5" /><path d="M105 47l-11-5" /></g>
        <g className="rb-mouth" fill="none" stroke="#8fe3ff" strokeWidth="3.500" strokeLinecap="round"><path className="rb-m1" d="M74 73q6 5 12 0" /><path className="rb-m2" d="M72 71q8 11 16 0z" fill="#8fe3ff" /><path className="rb-m3" d="M74 76q6-5 12 0" /><circle className="rb-m4" cx="80" cy="74" r="3.500" /></g>
        <g className="rb-blush" fill="#ff8fb0"><ellipse cx="54" cy="71" rx="5" ry="3" /><ellipse cx="106" cy="71" rx="5" ry="3" /></g>
      </g>
    </g>
  )
}

export const Face = ({ mood, size = 40 }) => <svg className="rb rb-face" width={size} height={size} viewBox="19 -2 122 122" aria-hidden="true"><g transform="translate(0 6)"><Head mood={mood} /></g></svg>

// The whole robot, sitting with a notebook. Its legs are a picture of their own, so they can hang in front of the edge it sits on.
export function Sitter({ mood }) {
  return (
    <svg className="rb rb-body" viewBox="0 0 160 170" aria-hidden="true">
      <rect x="49" y="92" width="62" height="78" rx="24" fill="#dfe7ff" /><rect x="49" y="92" width="62" height="78" rx="24" fill="none" stroke="#b4c3f5" strokeWidth="1.500" />
      <image href={a('logo-mark-blue.svg')} x="90" y="104" width="13" height="11" />
      <Head mood={mood} />
      <g className="rb-book"><path d="M46 122l44-7 7 38-44 8z" fill="#2b48d6" /><path d="M49 121l40-6.500 6.500 35-40 7z" fill="#fff" />
        <g fill="none" stroke="#4971ff" strokeWidth="2.600" strokeLinecap="round">{[0, 1, 2, 3].map((i) => <path key={i} className="rb-line" pathLength="1" d={`M${55 + i * 1.3} ${128 + i * 6.6}l30-5`} />)}</g>
      </g>
      <path d="M53 108q-18 14-9 34" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" /><circle cx="46" cy="143" r="8.500" fill="#6f8dff" />
      <g className="rb-hand"><path d="M0 0l-9-15" stroke="#ff8a3d" strokeWidth="4.500" strokeLinecap="round" transform="scale(-1 1)" /><path d="M10 0q22-4 24-26" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" /><circle cx="8" cy="-2" r="8.500" fill="#6f8dff" /></g>
    </svg>
  )
}
export const Legs = () => <svg className="rb rb-legs" viewBox="0 0 160 50" aria-hidden="true">{[64, 96].map((x, i) => <g key={x} className="rb-leg" style={{ '--i': i }}><path d={`M${x} 2v24`} stroke="#eaf0ff" strokeWidth="15" strokeLinecap="round" /><path d={`M${x - 10} 36q0-11 10-11t10 11q0 6-6 6h-8q-6 0-6-6z`} fill="#6f8dff" /></g>)}</svg>
