import { useRef } from 'react'
import { a, services } from '../../data.js'
import { useSeen } from '../../components/useSeen.js'
import Stamp from './Stamp.jsx'

// Every word is inked in as it is typed; a word being typed keeps its place.
const Words = ({ text }) => text.trim().split(/\s+/).map((w, i) => <span key={i}>{i > 0 && ' '}<span className="co-word">{w}</span></span>)

// A place in the letter: the visitor's own words, or a quiet hint until they are there.
const Slot = ({ text, hint, now }) => (
  <b className={`co-slot ${text.trim() ? 'full' : ''} ${now ? 'now' : ''}`}>{text.trim() ? <Words text={text} /> : hint}</b>
)

// The visitor's words on a letter, half out of its envelope. phase: write, post (on its way in) or sent (sealed and turned over).
export default function Letter({ words, field, phase }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.2, true)
  const { name = '', email = '', company = '', interest = '', details = '' } = words
  const stamp = services.findIndex(([, s]) => s === interest)
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return (
    <div className={`co-stage ${phase} ${seen ? '' : 'wait'}`} ref={box}>
      <div className="co-env">
        <div className="co-back">
          <div className="co-flap" aria-hidden="true"><svg viewBox="0 0 400 140" preserveAspectRatio="none"><path d="M16 0H384Q398 0 388 8L216 130Q200 141 184 130L12 8Q2 0 16 0Z" /></svg></div>
          <div className="co-slit" aria-hidden="true">
            <div className="co-letter">
              <div className="co-corner">{stamp >= 0 && <Stamp key={stamp} n={stamp} />}</div>
              <p className="co-hello">Hello Ryvont,</p>
              <p>
                My name is <Slot text={name} hint="your name" now={field === 'name'} />
                {(company.trim() || field === 'company') && <> from <Slot text={company} hint="your company" now={field === 'company'} /></>}.
                {interest && <> I’m interested in <Slot key={interest} text={interest} /></>}{interest && '.'}
                {' '}You can write back to me at <Slot text={email} hint="your email" now={field === 'email'} />.
              </p>
              <div className={`co-more ${field === 'details' ? 'now' : ''}`}>
                {details.trim() ? <p><Words text={details} /></p> : <><p className="co-hint">Here is what I’m thinking…</p><i /><i /><i /></>}
              </div>
            </div>
          </div>
          <svg className="co-pocket" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 14Q0 2 10 9L186 104Q200 111 214 104L390 9Q400 2 400 14V230Q400 250 380 250H20Q0 250 0 230Z" />
            <path className="co-fold" d="M94 158L160 92M306 158L240 92" />
          </svg>
          <dl className="co-facts">
            <div><dt>Response Time</dt><dd>Within One Business Day</dd></div>
            <div><dt>Project Location</dt><dd>USA & Worldwide</dd></div>
          </dl>
          <span className="co-seal" aria-hidden="true"><img src={a('logo-mark-blue.svg')} alt="" /></span>
        </div>
        <div className="co-front" aria-hidden="true">
          <p className="co-from"><small>From</small>{name}</p>
          <Stamp n={stamp} />
          <svg className="co-mark" viewBox="0 0 116 64">
            <circle cx="32" cy="32" r="29" /><circle cx="32" cy="32" r="24" /><path d="M66 20H114M66 28H114M66 36H114M66 44H114" />
            <text x="32" y="29">SENT</text><text x="32" y="43">{today}</text>
          </svg>
          <p className="co-to"><small>To</small>Ryvont<span>info@ryvont.com</span></p>
        </div>
      </div>
    </div>
  )
}
