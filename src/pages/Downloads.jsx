import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import DownloadMenu from '../components/DownloadMenu.jsx'
import { PlatformMark, systems, useSystem } from '../components/Platforms.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a, work } from '../data.js'
import downloads from '../downloads.json'
import { SplitHead } from './parts.jsx'

export default function Downloads() {
  const yours = useSystem()
  const [pick, setPick] = useState(null)
  const system = pick || yours || 'windows'
  return (
    <>
      <PageTop pic="products" crumb="Downloads" title="Download Ryvont Software."
        lead="Every Product, For Windows, macOS And Linux. Choose Your System And The Download Starts Right Here." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="ALL DOWNLOADS" title="Choose Your System. Get To Work.">
              <p>We Pick Your System For You When We Can. You Can Change It Any Time.</p>
            </SplitHead>
            <div className="seg systems" role="group" aria-label="Your system">
              {systems.map(([id, name]) => <button key={id} aria-pressed={id === system} onClick={() => setPick(id)}><PlatformMark id={id} size={22} />{name}</button>)}
            </div>
            <div className="dl-grid five">
              {work.map((p) => (
                <DownloadMenu key={p.slug + system} slug={p.slug} system={system} head={
                  <header className="dl-product">
                    <img src={a(`soft-${p.slug}-1000.webp`)} alt="" loading="lazy" />
                    <div><h3><a href={`/products/${p.slug}`}>{p.title}</a></h3><small>Version {downloads[p.slug].version}{p.status === 'Alpha' && ' · Alpha'}</small></div>
                  </header>
                } />
              ))}
            </div>
          </div>
        </section>
        <Cta title="Need Help Getting Started?" action="Contact our team" second="View all products" secondHref="/products"
          text="Tell us which product and system you are using, and we'll help you get it running." />
      </main>
      <Footer />
    </>
  )
}
