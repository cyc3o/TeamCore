import { useEffect, useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import TechStage from '../components/TechStage.jsx'
import { still } from '../components/useSeen.js'
import { toolAt, toolHref, toolsOf } from '../techs.js'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { techGroups, techPages } from '../pagedata.js'
import { Intro, Questions, SplitHead } from './parts.jsx'
import Build, { Tools } from './tech-detail/Build.jsx'
import Mates from './tech-detail/Mates.jsx'
import Path from './tech-detail/Path.jsx'
import Strata from './tech-detail/Strata.jsx'
import { about, words } from './tech-detail/tools.js'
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
      title={tool ? <><span className="sentence">{name}.</span> <span className="sentence small">{tool[1].replace(/(^|[\s-])[a-z]/g, (c) => c.toUpperCase())}.</span></> : g.title} lead={tool ? about(g.slug, name).is : g.text}>
      {!tool && <a className="tech-now" href={toolHref(g.slug, name)} key={name}>{name} <ArrowRight size={16} /></a>}
    </PageTop>
  )
}

// One technology: what we build with it, and where it stands in a product. The rest is said once, on its group's page.
function Tool({ g, name }) {
  const { slug } = g, { suits, topics, path } = about(slug, name)
  // Python stands in two groups, with a page in each. Those two pages say which side of it they are about.
  const twice = techGroups.some((t) => t.slug !== slug && toolsOf(t.slug).some(([n]) => n === name))
  const side = twice ? ` for ${slug === 'ai' ? 'AI' : g.name.split(' ')[0]}` : ''
  return (
    <>
      <section className="paper block td-build">
        <div className="wrap">
          <div className="split-head small">
            <div><Eyebrow>WHAT WE BUILD</Eyebrow><h2>What We Build With&nbsp;{name}{side}.</h2>
              <p className="td-suits">{suits}</p>
              <a className="read-on" href={`/technologies/${slug}`}>All of {g.name}</a>
            </div>
            <Tools items={toolsOf(slug).map(([n]) => n)} group={slug} on={name} />
          </div>
          <Build key={name} slug={slug} items={techPages[slug].build} topics={topics} />
        </div>
      </section>
      <section className="dark block">
        <div className="wrap">
          <SplitHead small eyebrow="IN A FINISHED PRODUCT" title={`Where ${name} ${name.endsWith('APIs') ? 'Fit' : 'Fits'} In${side}.`}>
            <p>One way to put a product together, from what people see to what keeps it running.</p>
          </SplitHead>
          <Path key={name} group={slug} name={name} path={path} />
        </div>
      </section>
      <Cta title={`Thinking About ${name}${side}?`} action="Discuss your project" second="Explore all technologies" secondHref="/technologies"
        text="Tell us what it has to do and what you already run. If another tool would serve you better, we will say so." />
    </>
  )
}

function Group({ g }) {
  const { slug } = g, page = techPages[slug], own = words[slug]
  return (
    <>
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
            <div><Eyebrow>WHAT WE BUILD</Eyebrow><h2>{own.build}</h2></div>
            <Tools items={toolsOf(slug).map(([name]) => name)} group={slug} />
          </div>
          <Build slug={slug} items={page.build} />
        </div>
      </section>

      {/* These four are about components and interfaces, so they stand on the frontend page alone. */}
      {slug === 'frontend' && (
        <section className="dark glow block">
          <div className="wrap">
            <SplitHead small eyebrow="WHY IT MATTERS" title={<><span className="sentence">A Stronger Foundation</span> <span className="sentence">for Your Digital Product.</span></>} />
            <Strata />
          </div>
        </section>
      )}

      <section className={slug === 'frontend' ? 'paper block' : 'dark block'}>
        <div className="wrap">
          <SplitHead small eyebrow="WORKING TOGETHER" title={own.joins}>
            <a className="read-on" href="/technologies">Explore All Technologies</a>
          </SplitHead>
          <Mates g={g} others={techGroups.filter((t) => t.slug !== slug)} />
        </div>
      </section>

      <section className="cream block">
        <div className="wrap faq-side even">
          <div><Eyebrow>FAQ</Eyebrow><h2>Questions About {g.name}?</h2></div>
          <Questions items={page.questions} />
        </div>
      </section>

      <Cta title={own.end} action="Discuss your project" second="Contact our team" secondHref="/contact" text={own.text} />
    </>
  )
}

export default function TechDetail({ slug, tool: at }) {
  const g = techGroups.find((t) => t.slug === slug)
  const tool = g && at ? toolAt(slug, at) : null
  if (!g || (at && !tool)) return <NotFound />
  return (
    <>
      <Top g={g} tool={tool} />
      <main className={`td-${slug}`} key={slug}>{tool ? <Tool g={g} name={tool[0]} /> : <Group g={g} />}</main>
      <Footer />
    </>
  )
}
