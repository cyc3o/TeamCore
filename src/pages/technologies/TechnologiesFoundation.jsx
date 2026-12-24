import { useRef } from 'react'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'

const Brick = ({ x, label, className = '' }) => (
  <g className={`tc-brick ${className}`}>
    <rect x={x} y="312" width="132" height="58" rx="14" /><text x={x + 66} y="347">{label}</text>
  </g>
)

// An app rocks on a single block until the rest of its foundation slides in; then it stands level and can carry more.
export default function TechnologiesFoundation() {
  const art = useRef(null)
  const seen = useSeen(art, 0.45, true)
  return (
    <div className="tc-open">
      <div>
        <Eyebrow>TECHNOLOGY THAT MAKES A DIFFERENCE</Eyebrow>
        <h2>Innovation Starts With the Right Foundation.</h2>
        <p className="tc-lead">Great software begins with thoughtful technology choices.</p>
        <p>We bring together the right frameworks, platforms and tools to create solutions that perform today and adapt to tomorrow.</p>
        <p>From frontend experiences to complex backend systems, cloud infrastructure and AI-powered capabilities, our expertise supports every stage of your digital journey.</p>
      </div>
      <div className={`tc-ground ${seen ? 'seen' : ''}`} ref={art}>
        <svg viewBox="0 0 460 410" aria-hidden="true">
          <Brick x={24} label="Frameworks" className="tc-from-left" />
          <Brick x={164} label="Platforms" />
          <Brick x={304} label="Tools" className="tc-from-right" />
          <g className="tc-app">
            <rect className="tc-window" x="70" y="116" width="320" height="190" rx="20" />
            <rect className="tc-pale" x="86" y="132" width="72" height="158" rx="11" />
            <path className="tc-lines" d="M100 154h34M100 174h44M100 194h28" />
            <rect className="tc-ink" x="174" y="134" width="96" height="11" rx="5.5" />
            <rect className="tc-pale" x="174" y="160" width="200" height="130" rx="11" />
            {[44, 66, 54, 86, 104].map((h, i) => <rect key={h} className={i === 4 ? 'tc-blue' : 'tc-bar'} x={190 + i * 35} y={278 - h} width="24" height={h} rx="6" />)}
          </g>
          <g className="tc-more">
            <rect className="tc-blue" x="238" y="44" width="128" height="66" rx="16" />
            <rect x="252" y="58" width="38" height="38" rx="10" fill="#fff" /><path className="tc-plus" d="M271 69v16M263 77h16" />
            <path className="tc-lines light" d="M304 70h44M304 85h28" />
          </g>
        </svg>
      </div>
    </div>
  )
}
