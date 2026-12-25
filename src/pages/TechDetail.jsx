import { useEffect, useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import TechStage from '../components/TechStage.jsx'
import { still } from '../components/useSeen.js'
import { toolAt, toolHref, toolsOf } from '../techs.js'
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
import { ArrowRight } from '../icons.js'
import NotFound from './NotFound.jsx'
import './tech-detail/tech-detail.css'

// A technology's own page shows that technology; its group's page shows each of them in turn.
function Top({ g, tool }) {
  const tools = toolsOf(g.slug)
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    setTurn(0)
    if (tool || still()) return
    const next = setInterval(() => document.hidden || scrollY > 600 || setTurn((n) => (n + 1) % tools.length), 6500)
    return () => clearInterval(next)
  }, [g.slug, tool])
  const name = tool ? tool[0] : tools[turn % tools.length][0]
  return (
    <PageTop className="tech-top" stage={<TechStage name={name} />}
      trail={[['Technologies', '/technologies'], ...(tool ? [[g.name, `/technologies/${g.slug}`]] : [])]} crumb={tool ? name : g.name}
      title={tool ? <><span className="sentence">{name}.</span> <span className="sentence small">{tool[1].replace(/(^|[\s-])[a-z]/g, (c) => c.toUpperCase())}.</span></> : g.title} lead={g.text}>
      {!tool && <a className="tech-now" href={toolHref(g.slug, name)} key={name}>{name} <ArrowRight size={16} /></a>}
    </PageTop>
  )
}

export default function TechDetail({ slug, tool: at }) {
  const g = techGroups.find((t) => t.slug === slug)
  const tool = g && at ? toolAt(slug, at) : null
  if (!g || (at && !tool)) return <NotFound />
  const page = techPages[slug]
  return (
    <>
      <Top g={g} tool={tool} />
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
              <Tools items={toolsOf(slug).map(([name]) => name)} group={slug} on={tool?.[0]} />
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
