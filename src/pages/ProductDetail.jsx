import { useRef, useState } from 'react'
import { Download, FileText, Layers, Lock, Pause, Play, Sparkles } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { PlatformMark } from '../components/Platforms.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { a, work } from '../data.js'
import { productPages } from '../pagedata.js'
import { Cells, Intro, PhotoList, SplitHead } from './parts.jsx'
import NotFound from './NotFound.jsx'

export default function ProductDetail({ slug }) {
  const p = work.find((w) => w.slug === slug)
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  if (!p) return <NotFound />
  const d = productPages[slug]
  const releases = `https://github.com/TeamRyvont/${p.repo}/releases/latest`
  const toggle = () => { const v = video.current; if (v.paused) v.play().catch(() => {}); else v.pause() }
  return (
    <>
      <PageTop pic="product-detail" className="centred" trail={[['Products', '/products']]} crumb={p.title} title={p.title} lead={p.text}>
        <div className="actions">
          <a className="btn light" href="#downloads">View downloads <Download size={18} /></a>
          <a className="btn text" href="#walkthrough">Watch walkthrough</a>
        </div>
        <dl className="prod-facts">
          <div><dt>Version</dt><dd>{d.version}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Platforms</dt><dd>{['Windows', 'macOS', 'Linux'].map((n) => <PlatformMark key={n} name={n} size={20} />)}</dd></div>
        </dl>
      </PageTop>
      <main>
        <section className="paper block">
          <div className="wrap">
            <Intro big eyebrow="THE PRODUCT" title={d.title} lead={d.lead}>
              <p>{d.body}</p>
              <p className="note"><Lock size={18} />{d.note}</p>
            </Intro>
          </div>
        </section>

        <section className="paper block joined">
          <div className="wrap">
            <SplitHead eyebrow="CAPABILITIES" title={d.capsTitle} />
            <Cells tall items={d.caps} icons={[FileText, Layers, Sparkles, Lock]} />
          </div>
        </section>

        <section className="dark glow block" id="walkthrough">
          <div className="wrap">
            <SplitHead eyebrow="PRODUCT WALKTHROUGH" title="See the Workflow in Motion.">
              <p>A Real Screen Recording Of The Application. Nothing Here Is A Mockup.</p>
            </SplitHead>
            <div className="walk">
              <figure className={playing ? '' : 'still'}>
                <video ref={video} src={a(`demo-${p.slug}.mp4`)} poster={a(`soft-${p.slug}-1700.webp`)} muted loop playsInline preload="none"
                  onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
                <button className={playing ? 'playing' : ''} onClick={toggle} aria-label={playing ? 'Pause the recording' : 'Play the recording'}>{playing ? <Pause size={24} /> : <Play size={24} />}</button>
              </figure>
              <div><h3>{d.caps[0][0]}</h3><p>{d.caps[0][1]}</p></div>
            </div>
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <PhotoList photo="/assets/pages/product-use.webp" className="middle">
              <div>
                <Eyebrow>WHERE IT HELPS</Eyebrow><h2>{d.usesTitle}</h2>
                <ul className="ruled">{d.uses.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
              </div>
            </PhotoList>
          </div>
        </section>

        <section className="dark block" id="downloads">
          <div className="wrap">
            <SplitHead eyebrow="PLATFORM DOWNLOADS" title="Choose Your Platform.">
              <p>Every File Comes From The Published Release On GitHub.</p>
            </SplitHead>
            <ul className="downloads">
              {d.files.map(([os, chip, kinds]) => (
                <li key={os + chip}>
                  <PlatformMark name={os} size={28} />
                  <div><h3>{os}</h3><p>{chip} · {kinds}</p></div>
                  <a href={releases} target="_blank" rel="noreferrer"><Download size={18} />Download<span className="sr"> for {os} {chip}</span></a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Cta title={`Want to Follow ${p.title}?`} action="Contact the product team" second="View all products" secondHref="/products"
          text="Talk to our team about the product direction, supported platforms or a workflow of your own." />
      </main>
      <Footer />
    </>
  )
}
