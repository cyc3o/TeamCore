import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { SplitHead } from './parts.jsx'
import IndustriesPhone from './industries/IndustriesPhone.jsx'
import IndustriesStreet from './industries/IndustriesStreet.jsx'
import IndustriesGround from './industries/IndustriesGround.jsx'
import './industries/industries.css'

export default function Industries() {
  return (
    <>
      <PageTop pic="industries" crumb="Industries" title="Software for Care, Classrooms, Shops and Homes."
        lead="Four industries we build for, each with its own rules, people and busiest hour." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <div className="in-open">
              <div>
                <Eyebrow>WHY IT MATTERS</Eyebrow>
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

        <section className="dark glow block" id="industries">
          <div className="wrap">
            <SplitHead eyebrow="Our Industries" title="Four Doors. Step Into Yours." />
            <IndustriesStreet />
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="FROM THE GROUND UP" title="Deep Enough to Understand. Agile Enough to Adapt.">
              <p>The same three steps in every industry. What we find on the way is always different.</p>
            </SplitHead>
            <IndustriesGround />
          </div>
        </section>

        <Cta title="Know Your Industry. Ready to Rethink What's Possible?" action="Discuss your industry" second="Explore our services" secondHref="/services"
          text="Tell us how your industry really works, including the awkward parts. We'll start the software there." />
      </main>
      <Footer />
    </>
  )
}
