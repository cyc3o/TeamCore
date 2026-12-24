import { useState } from 'react'
import { Check, Clock, Link2 } from 'lucide-react'
import { siFacebook, siX } from 'simple-icons'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import { articles } from '../pagedata.js'
import { PostCards } from './Blog.jsx'
import NotFound from './NotFound.jsx'

function Share({ title }) {
  const [copied, setCopied] = useState(false)
  const url = encodeURIComponent(location.href)
  const copy = () => navigator.clipboard?.writeText(location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }, () => {})
  const icon = (i) => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={i.path} /></svg>
  return (
    <div className="share">
      <button onClick={copy} aria-label="Copy the link">{copied ? <Check size={16} /> : <Link2 size={16} />}</button>
      <a href={`https://x.com/intent/post?url=${url}&text=${encodeURIComponent(title)}`} target="_blank" rel="noreferrer" aria-label="Share on X">{icon(siX)}</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook">{icon(siFacebook)}</a>
    </div>
  )
}

export default function BlogPost({ slug }) {
  const p = articles.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  const more = articles.filter((x) => x.slug !== slug).slice(0, 3)
  const [[, opening], ...rest] = p.body
  const half = Math.ceil(rest.length / 2)
  const part = ([heading, text]) => <section key={text.slice(0, 30)}>{heading && <h2>{heading}</h2>}<p>{text}</p></section>
  return (
    <>
      <PageTop pic="blog-post" className="with-cover" trail={[['Blog', '/blog']]} crumb={p.category} title={p.title} lead={p.lead}>
        <p className="read-time"><Clock size={16} />{p.read}</p>
      </PageTop>
      <main>
        <article className="paper block article">
          <div className="wrap">
            <img className="article-cover" src={`/assets/pages/${p.photo}${p.photo === 'post-mvp' ? '-cover' : ''}.webp`} alt="" />
            <div className="article-cols">
              <aside>
                <small>Written by</small><b>Ryvont Product Team</b>
                <p>Strategy, design and engineering perspectives from the people building at Ryvont.</p>
                <small>Share</small><Share title={p.title} />
              </aside>
              <div className="article-body">
                <p className="article-open">{opening}</p>
                {rest.slice(0, half).map(part)}
                <blockquote><small>THE CENTRAL IDEA</small><p>{p.quote}</p></blockquote>
                {rest.slice(half).map(part)}
                <div className="article-points">
                  <h3>{p.pointsTitle || 'Worth Remembering'}</h3>
                  <ul>{p.points.map((pt) => <li key={pt}><Check size={18} />{pt}</li>)}</ul>
                </div>
                {p.final && <blockquote className="final"><small>FINAL THOUGHT</small><h2>{p.final[0]}</h2><p>{p.final[1]}</p></blockquote>}
              </div>
            </div>
          </div>
        </article>

        <section className="paper block joined">
          <div className="wrap">
            <div className="head"><div><Eyebrow>KEEP READING</Eyebrow><h2>Related Perspectives.</h2></div><Button href="/blog" variant="outline" icon="why-arrow.svg">Explore All Insights</Button></div>
            <PostCards key={slug} items={more} />
          </div>
        </section>

        <Cta title="Ready to Take Your Product to Its Next Stage?" action="Discuss your product" second="All articles" secondHref="/blog"
          text="Tell us where the product is today and what the next stage needs to support." />
      </main>
      <Footer />
    </>
  )
}
