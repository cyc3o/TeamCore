import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Industries as IndustryBand } from '../sections/Middle.jsx'
import { industries, slug } from '../data.js'
import { industryApproach } from '../pagedata.js'
import { Cells, PhotoIntro, SplitHead } from './parts.jsx'

export default function Industries() {
  return (
    <>
      <PageTop pic="industries" crumb="Industries" title="Technology That Moves Your Business Forward."
        lead="We work with modern technologies and proven platforms to build secure, scalable, high-performing digital solutions for the industries we know." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <PhotoIntro big eyebrow="OUR EXPERTISE" title="Industry Knowledge Makes Better Software." photo="ind-expertise">
              <p>Strong technology starts with understanding the environment it needs to work in.</p>
              <p>We look beyond features to understand your users, operational realities, competitive landscape and long-term goals. That perspective helps us make smarter product and engineering decisions from the start.</p>
            </PhotoIntro>
          </div>
        </section>

        <IndustryBand>
          <ul className="ind-links">{industries.map(([name]) => <li key={name}><a className="read-on" href={`/industries/${slug(name)}`}>Explore {name}</a></li>)}</ul>
        </IndustryBand>

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="OUR APPROACH" title="Deep Enough to Understand. Agile Enough to Adapt.">
              <p>End-to-end digital expertise, brought together around your goals.</p>
            </SplitHead>
            <Cells cols={3} items={industryApproach.slice(0, 3)} photos={['ind-context', 'ind-real', 'ind-change']} />
          </div>
        </section>

        <Cta title="Know Your Industry. Ready to Rethink What's Possible?" action="Discuss your industry" second="Explore our services" secondHref="/services"
          text="Bring us the challenge, context and ambition. We'll help turn them into technology that works." />
      </main>
      <Footer />
    </>
  )
}
