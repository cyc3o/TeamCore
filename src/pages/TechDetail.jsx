import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Work } from '../sections/Top.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { techGroups, techPages } from '../pagedata.js'
import { Intro, Questions, SplitHead } from './parts.jsx'
import Build, { Tools } from './tech-detail/Build.jsx'
import Mates from './tech-detail/Mates.jsx'
import Mind from './tech-detail/Mind.jsx'
import Strata from './tech-detail/Strata.jsx'
import NotFound from './NotFound.jsx'
import './tech-detail/tech-detail.css'

export default function TechDetail({ slug }) {
  const g = techGroups.find((t) => t.slug === slug)
  if (!g) return <NotFound />
  const page = techPages[slug]
  return (
    <>
      <PageTop pic="tech-detail" trail={[['Technologies', '/technologies']]} crumb={g.name} title={g.title} lead={g.text} />
      <main className={`td-${slug}`}>
        <section className="paper block">
          <div className="wrap">
            <Intro eyebrow={`ABOUT ${page.short}`} title={page.title} lead={page.lead}>
              <div className="two">{page.body.map((p) => <p key={p}>{p}</p>)}</div>
            </Intro>
          </div>
        </section>

        <section className="paper block joined td-build">
          <div className="wrap">
            <div className="split-head small">
              <div><Eyebrow>WHAT WE BUILD</Eyebrow><h2><span className="sentence">{g.name}</span> <span className="sentence">for Modern Businesses.</span></h2></div>
              <Tools items={g.items} />
            </div>
            <Build slug={slug} items={page.build} />
          </div>
        </section>

        <section className="dark glow block">
          <div className="wrap">
            <SplitHead small eyebrow="WHY IT MATTERS" title={<><span className="sentence">A Stronger Foundation</span> <span className="sentence">for Your Digital Product.</span></>} />
            <Strata />
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <SplitHead small eyebrow="OUR EXPERTISE" title="More Than Developers. Product-Minded Engineers.">
              <p>We look beyond the technology itself. Our team considers your product goals, user experience and technical requirements, so the work fits as part of a complete digital solution.</p>
            </SplitHead>
            <Mind />
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead small eyebrow="WORKING TOGETHER" title="Better Technology. Stronger Solutions.">
              <p>{g.name} works alongside the rest of the stack to create complete digital products.</p>
              <a className="read-on" href="/technologies">Explore All Technologies</a>
            </SplitHead>
            <Mates g={g} others={techGroups.filter((t) => t.slug !== slug)} />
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
