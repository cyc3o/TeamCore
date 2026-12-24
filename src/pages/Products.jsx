import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { PlatformMark, systems } from '../components/Platforms.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { a, work } from '../data.js'
import { Cards, Intro, SplitHead } from './parts.jsx'

export const ProductCards = ({ items }) => (
  <Cards className="prods" items={items} render={(p, i) => (
    <a key={p.slug} href={`/products/${p.slug}`} style={{ '--i': i }}>
      <img src={a(`soft-${p.slug}-1000.webp`)} alt="" loading="lazy" />
      <div>
        <span className="prod-status">{p.status}</span>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <footer>{systems.map(([id, name]) => <i key={id}><PlatformMark id={id} label={name} size={20} /></i>)}<span className="read-on">Learn More</span></footer>
      </div>
    </a>
  )} />
)

export default function Products() {
  return (
    <>
      <PageTop pic="products" crumb="Products" title="Useful Software, Shaped Around Real Work."
        lead="A Growing Collection Of Focused Tools For Documents, Browsing, Video, 3D And Understanding How Software Works." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="ALL PRODUCTS" title="Five Tools. One Focus: Better Work.">
              <p>Explore The Products, What They Do And The Platforms They Run On.</p>
            </SplitHead>
            <ProductCards items={work} />
          </div>
        </section>

        <Web3 />

        <section className="paper block">
          <div className="wrap">
            <Intro big eyebrow="SMALLER TOOLS. CLEARER WORK." title="Built to Make One Important Workflow Better."
              lead="Each Product Begins With A Repeated Task, A Missing Handoff Or An Experience That Should Feel Simpler.">
              <p>These Are Real Builds, Not Mockups. Each One Is Ready To Download For Windows, macOS And Linux.</p>
              <a className="read-on" href="/downloads">See All Downloads</a>
            </Intro>
          </div>
        </section>

        <Cta title="Have a Workflow That Deserves a Better Tool?" action="Share your product idea" second="Explore our services" secondHref="/services"
          text="Tell us where the friction is. It might become the starting point for something useful." />
      </main>
      <Footer />
    </>
  )
}
