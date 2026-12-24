import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { PlatformMark, systems, useSystem } from '../components/Platforms.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { SplitHead } from './parts.jsx'
import Computer from './download/Computer.jsx'
import Fingerprint from './download/Fingerprint.jsx'
import { apps, filesFor } from './download/files.js'
import './download/download.css'

export default function Downloads() {
  const yours = useSystem()
  const [pick, setPick] = useState(null)
  const [last, setLast] = useState(null)
  const system = pick || yours || 'windows'
  // The checksum section follows the file the visitor touched last, as long as it suits the system.
  const file = last?.os === system ? last : filesFor(apps[0].slug, system)[0]
  return (
    <>
      <PageTop pic="products" crumb="Downloads" title="Download Ryvont Software."
        lead="Every Product, For Windows, macOS And Linux. Choose Your System And The Download Starts Right Here." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="ALL DOWNLOADS" title="Choose Your System. Get To Work.">
              <p>We Pick Your System For You When We Can. You Can Change It Any Time.</p>
              <div className="dw-switch" role="group" aria-label="Your system" style={{ '--n': systems.findIndex(([id]) => id === system) }}>
                {systems.map(([id, name]) => <button key={id} aria-pressed={id === system} onClick={() => setPick(id)}><PlatformMark id={id} size={22} />{name}</button>)}
              </div>
            </SplitHead>
            <Computer system={system} onFile={setLast} />
          </div>
        </section>
        <section className="lilac block">
          <div className="wrap"><Fingerprint file={file} /></div>
        </section>
        <Cta title="Need Help Getting Started?" action="Contact our team" second="View all products" secondHref="/products"
          text="Tell us which product and system you are using, and we'll help you get it running." />
      </main>
      <Footer />
    </>
  )
}
