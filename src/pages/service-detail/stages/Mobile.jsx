import { useRef, useState } from 'react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import { edge } from './Custom.jsx'
import './mobile.css'

/* A phone lies in the light with one job half done. The signal goes, a call comes in over the top, and when both are
   over the job carries on from the point where it stopped. The resting picture is the moment of the interruption. */
const photos = [
  { name: 'Front Steps', art: (id) => (
    <>
      <linearGradient id={id} x2="1" y2="1"><stop stopColor="#ffe6cf" /><stop offset="1" stopColor="#f2a68f" /></linearGradient>
      <rect width="216" height="200" fill={`url(#${id})`} />
      {[0, 1, 2, 3].map((n) => <path key={n} d={`M0 ${30 + n * 32}h216`} stroke="#c96f63" strokeOpacity=".28" strokeWidth="1.500" />)}
      <path d="M70 134V66a38 38 0 0 1 76 0v68z" fill="#fff3e6" /><path d="M78 134V68a30 30 0 0 1 60 0v66z" fill="#5a1639" /><path d="M108 38a30 30 0 0 1 30 30v66h-30z" fill="#7d2550" /><path d="M85 78h16v24H85zM115 78h16v24h-16z" fill="#ffb98a" opacity=".85" /><rect x="101" y="108" width="4" height="13" rx="2" fill="#ffd9a0" /><rect x="111" y="108" width="4" height="13" rx="2" fill="#ffd9a0" />
      <path d="M146 0h70v134h-44z" fill="#8a2f4c" opacity=".2" />
      {[0, 1, 2, 3].map((n) => <g key={n}><path d={`M${52 - n * 14} ${134 + n * 17}h${112 + n * 28}l5 6H${47 - n * 14}z`} fill="#fff6ec" /><path d={`M${47 - n * 14} ${140 + n * 17}h${122 + n * 28}v11H${47 - n * 14}z`} fill={['#e59a88', '#dc8c7f', '#d17d75', '#c56f6d'][n]} /></g>)}
    </>
  ) },
  { name: 'Roof Line', art: (id) => (
    <>
      <linearGradient id={id} x2=".4" y2="1"><stop stopColor="#8fc6ff" /><stop offset="1" stopColor="#e8f4ff" /></linearGradient>
      <rect width="216" height="200" fill={`url(#${id})`} />
      <path d="M0 200v-74L128 68l88 62v70z" fill="#3558b8" /><path d="M128 68l88 62v70h-60z" fill="#213c8c" />
      {[0, 1, 2, 3, 4, 5, 6].map((n) => <path key={n} d={`M${2 + n * 20} ${125 - n * 9.100}L${n * 24 - 6} 200`} stroke="#a9c6ff" strokeOpacity=".75" strokeWidth="2" />)}
      <path d="M0 126L128 68l88 62v-9L128 58 0 116z" fill="#fff" />
      <path d="M52 62h28v46L52 121z" fill="#d9785a" /><path d="M80 62h11v41l-11 5z" fill="#a94f3a" /><path d="M47 54h48v9H47z" fill="#ffe3d3" />
    </>
  ) },
]
const Photo = ({ of: { name, art }, id }) => (
  <svg viewBox="0 0 216 200">
    <clipPath id={`${id}-c`}><rect width="216" height="200" rx="22" /></clipPath>
    <g clipPath={`url(#${id}-c)`}>{art(id)}</g>
    <rect x="12" y="150" width={name.length * 11.500 + 22} height="34" rx="11" fill="#fff" /><text x="23" y="174">{name}</text>
  </svg>
)
const Handset = ({ x, c, turn }) => <g transform={`translate(${x} 46)`}><circle r="22" fill={c} /><path transform={turn ? 'rotate(135)' : undefined} d="M-9.500-7.500c-1 9 8 18 17 17l2.500-5.500-6-3.500-2.500 2.500c-2.500-1.200-4.500-3.200-5.500-5.500l2.500-2.500-3-6z" fill="#fff" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" /></g>

export default function Mobile() {
  const el = useRef(null), seen = useSeen(el, 0.2)
  const [shot, setShot] = useState(0)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vm on' : 'vm'}>
      <div className="vm-world">
        <div className="vm-shade" />
        <i className="vm-key vm-key1" /><i className="vm-key vm-key2" />
        <div className="vm-phone" style={{ boxShadow: edge(20, -0.29, 0.72, '#9c5272').replace(/#9c5272/g, (c, at, all) => (at < all.length * 0.16 ? '#ffe3ee' : at > all.length * 0.86 ? '#6d2a49' : '#c98aa6')) }}>
          <div className="vm-glass">
            <div className="vm-app">
              <svg viewBox="0 0 244 506">
                <text x="14" y="30" className="vm-small">9:41</text>
                <text x="14" y="79" className="vm-title">Site Photos</text>
                <rect x="14" y="350" width="216" height="14" rx="7" fill="#ffdbe8" />
                <rect x="14" y="386" width="216" height="38" rx="13" fill="#fff3f7" /><text x="28" y="412" className="vm-small">Notes Kept</text><path d="M196 405l6 6 12-13" className="vm-line" stroke="#c22c6b" strokeWidth="4" />
                <rect x="14" y="438" width="216" height="52" rx="18" fill="#c22c6b" /><text x="122" y="472" textAnchor="middle" fill="#fff">Add Another</text>
              </svg>
              <div className="vm-says vm-kept">Saved on Phone</div><div className="vm-says vm-sending">Sending</div><div className="vm-says vm-sent">Sent</div>
              <div className="vm-track"><i /></div>
            </div>
            <i className="vm-island" />
          </div>
        </div>
        <div className="vm-photo" onAnimationIteration={(e) => e.animationName === 'vm-photo' && setShot((n) => (n + 1) % photos.length)}><Photo of={photos[shot]} id="vm-sky" /></div>
        <div className="vm-signal" style={{ boxShadow: `${edge(6, -0.29, 0.72, '#e6a9c1')}, calc(var(--u) * -18) calc(var(--u) * 44) calc(var(--u) * 34) calc(var(--u) * -10) #8a1f4c66` }}>
          <svg viewBox="0 0 124 112">{[0, 1, 2, 3].map((n) => <g key={n}><rect x={25 + n * 20} y={54 - n * 12} width="14" height={16 + n * 12} rx="5" fill="#f7d3e0" /><rect x={25 + n * 20} y={54 - n * 12} width="14" height={16 + n * 12} rx="5" fill="#c22c6b" className="vm-bar" style={{ '--i': n }} /></g>)}
            <g className="vm-none"><path d="M36 25l54 44" stroke="#fff" strokeWidth="13" strokeLinecap="round" /><path d="M36 25l54 44" stroke="#3b0f2b" strokeWidth="5" strokeLinecap="round" /></g>
            <text x="62" y="97" textAnchor="middle" className="vm-small vm-none">No Signal</text><text x="62" y="97" textAnchor="middle" className="vm-small vm-back">Online</text></svg>
        </div>
        <div className="vm-call" style={{ boxShadow: `${edge(7, -0.29, 0.72, '#1c0514')}, calc(var(--u) * -26) calc(var(--u) * 62) calc(var(--u) * 44) calc(var(--u) * -12) #3b0f2b80` }}>
          <svg viewBox="0 0 330 92"><text x="26" y="42" fill="#fff" className="vm-ring">Incoming Call</text><text x="26" y="69" fill="#ffc4da" className="vm-small">Site Office</text><Handset x={232} c="#e5393f" turn /><Handset x={288} c="#1f9d57" /></svg>
        </div>
      </div>
    </div>
  )
}
