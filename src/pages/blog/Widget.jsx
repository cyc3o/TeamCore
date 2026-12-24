import { Check, Database, Heart, Lock, RefreshCw, Shield, Sparkles, Users, Zap } from '../../icons.js'

// The argument of each article, played out in a small app widget on its cover.
const widgets = {
  // The core stays as it is; parts join it one at a time, and one is swapped later.
  'mvp-to-scalable-product': (
    <div className="bl-grow">
      <b>MVP</b>
      {[Users, Database, Shield].map((Icon, k) => <span key={k} style={{ '--k': k }}><i><Icon size={22} /></i></span>)}
      <span><i className="bl-old"><Zap size={22} /></i><i className="bl-new"><Heart size={22} /></i></span>
    </div>
  ),
  // The system drafts, a person approves.
  'where-ai-creates-real-value': (
    <div className="bl-draft">
      <b><Sparkles size={16} />Draft</b>
      {[1, 0.86, 0.6].map((w, k) => <i key={w} style={{ width: `${w * 100}%`, '--k': k }} />)}
      <span className="bl-press"><em>Approve</em><em className="bl-ok"><Check size={16} />Approved</em></span>
    </div>
  ),
  // The top layer can be swapped; the two below it are there to stay.
  'choosing-a-technology-stack': (
    <div className="bl-layers">
      <span><b className="bl-out"><RefreshCw size={16} />Component Library</b><b className="bl-in"><RefreshCw size={16} />Component Library</b></span>
      <b><Lock size={16} />Authentication</b>
      <b><Lock size={16} />Data Model</b>
    </div>
  ),
  // The same slip, told early and told late.
  'strong-product-partnership': (
    <div className="bl-slip">
      <b>A Slipped Estimate</b>
      <div className="bl-track"><i /></div>
      <p><span>Week Two</span><span>Week Eight</span></p>
      <div className="bl-verdict"><em>A Planning Problem</em><em>A Credibility Problem</em></div>
    </div>
  ),
  // One change to the component reaches every screen that uses it.
  'design-system-as-a-product': (
    <div className="bl-system">
      <div className="bl-master"><u><s /></u></div>
      <div className="bl-screens">{[0, 1, 2].map((k) => <span key={k} style={{ '--k': k + 1 }}><i /><i /><u><s /></u></span>)}</div>
    </div>
  ),
  // The mechanical checks run by themselves, one after another.
  'secure-software-without-slowing-down': (
    <ul className="bl-checks">
      {['Dependency Scanning', 'Secret Detection', 'Static Analysis'].map((t, k) => <li key={t} style={{ '--k': k }}><i><em><Check size={13} weight="bold" /></em></i>{t}</li>)}
    </ul>
  ),
}

export default function Widget({ slug }) {
  return widgets[slug] ? <div className="bl-widget" aria-hidden="true">{widgets[slug]}</div> : null
}
