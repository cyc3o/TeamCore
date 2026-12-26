import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { serviceDetails } from '../pagedata.js'
import NotFound from './NotFound.jsx'
import ServiceAdvantages from './service-detail/ServiceAdvantages.jsx'
import ServiceCapabilities from './service-detail/ServiceCapabilities.jsx'
import JoinUs from './service-detail/JoinUs.jsx'
import ServiceHero from './service-detail/ServiceHero.jsx'
import ServiceNeighbours from './service-detail/ServiceNeighbours.jsx'
import ServiceStatement from './service-detail/ServiceStatement.jsx'
import ServiceTools from './service-detail/ServiceTools.jsx'
import './service-detail/service-detail.css'

export default function ServiceDetail({ slug }) {
  const s = serviceDetails[slug]
  if (!s) return <NotFound />
  const [title, text, action] = s.close
  return (
    <>
      <ServiceHero slug={slug} service={s} />
      <main key={slug} className={`sd-page sv-${slug}`}>
        <section className="paper block"><div className="wrap"><ServiceStatement intro={s.intro} /></div></section>
        <section className="block sd-tint"><div className="wrap"><ServiceCapabilities head={s.capsHead} items={s.capabilities} /></div></section>
        <section className="paper block"><div className="wrap"><ServiceAdvantages head={s.gainsHead} items={s.advantages} /></div></section>
        <section className="paper block sd-with"><div className="wrap"><ServiceTools text={s.tools} /></div></section>
        {slug === 'hire-software-developers' && <section className="block sd-tint"><div className="wrap"><JoinUs /></div></section>}
        <Cta title={title} text={text} action={action} second="See all services" />
        <section className="paper sd-on-way"><ServiceNeighbours slug={slug} /></section>
      </main>
      <Footer />
    </>
  )
}
