import { useRef } from 'react'
import { useSeen } from '../../components/useSeen.js'
import { techApproach } from '../../pagedata.js'

// One edge per principle. Each shape is drawn around 0,0 and stands on the side of its own card.
const shapes = [
  <circle r="21" />,
  <path d="M-24 0L12 -23V23Z" />,
  <rect x="-20" y="-20" width="40" height="40" rx="7" />,
  <path d="M0 -25L25 0L0 25L-25 0Z" />,
]
const spots = [[112, 164], [112, 294], [288, 164], [288, 294]]
const Edges = ({ className }) => spots.map(([x, y], i) => <g key={i} className={`${className} tc-p${i}`} transform={`translate(${x} ${y})`}>{shapes[i]}</g>)

// The popular tool is tried first and does not fit. The right one meets all four principles and locks in.
export default function TechnologiesFit() {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  return (
    <div className={`tc-fit ${seen ? 'seen' : ''}`} ref={box}>
      <div className="tc-try" aria-hidden="true">
        <svg viewBox="10 -13 380 440">
          <text x="200" y="62">Your Goals</text>
          <g className="tc-hole"><rect x="112" y="92" width="176" height="274" rx="28" /><Edges /></g>
        </svg>
        <svg viewBox="10 -13 380 440" className="tc-popular">
          <rect x="106" y="96" width="188" height="266" rx="28" />
          <path d="M106 199h-24v60h24M294 199h24v60h-24" />
          <path className="tc-star" d="M200 191l11.8 24 26.400 3.800-19.100 18.600 4.500 26.300-23.600-12.400-23.600 12.400 4.500-26.300-19.100-18.600 26.400-3.800z" />
        </svg>
        <svg viewBox="10 -13 380 440" className="tc-right-one">
          <Edges className="tc-edge" />
          <rect x="115" y="95" width="170" height="268" rx="26" />
          <path className="tc-tick" pathLength="1" d="M172 230l20 20 38-42" />
        </svg>
        <svg viewBox="10 -13 380 440">
          {spots.map(([x, y], i) => <path key={i} className={`tc-wire tc-p${i}`} pathLength="1" d={x < 200 ? `M88 ${y}H10` : `M312 ${y}H390`} />)}
        </svg>
      </div>
      {techApproach.map(([title, text], i) => (
        <article key={title} className={`tc-rule tc-p${i}`}>
          <svg viewBox="-28 -28 56 56" aria-hidden="true">{shapes[i]}</svg>
          <h3>{title}</h3><p>{text}</p>
        </article>
      ))}
    </div>
  )
}
