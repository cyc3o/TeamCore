import { useRef } from 'react'
import { Boat, Check, Ticket, WifiSlash } from '@phosphor-icons/react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './webapp.css'

const live = { sea: '#46c3b3', deep: '#2aa99a', land: '#fff4d4', park: '#a8d977', road: '#f3d48e', roof: '#ff9a6b', way: '#ffffff' }
const saved = { sea: '#d5e4e1', deep: '#c5d8d4', land: '#f3f6f5', park: '#dde9e2', road: '#e2e9e7', roof: '#cbd8d5', way: '#ffffff' }
const roofs = [[14, 164, 26, 20], [18, 192, 20, 24], [46, 200, 26, 18], [16, 224, 30, 22], [54, 226, 22, 26], [232, 40, 20, 16], [258, 34, 24, 18], [262, 60, 18, 16]]

// A harbour seen from above: the town, an island and a small rock, and the ferry's way between them.
const Harbour = ({ c }) => (
  <svg className="vp-sea" viewBox="0 0 312 268" preserveAspectRatio="xMidYMid slice">
    <rect width="312" height="268" fill={c.sea} /><path d="M0 0H150L96 62 118 120 54 146 0 140zM312 150L262 168 240 214 268 268H312z" fill={c.deep} />
    <path d="M0 146L46 150 84 178 92 208 126 226 134 268H0z" fill={c.land} /><path d="M0 146L46 150 40 158 0 158zM92 208L126 226 134 268H96L84 232z" fill={c.park} /><path d="M0 188H78M44 152V268" stroke={c.road} strokeWidth="7" />
    <path d="M214 34L246 14 294 20 306 52 290 88 246 92 220 68z" fill={c.land} /><path d="M246 92L290 88 306 52 294 50 276 80 240 82z" fill={c.park} />
    <path d="M200 206l16-12 20 6 2 18-18 10-18-8z" fill={c.land} />{roofs.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" fill={c.roof} />)}
    <path d="M94 196L156 142 214 62" fill="none" stroke={c.way} strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M78 186l18 22M206 54l16 14" stroke={c.way} strokeWidth="9" strokeLinecap="round" />
  </svg>
)
const Ferry = () => <svg viewBox="0 0 60 30"><path d="M22 15L0 4v22z" fill="#fff" opacity=".55" /><path d="M14 4h26q12 2 18 11-6 9-18 11H14z" fill="#fff" /><path d="M18 9h20q6 2 9 6-3 4-9 6H18z" fill="currentColor" /><path d="M22 11.500h11v7H22z" fill="#fff" /></svg>

// A page puts itself together part by part. Then its map is knocked out: a saved copy stands in, the rest goes on working,
// a ticket is still sold, and the map takes its place again.
export default function WebApp() {
  const el = useRef(null), seen = useSeen(el, 0.1)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vp on' : 'vp'}>
      <div className="vp-world">
        <i className="vp-floor" />
        <div className="vp-page">
          <i className="vp-slot vp-at-head" /><i className="vp-slot vp-at-times" /><i className="vp-slot vp-at-buy" />
          <div className="vp-slot vp-at-map vp-saved"><Harbour c={saved} /><div className="vp-was"><Ferry /></div><b><WifiSlash weight="bold" />Map Offline</b><span>Last Known Position</span></div>
          <div className="vp-part vp-at-head"><Boat weight="fill" /><b>Harbour Ferries</b><span>Sailings</span><span>Tickets</span></div>
          <div className="vp-part vp-at-times"><h3>Next Sailings</h3>{[['10:20', 'Island'], ['10:40', 'Old Town'], ['11:05', 'Lighthouse']].map(([time, to]) => <p key={time}><b>{time}</b>{to}</p>)}</div>
          <div className="vp-part vp-at-map"><Harbour c={live} /><div className="vp-ferry"><Ferry /></div><em>Island</em></div>
          <div className="vp-part vp-at-buy"><p><b>Island, 10:20</b></p><div className="vp-press">Buy Ticket<div><Check weight="bold" />Ticket Ready</div></div></div>
          <div className="vp-ticket"><div><b>10:20</b><span>Harbour to Island</span></div><Ticket weight="fill" /></div>
        </div>
      </div>
    </div>
  )
}
