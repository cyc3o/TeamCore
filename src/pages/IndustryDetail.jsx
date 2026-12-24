import { Activity, Code, Database, Link2, Lock, RectangleHorizontal, RefreshCw, Spline, Users, Zap } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a } from '../data.js'
import { industryDetails } from '../pagedata.js'
import { Cells, Intro, PhotoList, SplitHead } from './parts.jsx'
import NotFound from './NotFound.jsx'

// The wide photo, then the one beside the list.
const photos = {
  healthcare: ['/assets/pages/health-intro.webp', '/assets/pages/health-care.webp'],
  education: [a('ind-edu.webp'), '/assets/pages/ind-context.webp'],
  retail: [a('ind-retail.webp'), '/assets/pages/ind-real.webp'],
  'real-estate': [a('ind-estate.webp'), '/assets/pages/ind-change.webp'],
}
const careIcons = [Lock, Users, Database, Activity]

export default function IndustryDetail({ slug }) {
  const d = industryDetails[slug]
  if (!d) return <NotFound />
  const [wide, side] = photos[slug]
  return (
    <>
      <PageTop pic="products" className="nearer" trail={[['Industries', '/industries']]} crumb={d.name} title={d.title} lead={d.lead} />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Intro big eyebrow={d.intro.eyebrow} title={d.intro.title} lead={d.intro.body[0]}>
              {d.intro.body.slice(1).map((p) => <p key={p}>{p}</p>)}
            </Intro>
            <img className="wide-photo low" src={wide} alt="" loading="lazy" />
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead small eyebrow="WHAT WE BUILD" title={d.buildTitle}>
              <p>{d.name} products designed to connect experiences, information and operations.</p>
            </SplitHead>
            <Cells cols={3} className="roomy" items={d.build} icons={[Code, RectangleHorizontal, Link2, RefreshCw, Zap, Spline]} />
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <SplitHead eyebrow="DESIGNED FOR IMPACT" title={d.outcomeTitle} />
            <Cells tall className="apart" items={d.outcomes} />
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <SplitHead small eyebrow={d.care.eyebrow} title={d.care.title}><p>{d.care.text}</p></SplitHead>
            <PhotoList photo={side}>
              <ul className="ruled badges">{d.care.points.map((t, i) => {
                const Icon = careIcons[i]
                return <li key={t}><i><Icon size={18} strokeWidth={1.8} /></i>{t}</li>
              })}</ul>
            </PhotoList>
          </div>
        </section>

        <Cta title={d.ctaTitle} action="Start a project" second="Explore all industries" secondHref="/industries"
          text={`Tell us about your ${d.name.toLowerCase()} challenge, product vision or the opportunity you see.`} />
      </main>
      <Footer />
    </>
  )
}
