import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a } from '../data.js'
import { articles, blogCategories } from '../pagedata.js'
import { Cards, Lead } from './parts.jsx'

export default function Blog() {
  const [pick, setPick] = useState(blogCategories[0])
  const shown = pick === blogCategories[0] ? articles : articles.filter((p) => p.category === pick)
  return (
    <>
      <PageTop pic="blog" crumb="Blog" title="Ideas for Building What's Next."
        lead="Practical perspectives on software, product strategy, emerging technology and the decisions that turn ambitious ideas into meaningful products." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="LATEST ARTICLES" title="Perspectives Worth Sharing.">
              <p>Ideas from our work across strategy, design, technology and engineering.</p>
            </Lead>
            <div className="chips" role="tablist" aria-label="Article categories">
              {blogCategories.map((c) => (
                <button key={c} role="tab" aria-selected={c === pick} className={c === pick ? 'on' : ''} onClick={() => setPick(c)}>{c}</button>
              ))}
            </div>
            <Cards className="post-grid" items={shown} render={(p, i) => (
              <a key={p.slug} className="post-card" href={`/blog/${p.slug}`} style={{ '--i': i }}>
                <figure><img src={a(p.cover)} alt="" loading="lazy" /></figure>
                <p className="meta">{p.category} · {p.read}</p>
                <h3>{p.title}</h3>
                <p>{p.lead}</p>
                <span className="tech-go">Read article</span>
              </a>
            )} />
            {!shown.length && <p className="empty">Nothing under this heading yet. Try another one.</p>}
          </div>
        </section>
        <Cta title="Have Something You'd Like Us to Write About?" action="Start a conversation" second="Explore our services" secondHref="/services"
          text="Tell us the question you keep running into. It is usually the start of a useful piece." />
      </main>
      <Footer />
    </>
  )
}
