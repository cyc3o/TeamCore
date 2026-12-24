import { useRef, useState } from 'react'
import {ArrowUpRight, Pause, Play} from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a, work } from '../data.js'
import { Cards, Lead } from './parts.jsx'
import NotFound from './NotFound.jsx'

export default function ProductDetail({ slug }) {
  const p = work.find((w) => w.slug === slug)
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  if (!p) return <NotFound />
  const others = work.filter((w) => w.slug !== slug)
  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) { v.play().catch(() => {}); setPlaying(true) } else { v.pause(); setPlaying(false) }
  }
  return (
    <>
      <PageTop pic="products" crumb={p.title} title={p.title} lead={p.text}>
        <p className="page-tag">{p.status}</p>
        <div className="actions">
          <a className="btn light" href={`https://github.com/TeamRyvont/${p.repo}`} target="_blank" rel="noreferrer">
            View on GitHub <ArrowUpRight size={18} />
          </a>
        </div>
      </PageTop>
      <main>
        <section className="paper block">
          <div className="wrap">
            <figure className="prod-stage">
              <video ref={video} src={a(`demo-${p.slug}.mp4`)} poster={a(`soft-${p.slug}-1700.webp`)} muted loop playsInline
                style={{ objectPosition: p.fit === 'top' ? 'top' : 'center' }} />
              <button className="prod-play" onClick={toggle} aria-label={playing ? 'Pause the recording' : 'Play the recording'}>
                {playing ? <Pause size={20} /> : <Play size={20} />}
              </button>
            </figure>
            <p className="prod-note">A Real Screen Recording Of The Application. Nothing Here Is A Mockup.</p>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="THE REST OF THE SHELF" title="Other Things We're Building." />
            <Cards className="prod-grid small" items={others} render={(o, i) => (
              <a key={o.slug} className="prod-card" href={`/products/${o.slug}`} style={{ '--i': i }}>
                <figure><img src={a(`soft-${o.slug}-1000.webp`)} alt="" loading="lazy" /></figure>
                <span className="tag">{o.status}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <span className="tech-go">Learn more</span>
              </a>
            )} />
          </div>
        </section>

        <Cta title="Have a Workflow That Deserves a Better Tool?" action="Share your idea" second="All products" secondHref="/products"
          text="Tell us where the friction is. It might become the starting point for something useful." />
      </main>
      <Footer />
    </>
  )
}
