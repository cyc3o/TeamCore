import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a, industries, slug } from '../data.js'
import { industryApproach } from '../pagedata.js'
import { Cards, Lead, NumberCards } from './parts.jsx'

const pic = { Healthcare: 'ind-health.webp', Education: 'ind-edu.webp', Retail: 'ind-retail.webp', 'Real Estate': 'ind-estate.webp' }

export default function Industries() {
  return (
    <>
      <PageTop pic="industries" crumb="Industries" title="Industry Knowledge Makes Better Software."
        lead="Strong technology starts with understanding the environment it needs to work in." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="OUR EXPERTISE" title="We Look Past the Feature List.">
              <p>We look beyond features to understand your users, operational realities, competitive landscape and long-term goals. That perspective helps us make smarter product and engineering decisions from the start.</p>
            </Lead>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="Our Industries" title="Deep expertise. Fresh perspective." />
            <Cards className="ind-cards" items={industries} render={([name, text], i) => (
              <a key={name} className="ind-card" href={`/industries/${slug(name)}`} style={{ '--i': i }}>
                <img src={a(pic[name])} alt="" loading="lazy" />
                <div><h3>{name}</h3><p>{text}</p><span className="tech-go">Explore the industry</span></div>
              </a>
            )} />
          </div>
        </section>

        <section className="dark glow block">
          <div className="wrap">
            <Lead eyebrow="OUR APPROACH" title="Deep Enough to Understand. Agile Enough to Adapt.">
              <p>End-to-end digital expertise, brought together around your goals.</p>
            </Lead>
            <NumberCards items={industryApproach} />
          </div>
        </section>

        <Cta title="Know Your Industry. Ready to Rethink What's Possible?" action="Discuss your industry" second="Explore our services" secondHref="/services"
          text="Bring us the challenge, context and ambition. We'll help turn them into technology that works." />
      </main>
      <Footer />
    </>
  )
}
