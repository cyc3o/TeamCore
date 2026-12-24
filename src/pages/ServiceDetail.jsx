import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Process } from '../sections/Middle.jsx'
import { Work } from '../sections/Top.jsx'
import { serviceDetails } from '../pagedata.js'
import { Lead, NumberCards, PlainCards } from './parts.jsx'
import NotFound from './NotFound.jsx'

export default function ServiceDetail({ slug }) {
  const s = serviceDetails[slug]
  if (!s) return <NotFound />
  return (
    <>
      <PageTop pic="services" crumb={s.name} title={s.title} lead={s.lead} />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow={s.intro.eyebrow} title={s.intro.title}>
              {s.intro.body.map((p) => <p key={p}>{p}</p>)}
            </Lead>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="OUR CAPABILITIES" title="Everything You Need to Build the Right Solution.">
              <p>We bring together the expertise needed to take your software from concept to completion.</p>
            </Lead>
            <NumberCards items={s.capabilities} />
          </div>
        </section>

        <section className="dark glow block">
          <div className="wrap">
            <Lead eyebrow="THE ADVANTAGE" title="Built for Your Needs. Ready for What's Next.">
              <p>The right software should do more than solve today's problems. It should create room for tomorrow's opportunities.</p>
            </Lead>
            <PlainCards items={s.advantages} className="plain-cards four" />
          </div>
        </section>

        <Process />
        <Work />
        <Cta title="Let's Build Something That Works for You." action="Discuss your project" second="Explore all services" secondHref="/services"
          text="Tell us about your business challenge or product idea. We'll help you explore the right approach and take the next step with confidence." />
      </main>
      <Footer />
    </>
  )
}
