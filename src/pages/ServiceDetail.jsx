import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import Foundations from '../components/Foundations.jsx'
import StackTabs from '../components/StackTabs.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Process } from '../sections/Middle.jsx'
import { Work } from '../sections/Top.jsx'
import { faqPage, serviceDetails } from '../pagedata.js'
import { Eyebrow } from '../components/ui.jsx'
import { SplitHead } from './parts.jsx'
import NotFound from './NotFound.jsx'
import ServiceAdvantages from './service-detail/ServiceAdvantages.jsx'
import ServiceCapabilities from './service-detail/ServiceCapabilities.jsx'
import ServiceQuestions from './service-detail/ServiceQuestions.jsx'
import ServiceStage from './service-detail/ServiceStage.jsx'
import './service-detail/service-detail.css'

const [general, services, project, support] = faqPage.categories.map(([, items]) => items)
const questions = [general[2], project[2], project[1], services[2], support[0]]

export default function ServiceDetail({ slug }) {
  const s = serviceDetails[slug]
  if (!s) return <NotFound />
  return (
    <>
      <PageTop pic="service-detail" className="wide" trail={[['Services', '/services']]} crumb={s.name} title={s.title} lead={s.lead} />
      <main>
        <section className="paper block">
          <div className="wrap">
            <div className="sd-open">
              <div>
                <Eyebrow>{s.intro.eyebrow}</Eyebrow>
                <h2>{s.intro.title.split(/(?<=\.) /).map((part, i) => <span key={i}>{i > 0 && ' '}<span className="sentence">{part}</span></span>)}</h2>
                <div className="intro-text">
                  <p>{s.intro.body[0]}</p>
                  <p className="intro-lead">{s.intro.point}</p>
                  <p>{s.intro.body[1]}</p>
                </div>
              </div>
              <ServiceStage key={slug} of={s.intro.scene} />
            </div>
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead eyebrow="OUR CAPABILITIES" title="Everything You Need to Build the Right Solution.">
              <p>We bring together the expertise and capabilities needed to take your software from concept to completion.</p>
            </SplitHead>
            <ServiceCapabilities key={slug} items={s.capabilities} />
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <SplitHead eyebrow="THE ADVANTAGE" title="Built for Your Needs. Ready for What's Next.">
              <p>The right software should do more than solve today's problems. It should create room for tomorrow's opportunities.</p>
            </SplitHead>
            <ServiceAdvantages key={slug} items={s.advantages} />
          </div>
        </section>

        <div className="sd-process"><Process /></div>

        <section className="dark glow block">
          <div className="wrap">
            <SplitHead eyebrow="OUR TECH STACK" title="The Right Technology for the Right Solution.">
              <p>We work with modern technologies and frameworks to develop software that meets your requirements, performs reliably and adapts to future needs.</p>
            </SplitHead>
            <StackTabs />
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="BUILT BEYOND THE TECH STACK" title="The Foundations Behind Software That Lasts.">
              <p>Technology choices matter, but the principles behind the build are what keep your product secure, adaptable and valuable over time.</p>
            </SplitHead>
            <Foundations />
          </div>
        </section>

        <Work />

        <section className="paper block">
          <div className="wrap sd-ask">
            <div>
              <Eyebrow>FAQ</Eyebrow><h2>Frequently Asked Questions</h2>
              <img src="/assets/pages/faq-help.webp" alt="" loading="lazy" />
            </div>
            <ServiceQuestions items={questions} />
          </div>
        </section>

        <Cta title="Let's Build Something That Works for You." action="Discuss your project" second="Contact our team" secondHref="/contact"
          text="Tell us about your business challenge or product idea. We'll help you explore the right approach and take the next step with confidence." />
      </main>
      <Footer />
    </>
  )
}
