import { ArrowRight } from '../../icons.js'
import Crumb from '../../components/Crumb.jsx'
import Nav from '../../components/Nav.jsx'
import Custom from './stages/Custom.jsx'
import Ai from './stages/Ai.jsx'
import Web3 from './stages/Web3.jsx'
import WebApp from './stages/WebApp.jsx'
import Hire from './stages/Hire.jsx'
import Mobile from './stages/Mobile.jsx'
import Outsource from './stages/Outsource.jsx'
import Modern from './stages/Modern.jsx'
import '../product-detail/hero.css'
import './service-hero.css'

const stages = { 'custom-software-development': Custom, 'ai-powered-software-solutions': Ai, 'blockchain-web3-development': Web3, 'web-application-development': WebApp, 'hire-software-developers': Hire, 'mobile-app-development': Mobile, 'software-development-outsourcing': Outsource, 'platform-modernization': Modern }

// The same build as a product's top: words on one side, the service doing its work on the other.
export default function ServiceHero({ slug, service: s }) {
  const Stage = stages[slug]
  return (
    <header className={`page-top ph sv-top sv-${slug}`} id="top">
      <Nav />
      <div className="wrap ph-grid">
        <div className="ph-words">
          <Crumb trail={[['Services', '/services']]} here={s.name} />
          <h1>{s.title}</h1>
          <p>{s.lead}</p>
          <div className="actions"><a className="btn light" href="/contact">Discuss Your Project <ArrowRight size={18} /></a></div>
        </div>
        <div className="ph-stage" key={slug} aria-hidden="true"><Stage /></div>
      </div>
    </header>
  )
}
