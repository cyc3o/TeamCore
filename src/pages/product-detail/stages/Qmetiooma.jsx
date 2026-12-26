import { useRef } from 'react'
import { Cookie, Eye, LockSimple, Megaphone } from '@phosphor-icons/react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './qmetiooma.css'

// The page that was asked for: the same one stands at the far end and, once it is back, in the window.
const Page = () => (
  <div className="sq-page">
    <svg className="sq-part" viewBox="0 0 200 88" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="88" fill="#d3ef7c" /><path d="M0 0h84L30 88H0z" fill="#e4f7a6" />
      <path d="M58 78C66 34 104 10 160 12c-4 42-42 70-102 66z" fill="#6f9a08" /><path d="M58 78C66 34 104 10 160 12z" fill="#8fbe1c" />
      <path d="M44 86L160 12M80 63l4-29M102 49l5-28M80 63l34 4M102 49l36-3" fill="none" stroke="#e9f8b8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
    <i className="sq-part sq-title" /><i className="sq-part" /><i className="sq-part sq-short" />
  </div>
)

const Box = ({ n }) => <div className={`sq-box sq-box${n}`}><i /><i /><i /></div>

// A request leaves the window in three wrappings. The opening in each pane of glass is one size smaller, so each keeps one back.
export default function Qmetiooma() {
  const box = useRef(null), seen = useSeen(box, 0.1)
  useLean(box)
  return (
    <div ref={box} className={seen ? 'sq on' : 'sq'}>
      <div className="sq-scene">
        <div className="sq-floor" />
        <div className="sq-in sq-site" style={{ '--n': 4 }}><div className="sq-far"><Page /></div></div>
        {[3, 2, 1].map((n) => (
          <div key={n} className="sq-in" style={{ '--n': n }}>
            <div className="sq-pane"><b className={`sq-gap sq-gap${n}`} /><b className={`sq-kept sq-kept${n}`} /></div>
          </div>
        ))}
        {[3, 2, 1, 0].map((n) => <i key={n} className="sq-line" style={{ '--n': n }} />)}
        <div className="sq-path"><div className="sq-send"><Box n={1} /><Box n={2} /><Box n={3} /><Box n={4} /></div></div>
        <div className="sq-in" style={{ '--n': 0 }}>
          <div className="sq-window">
            <div className="sq-tabs"><span><svg viewBox="0 0 24 24"><path d="M12 2c0 4-8 6-8 13a8 7 0 0 0 16 0c0-7-8-9-8-13z" fill="#6f9a08" /><path d="M12 7c0 3-4 4.500-4 8.500a4 4 0 0 0 4 4z" fill="#dff58e" /></svg>Tor Window</span></div>
            <div className="sq-bar"><LockSimple weight="fill" /><i /></div>
            <div className="sq-view"><Page /></div>
          </div>
        </div>
        <div className="sq-in" style={{ '--n': -0.8 }}><div className="sq-shield" /></div>
        {[Eye, Megaphone, Cookie].map((Icon, i) => <div key={i} className={`sq-spot sq-spot${i + 1}`}><div className="sq-knock"><Icon weight="fill" /></div></div>)}
      </div>
    </div>
  )
}
