import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Process } from '../sections/Middle.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { techApproach, techGroups } from '../pagedata.js'
import { Cards, Lead, PlainCards } from './parts.jsx'
import NotFound from './NotFound.jsx'

export default function TechDetail({ slug }) {
  const g = techGroups.find((t) => t.slug === slug)
  if (!g) return <NotFound />
  const others = techGroups.filter((t) => t.slug !== slug)
  return (
    <>
      <PageTop pic="tech-detail" crumb={g.name} title={g.title} lead={g.text} />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="THE STACK" title={`What we build with in ${g.name.toLowerCase()}.`}>
              <p>These are the tools we reach for most often. The choice is always made against your product, never against a trend.</p>
            </Lead>
            <Cards className="stack-tiles" items={g.items} render={(name, i) => (
              <article key={name} style={{ '--i': i }}><i><TechIcon name={name} /></i><b>{name}</b></article>
            )} />
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="OUR APPROACH" title="Chosen for the Product, Not the Trend.">
              <p>Every technology decision starts with what your business needs to achieve.</p>
            </Lead>
            <PlainCards items={techApproach} className="plain-cards four" />
          </div>
        </section>

        <Process />

        <section className="dark glow block">
          <div className="wrap">
            <Lead eyebrow="THE REST OF THE STACK" title="Everything Else We Work With." />
            <Cards className="tech-cards small" items={others} render={(o, i) => (
              <a key={o.slug} className="tech-card" href={`/technologies/${o.slug}`} style={{ '--i': i }}>
                <h3>{o.name}</h3><p>{o.text}</p>
                <span className="tech-go">Explore {o.name.toLowerCase()}</span>
              </a>
            )} />
          </div>
        </section>

        <Cta title="Have a Technology Challenge to Solve?" action="Start a conversation" second="All technologies" secondHref="/technologies"
          text="Let's identify the right tools, architecture and expertise to bring your next idea to life." />
      </main>
      <Footer />
    </>
  )
}
