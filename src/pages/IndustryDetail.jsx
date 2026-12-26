import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { industryDetails } from '../pagedata.js'
import { Intro, SplitHead } from './parts.jsx'
import NotFound from './NotFound.jsx'
import { worlds } from './industry-detail/worlds.js'
import ScreenOut from './industry-detail/ScreenOut.jsx'
import Solutions from './industry-detail/Solutions.jsx'
import Impact from './industry-detail/Impact.jsx'
import CareLayers from './industry-detail/CareLayers.jsx'
import './industry-detail/industry-detail.css'

export default function IndustryDetail({ slug }) {
  const d = industryDetails[slug]
  if (!d) return <NotFound />
  const world = worlds[slug]
  return (
    <>
      <PageTop pic="products" className="nearer" trail={[['Industries', '/industries']]} crumb={d.name} title={d.title} lead={d.lead} />
      <main className={`id-${slug}`} key={slug}>
        <section className="paper block">
          <div className="wrap">
            <Intro big eyebrow={d.intro.eyebrow} title={d.intro.title} lead={d.intro.body[0]}>
              {d.intro.body.slice(1).map((p) => <p key={p}>{p}</p>)}
            </Intro>
            <ScreenOut photo={world.wide} scene={world.scene} />
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead small eyebrow={d.buildMark} title={d.buildTitle}>
              <p>{d.buildText}</p>
              <p className="id-uses">Draws on our work in {d.uses.map(([to, name], i) => <span key={to}>{['', ', ', ' and '][i]}<a href={`/services/${to}`}>{name}</a></span>)}.</p>
            </SplitHead>
            <Solutions items={d.build} art={world.solutions} />
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <SplitHead eyebrow={d.outcomeMark} title={d.outcomeTitle} />
            <Impact items={d.outcomes} art={world.impacts} />
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <CareLayers care={d.care} icons={world.care} photo={world.side} />
          </div>
        </section>

        <Cta title={d.ctaTitle} action="Start a project" second="Explore all industries" secondHref="/industries"
          text={d.ctaText} />
      </main>
      <Footer />
    </>
  )
}
