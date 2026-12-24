import { Check } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Process } from '../sections/Middle.jsx'
import { industryDetails } from '../pagedata.js'
import { Cards, Lead, NumberCards, PlainCards } from './parts.jsx'
import NotFound from './NotFound.jsx'

export default function IndustryDetail({ slug }) {
  const d = industryDetails[slug]
  if (!d) return <NotFound />
  return (
    <>
      <PageTop pic="industries" crumb={d.name} title={d.title} lead={d.lead} />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow={d.intro.eyebrow} title={d.intro.title}>
              {d.intro.body.map((p) => <p key={p}>{p}</p>)}
            </Lead>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="WHAT WE BUILD" title="Digital Solutions Across the Whole Journey.">
              <p>Products designed to connect experiences, information and operations.</p>
            </Lead>
            <NumberCards items={d.build} />
          </div>
        </section>

        <section className="dark glow block">
          <div className="wrap">
            <Lead eyebrow="DESIGNED FOR IMPACT" title="Technology That Supports Better Outcomes." />
            <PlainCards items={d.outcomes} className="plain-cards four" />
          </div>
        </section>

        <section className="lilac block">
          <div className="wrap care">
            <div>
              <Lead eyebrow={d.care.eyebrow} title={d.care.title}>
                <p>{d.care.text}</p>
              </Lead>
            </div>
            <Cards className="care-list" items={d.care.points} render={(point, i) => (
              <p key={point} style={{ '--i': i }}><i><Check size={16} /></i>{point}</p>
            )} />
          </div>
        </section>

        <Process />
        <Cta title={`Ready to Build for ${d.name}?`} action="Start a project" second="Explore all industries" secondHref="/industries"
          text="Tell us about the challenge, the people it affects and where you want to get to." />
      </main>
      <Footer />
    </>
  )
}
