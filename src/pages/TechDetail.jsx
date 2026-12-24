import { Activity, Code, Layers, LayoutGrid, Link2, RectangleHorizontal, RefreshCw, Spline, Wrench, Zap } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Work } from '../sections/Top.jsx'
import { Eyebrow } from '../components/ui.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { techGroups, techPages, techWhy } from '../pagedata.js'
import { Cards, Cells, Intro, PhotoList, Questions, SplitHead } from './parts.jsx'
import NotFound from './NotFound.jsx'

const buildIcons = [Code, RefreshCw, RectangleHorizontal, Zap, Link2, Spline]
const expertise = ['Business-focused development approach', 'User-centered implementation', 'Clean and maintainable architecture', 'Integration with the systems you already run', 'Scalable solutions for evolving products']

export default function TechDetail({ slug }) {
  const g = techGroups.find((t) => t.slug === slug)
  if (!g) return <NotFound />
  const page = techPages[slug]
  const others = techGroups.filter((t) => t.slug !== slug).slice(0, 4)
  return (
    <>
      <PageTop pic="tech-detail" trail={[['Technologies', '/technologies']]} crumb={g.name} title={g.title} lead={g.text} />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Intro eyebrow={`ABOUT ${page.short}`} title={page.title} lead={page.lead}>
              <div className="two">{page.body.map((p) => <p key={p}>{p}</p>)}</div>
            </Intro>
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap build">
            <div className="build-head">
              <Eyebrow>WHAT WE BUILD</Eyebrow><h2>{g.name} for Modern Businesses.</h2>
              <ul>{g.items.map((name) => <li key={name} title={name}><TechIcon name={name} /><span className="sr">{name}</span></li>)}</ul>
            </div>
            <Cards className="build-cards" items={page.build} render={([title, text], i) => {
              const Icon = buildIcons[i]
              return <article key={title} style={{ '--i': i }}><Icon strokeWidth={1.6} /><h3>{title}</h3><p>{text}</p></article>
            }} />
          </div>
        </section>

        <section className="dark block tech-why">
          <div className="wrap">
            <SplitHead eyebrow="WHY IT MATTERS" title="A Stronger Foundation for Your Digital Product." />
            <Cells tall items={techWhy} icons={[LayoutGrid, Layers, Activity, Wrench]} />
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <SplitHead small eyebrow="OUR EXPERTISE" title="More Than Developers. Product-Minded Engineers.">
              <p>We look beyond the technology itself. Our team considers your product goals, user experience and technical requirements, so the work fits as part of a complete digital solution.</p>
            </SplitHead>
            <PhotoList photo="/assets/pages/tech-expertise.webp" className="wide">
              <ol className="ruled counted">{expertise.map((t, i) => <li key={t}><b>{String(i + 1).padStart(2, '0')}</b>{t}</li>)}</ol>
            </PhotoList>
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead small eyebrow="WORKING TOGETHER" title="Better Technology. Stronger Solutions.">
              <p>{g.name} works alongside the rest of the stack to create complete digital products.</p>
              <a className="go" href="/technologies">Explore All Technologies</a>
            </SplitHead>
            <Cards className="mates" items={others} render={(o, i) => (
              <a key={o.slug} href={`/technologies/${o.slug}`} style={{ '--i': i }}><TechIcon name={o.items[0]} /><h3>{o.name}</h3><p>{o.text}</p></a>
            )} />
          </div>
        </section>

        <Work />

        <section className="cream block">
          <div className="wrap faq-side even">
            <div><Eyebrow>FAQ</Eyebrow><h2>Questions About {g.name}?</h2></div>
            <Questions items={page.questions} />
          </div>
        </section>

        <Cta title="Let's Build Something That Works for You." action="Discuss your project" second="Contact our team" secondHref="/contact"
          text="Tell us about your business challenge or product idea. We'll help you explore the right approach and take the next step with confidence." />
      </main>
      <Footer />
    </>
  )
}
