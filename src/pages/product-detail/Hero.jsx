import { Download, Play } from '../../icons.js'
import Crumb from '../../components/Crumb.jsx'
import Nav from '../../components/Nav.jsx'
import { PlatformMark, systems } from '../../components/Platforms.jsx'
import downloads from '../../downloads.json'
import Docqora from './stages/Docqora.jsx'
import MirrorForge from './stages/MirrorForge.jsx'
import Qmetiooma from './stages/Qmetiooma.jsx'
import StudioUltra from './stages/StudioUltra.jsx'
import Texelvane from './stages/Texelvane.jsx'
import './hero.css'

const stages = { docqora: Docqora, mirrorforge: MirrorForge, qmetiooma: Qmetiooma, studioultra: StudioUltra, texelvane: Texelvane }

// The words on one side, the program doing its own work on the other, on a ground in the program's colours.
export default function Hero({ item }) {
  const { slug, title, line, status } = item, Stage = stages[slug]
  return (
    <header className={`page-top ph pd-page pd-${slug}`} id="top">
      <Nav />
      <div className="wrap ph-grid">
        <div className="ph-words">
          <Crumb trail={[['Products', '/products']]} here={title} />
          <h1>{title.replace('-', '\u2060-\u2060')}</h1>
          <p>{line}</p>
          <div className="actions">
            <a className="btn light" href="#downloads">View Downloads <Download size={18} /></a>
            <a className="btn text" href="#walkthrough">Watch Walkthrough <Play size={16} weight="fill" /></a>
          </div>
          <dl className="ph-facts">
            <div><dt>Version</dt><dd>{downloads[slug].version}</dd></div>
            <div><dt>Status</dt><dd>{status}</dd></div>
            <div><dt>Platforms</dt><dd>{systems.map(([id, name]) => <PlatformMark key={id} id={id} label={name} size={20} />)}</dd></div>
          </dl>
        </div>
        <div className="ph-stage" key={slug} aria-hidden="true"><Stage /></div>
      </div>
    </header>
  )
}
