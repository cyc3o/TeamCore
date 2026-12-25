import { useRef } from 'react'
import { Clock } from '../icons.js'
import { art } from '../components/picture.js'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import { useSeen } from '../components/useSeen.js'
import { articles } from '../pagedata.js'
import NotFound from './NotFound.jsx'
import Points from './blogpost/Points.jsx'
import { PageMap, PocketMap } from './blogpost/ReadingMap.jsx'
import Related from './blogpost/Related.jsx'
import Scene, { tones } from './blogpost/Scene.jsx'
import Share from './blogpost/Share.jsx'
import { sectionsOf, useReading } from './blogpost/reading.js'
import './blogpost/blogpost.css'

// The central idea, acted out above its own words.
function Idea({ slug, quote }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.45)
  return <blockquote className="bp-idea" style={tones(slug)} ref={box}><Scene slug={slug} on={seen} /><small>THE CENTRAL IDEA</small><p>{quote}</p></blockquote>
}

function Final({ title, text }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.5)
  return (
    <blockquote className={seen ? 'bp-final bp-ajar' : 'bp-final'} ref={box}>
      <div><small>FINAL THOUGHT</small><h2>{title}</h2><p>{text}</p></div>
      <div className="bp-doors" aria-hidden="true">{[0, 1, 2].map((n) => <i key={n} style={{ '--k': n }}><b /></i>)}</div>
    </blockquote>
  )
}

function Article({ p }) {
  const box = useRef(null)
  const sections = sectionsOf(p)
  const title = p.pointsTitle || 'Worth Remembering'
  const parts = [...sections.map((s) => ({ id: s.id, label: s.label, size: s.texts.join('').length })), { id: 'points', label: title, size: p.points.join('').length }]
  const { now, over } = useReading(box, parts.map((s) => s.id))
  const half = Math.ceil(sections.length / 2)
  const part = (s) => (
    <section key={s.id} id={s.id}>
      {s.heading && <h2>{s.heading}</h2>}
      {s.texts.map((t, i) => <p key={i} className={!s.heading && !i ? 'bp-open' : undefined}>{t}</p>)}
    </section>
  )
  return (
    <article className="paper block article">
      <div className="wrap" ref={box}>
        <img className="article-cover" {...art(p.photo, '(max-width: 1440px) 100vw, 1400px')} alt="" />
        <div className="bp-cols">
          <aside>
            <div className="bp-by"><small>Written by</small><b>Ryvont Product Team</b><p>Strategy, design and engineering perspectives from the people building at Ryvont.</p></div>
            <div className="bp-stay"><PageMap parts={parts} now={now} /><Share title={p.title} /></div>
          </aside>
          <div className="bp-body">
            {sections.slice(0, half).map(part)}
            <Idea slug={p.slug} quote={p.quote} />
            {sections.slice(half).map(part)}
            <Points id="points" title={title} points={p.points} />
            {p.final && <Final title={p.final[0]} text={p.final[1]} />}
          </div>
        </div>
        <PocketMap parts={parts} now={now} over={over} />
      </div>
    </article>
  )
}

export default function BlogPost({ slug }) {
  const p = articles.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  return (
    <>
      <PageTop pic="blog-post" className="with-cover" trail={[['Blog', '/blog']]} crumb={p.category} title={p.title} lead={p.lead}>
        <p className="read-time"><Clock size={16} />{p.read}</p>
      </PageTop>
      <main>
        <Article key={slug} p={p} />

        <section className="dark block">
          <div className="wrap">
            <div className="head"><div><Eyebrow>KEEP READING</Eyebrow><h2>Related Perspectives.</h2></div><Button href="/blog" variant="outline">Explore All Insights</Button></div>
            <Related key={slug} slug={slug} />
          </div>
        </section>

        <Cta title="Ready to Take Your Product to Its Next Stage?" action="Discuss your product" second="All articles" secondHref="/blog"
          text="Tell us where the product is today and what the next stage needs to support." />
      </main>
      <Footer />
    </>
  )
}
