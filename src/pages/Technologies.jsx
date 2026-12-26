import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Work } from '../sections/Top.jsx'
import { SplitHead } from './parts.jsx'
import TechnologiesFoundation from './technologies/TechnologiesFoundation.jsx'
import TechnologiesStack from './technologies/TechnologiesStack.jsx'
import Mind from './tech-detail/Mind.jsx'
import TechnologiesFit from './technologies/TechnologiesFit.jsx'
import './tech-detail/tech-detail.css'
import './technologies/technologies.css'

export default function Technologies() {
  return (
    <>
      <PageTop pic="technologies" crumb="Technologies" title="The Right Tools. Built for What's Next."
        lead="We work with modern technologies and proven platforms to build secure, scalable, high-performing digital solutions. Every technology we choose serves a purpose: helping your business move forward." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <TechnologiesFoundation />
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <SplitHead eyebrow="SEVEN LAYERS" title="A Technology Stack for Every Challenge.">
              <p>Purposeful tools and platforms, selected to fit your product and business goals.</p>
            </SplitHead>
            <TechnologiesStack />
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <SplitHead small eyebrow="HOW WE CHOOSE" title="Technology Choices That Serve Your Goals.">
              <p>We don't choose technologies simply because they're popular. We consider your product requirements, business objectives, scalability needs and long-term vision before selecting the right tools.</p>
            </SplitHead>
            <TechnologiesFit />
          </div>
        </section>

        <section className="cream block td-frontend">
          <div className="wrap">
            <SplitHead small eyebrow="THE PEOPLE USING THEM" title="More Than Developers. Product-Minded Engineers.">
              <p>We look beyond the technology itself. Our team considers your product goals, user experience and technical requirements, so the work fits as part of a complete digital solution.</p>
            </SplitHead>
            <Mind />
          </div>
        </section>

        <Work />
        <Cta title="Have a Technology Challenge to Solve?" action="Start a conversation" second="Contact our team" secondHref="/contact"
          text="Let's identify the right tools, architecture and expertise to bring your next idea to life." />
      </main>
      <Footer />
    </>
  )
}
