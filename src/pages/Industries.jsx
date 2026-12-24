import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Industries as IndustryBand } from '../sections/Middle.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { SplitHead } from './parts.jsx'
import IndustriesPhone from './industries/IndustriesPhone.jsx'
import IndustriesStreet from './industries/IndustriesStreet.jsx'
import IndustriesGround from './industries/IndustriesGround.jsx'
import './industries/industries.css'

export default function Industries() {
  return (
    <>
      <PageTop pic="industries" crumb="Industries" title="Technology That Moves Your Business Forward."
        lead="We work with modern technologies and proven platforms to build secure, scalable, high-performing digital solutions for the industries we know." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <div className="in-open">
              <div>
                <Eyebrow>OUR EXPERTISE</Eyebrow>
                <h2>Industry Knowledge Makes Better Software.</h2>
                <div className="in-read">
                  <p>Strong technology starts with understanding the environment it needs to work in.</p>
                  <p>We look beyond features to understand your users, operational realities, competitive landscape and long-term goals. That perspective helps us make smarter product and engineering decisions from the start.</p>
                </div>
              </div>
              <IndustriesPhone />
            </div>
          </div>
        </section>

        <IndustryBand>
          <IndustriesStreet />
        </IndustryBand>

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="OUR APPROACH" title="Deep Enough to Understand. Agile Enough to Adapt.">
              <p>End-to-end digital expertise, brought together around your goals.</p>
            </SplitHead>
            <IndustriesGround />
          </div>
        </section>

        <Cta title="Know Your Industry. Ready to Rethink What's Possible?" action="Discuss your industry" second="Explore our services" secondHref="/services"
          text="Bring us the challenge, context and ambition. We'll help turn them into technology that works." />
      </main>
      <Footer />
    </>
  )
}
