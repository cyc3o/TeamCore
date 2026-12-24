import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { SplitHead } from './parts.jsx'
import AppShelf from './products/AppShelf.jsx'
import Beginnings from './products/Beginnings.jsx'
import './products/products.css'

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
            <AppShelf />
          </div>
        </section>

        <Web3 />

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="SMALLER TOOLS. CLEARER WORK." title="Built to Make One Important Workflow Better.">
              <p>Each Product Begins With One Of These Three Things.</p>
            </SplitHead>
            <Beginnings />
          </div>
        </section>

        <Cta title="Have a Workflow That Deserves a Better Tool?" action="Share your product idea" second="Explore our services" secondHref="/services"
          text="Tell us where the friction is. It might become the starting point for something useful." />
      </main>
      <Footer />
    </>
  )
}
