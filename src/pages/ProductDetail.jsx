import { Download } from '../icons.js'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { PlatformMark, systems, useSystem } from '../components/Platforms.jsx'
import downloads from '../downloads.json'
import { Footer } from '../sections/Bottom.jsx'
import { work } from '../data.js'
import { productPages } from '../pagedata.js'
import { SplitHead } from './parts.jsx'
import NotFound from './NotFound.jsx'
import About from './product-detail/About.jsx'
import Capabilities from './product-detail/Capabilities.jsx'
import Walkthrough from './product-detail/Walkthrough.jsx'
import Uses from './product-detail/Uses.jsx'
import Platforms from './product-detail/Platforms.jsx'
import './product-detail/product-detail.css'

export default function ProductDetail({ slug }) {
  const p = work.find((w) => w.slug === slug)
  const yours = useSystem()
  if (!p) return <NotFound />
  const d = productPages[slug]
  return (
    <>
      <PageTop pic="product-detail" className="centred" trail={[['Products', '/products']]} crumb={p.title} title={p.title} lead={p.text}>
        <div className="actions">
          <a className="btn light" href="#downloads">View downloads <Download size={18} /></a>
          <a className="btn text" href="#walkthrough">Watch walkthrough</a>
        </div>
        <dl className="prod-facts">
          <div><dt>Version</dt><dd>{downloads[slug].version}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Platforms</dt><dd>{systems.map(([id, name]) => <PlatformMark key={id} id={id} label={name} size={22} />)}</dd></div>
        </dl>
      </PageTop>
      <main key={slug} className={`pd-page pd-${slug}`}>
        <section className="paper block pd-open"><div className="wrap"><About slug={slug} page={d} /></div></section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead eyebrow="CAPABILITIES" title={d.capsTitle} />
            <Capabilities slug={slug} caps={d.caps} />
          </div>
        </section>

        <section className="dark block" id="walkthrough">
          <div className="wrap">
            <SplitHead eyebrow="PRODUCT WALKTHROUGH" title="See the Workflow in Motion.">
              {/* Texelvane's recording shows a model turning in two materials, not the program's own window. */}
              <p>{slug === 'texelvane' ? 'The Same Model In Two Materials.' : 'A Real Screen Recording Of The Application. Nothing Here Is A Mockup.'}</p>
            </SplitHead>
            <Walkthrough item={p} />
          </div>
        </section>

        <section className="paper block"><div className="wrap"><Uses slug={slug} title={d.usesTitle} uses={d.uses} /></div></section>

        <section className="dark block" id="downloads">
          <div className="wrap">
            <SplitHead eyebrow="PLATFORM DOWNLOADS" title="Choose Your Platform.">
              <p>Pick Your System And The Download Starts Right Here.</p>
            </SplitHead>
            <Platforms slug={slug} yours={yours} />
          </div>
        </section>

        {/* The joiners keep a name such as Q-metiooma on one line. */}
        <Cta title={`Want to Follow ${p.title.replace('-', '\u2060-\u2060')}?`} action="Contact the product team" second="View all products" secondHref="/products"
          text="Talk to our team about the product direction, supported platforms or a workflow of your own." />
      </main>
      <Footer />
    </>
  )
}
