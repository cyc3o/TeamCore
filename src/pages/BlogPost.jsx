import {Check} from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a } from '../data.js'
import { articles } from '../pagedata.js'
import { Cards } from './parts.jsx'
import NotFound from './NotFound.jsx'

export default function BlogPost({ slug }) {
  const p = articles.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  const more = articles.filter((x) => x.slug !== slug).slice(0, 3)
  return (
    <>
      <PageTop pic="blog" crumb="Blog" title={p.title} lead={p.lead}>
        <p className="page-tag">{p.category} · {p.read}</p>
      </PageTop>
      <main>
        <article className="paper block">
          <div className="wrap post">
            <aside>
              <h4>Written by</h4>
              <p><b>Ryvont Product Team</b></p>
              <p className="small">Strategy, design and engineering perspectives from the people building at Ryvont.</p>
            </aside>
            <div className="post-body">
              <figure className="post-cover"><img src={a(p.cover)} alt="" /></figure>
              {p.body.map(([heading, text]) => (
                <section key={heading + text.slice(0, 20)}>
                  {heading && <h2>{heading}</h2>}
                  <p>{text}</p>
                </section>
              ))}
              <blockquote><span>THE CENTRAL IDEA</span><p>{p.quote}</p></blockquote>
              <div className="post-points">
                <h3>Decisions that preserve momentum</h3>
                <ul>{p.points.map((pt) => <li key={pt}><i><Check size={15} /></i>{pt}</li>)}</ul>
              </div>
            </div>
          </div>
        </article>

        <section className="cream block">
          <div className="wrap">
            <div className="head"><div><h2>Keep reading</h2></div></div>
            <Cards className="post-grid" items={more} render={(o, i) => (
              <a key={o.slug} className="post-card" href={`/blog/${o.slug}`} style={{ '--i': i }}>
                <figure><img src={a(o.cover)} alt="" loading="lazy" /></figure>
                <p className="meta">{o.category} · {o.read}</p>
                <h3>{o.title}</h3>
                <span className="tech-go">Read article</span>
              </a>
            )} />
          </div>
        </section>

        <Cta title="Ready to Take Your Product to Its Next Stage?" action="Discuss your product" second="All articles" secondHref="/blog"
          text="Tell us where the product is today and what the next stage needs to support." />
      </main>
      <Footer />
    </>
  )
}
