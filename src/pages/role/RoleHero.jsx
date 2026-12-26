import { ArrowRight } from '../../icons.js'
import Crumb from '../../components/Crumb.jsx'
import Nav from '../../components/Nav.jsx'
import RoleStage from './RoleStages.jsx'
import { focusLabel } from './focus.js'
import '../product-detail/hero.css'

export default function RoleHero({ role: r }) {
  return (
    <header className="page-top ph ro-top" data-role={r.slug} id="top">
      <Nav />
      <div className="wrap ph-grid">
        <div className="ph-words">
          <Crumb trail={[['Careers', '/careers']]} here={r.title} />
          <h1>{r.title}</h1>
          <p>{r.text}</p>
          <div className="actions"><a className="btn light" href="#apply">Apply Now <ArrowRight size={18} /></a><a className="btn text" href="#fit">Is It for You?</a></div>
          <dl className="ph-facts"><div><dt>Team</dt><dd>{r.team}</dd></div><div><dt>Focus</dt><dd>{focusLabel(r.focus)}</dd></div></dl>
        </div>
        <div className="ph-stage" key={r.slug} aria-hidden="true"><RoleStage slug={r.slug} /></div>
      </div>
    </header>
  )
}
