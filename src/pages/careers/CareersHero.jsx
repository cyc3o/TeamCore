import { ArrowDown } from '@phosphor-icons/react'
import Crumb from '../../components/Crumb.jsx'
import Nav from '../../components/Nav.jsx'
import { useStage } from './useStage.js'
import '../product-detail/hero.css'

// The blocks of one screen. Every sheet holds the same ones, so a change made on the design is followed by the code and then by the product.
const blocks = ['head', 'big', 'left', 'right', 'go']
const code = { head: '<Header />', big: '<Chart />', left: '<Tile />', right: '<Tile />', go: '<Button />' }
const product = {
  head: <><i className="cr-face" /><i className="cr-bar" /></>,
  big: [44, 62, 38, 78, 56, 92, 70].map((h, k) => <i key={k} className="cr-col" style={{ height: `${h}%` }} />),
  left: <><i className="cr-spot" /><i className="cr-bar" /></>,
  right: <><i className="cr-spot" /><i className="cr-bar" /></>,
  go: <i className="cr-bar" />,
}

const Sheet = ({ kind, children }) => (
  <div className={`cr-sheet cr-${kind}`}>{blocks.map((b) => <div key={b} className={`cr-block cr-${b}`}>{children(b)}</div>)}</div>
)

function Stage() {
  const [ref, seen] = useStage()
  return (
    <div className={seen ? 'cr-stage live' : 'cr-stage'} ref={ref}>
      <div className="cr-turn"><div className="cr-stack">
        <Sheet kind="code">{(b) => <code>{code[b]}</code>}</Sheet>
        <Sheet kind="plan">{() => null}</Sheet>
        <Sheet kind="made">{(b) => product[b]}</Sheet>
      </div></div>
      <b className="cr-tag cr-tag-made">Product</b><b className="cr-tag cr-tag-plan">Design</b><b className="cr-tag cr-tag-code">Engineering</b>
    </div>
  )
}

export default function CareersHero() {
  return (
    <header className="page-top ph cr-top" id="top">
      <Nav />
      <div className="wrap ph-grid">
        <div className="ph-words">
          <Crumb trail={[]} here="Careers" />
          <h1>Build Software<br />That Matters.</h1>
          <p>Join a software studio where strategy, design and engineering work together to solve meaningful problems.</p>
          <div className="actions"><a className="btn light" href="#roles">See the Roles <ArrowDown size={18} /></a></div>
        </div>
        <div className="ph-stage" aria-hidden="true"><Stage /></div>
      </div>
    </header>
  )
}
