import { ArrowDown } from '@phosphor-icons/react'
import Crumb from '../../components/Crumb.jsx'
import Nav from '../../components/Nav.jsx'
import { roles } from '../../pagedata.js'
import CareersTable from './CareersTable.jsx'
import '../product-detail/hero.css'

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
const open = roles.length === 1 ? 'One position is open' : `${words[roles.length] || roles.length} positions are open`

export default function CareersHero({ onChoose }) {
  return (
    <header className="page-top ph cr-top" id="top">
      <Nav />
      <div className="wrap ph-grid">
        <div className="ph-words">
          <Crumb trail={[]} here="Careers" />
          <h1>We're Hiring.<br />Take a Seat.</h1>
          <p><b>{open} right now.</b> Join a software studio where strategy, design and engineering work together to solve meaningful problems.</p>
          <div className="actions"><a className="btn light" href="#roles">See Open Positions <ArrowDown size={18} /></a></div>
        </div>
        <div className="ph-stage" aria-hidden="true"><CareersTable onChoose={onChoose} /></div>
      </div>
    </header>
  )
}
