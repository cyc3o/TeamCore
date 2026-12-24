import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { a, work } from '../data.js'
import { Cards, Lead } from './parts.jsx'

export default function Products() {
  return (
    <>
      <PageTop crumb="Products" title="Useful Software, Shaped Around Real Work."
        lead="A growing collection of focused tools we build for ourselves — and release when they are good enough to hand to someone else." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="ALL PRODUCTS" title="Things We're Building for Ourselves.">
              <p>Each one began with a repeated task, a missing handoff or an experience that should have felt simpler. Where a product is still in the open, the page says so.</p>
            </Lead>
            <Cards className="prod-grid" items={work} render={(p, i) => (
              <a key={p.slug} className="prod-card" href={`/products/${p.slug}`} style={{ '--i': i }}>
                <figure><img src={a(`soft-${p.slug}-1000.webp`)} alt="" loading="lazy" /></figure>
                <span className="tag">{p.status}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="tech-go">Learn more</span>
              </a>
            )} />
          </div>
        </section>

        <Web3 />

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="SMALLER TOOLS. CLEARER WORK." title="Built to Make One Important Workflow Better.">
              <p>These are real builds, not mockups. Source lives on GitHub, and a download appears only once there is something worth downloading.</p>
            </Lead>
          </div>
        </section>

        <Cta title="Have a Workflow That Deserves a Better Tool?" action="Share your idea" second="Explore our services" secondHref="/services"
          text="Tell us where the friction is. It might become the starting point for something useful." />
      </main>
      <Footer />
    </>
  )
}
