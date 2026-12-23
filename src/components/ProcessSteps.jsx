import { useRef, useState } from 'react'
import { a, steps } from '../data.js'
import { useSeen } from './useSeen.js'

// A small drawing per step that acts out what the step does. It rests finished and replays when its step opens.
const drawings = [
  // Prototyping: a dashed wireframe fills in and becomes a page, then gets its first click.
  <svg viewBox="0 0 96 64">
    <rect className="sheet" x="1" y="1" width="94" height="62" rx="9" />
    {[[9, 10, 34, 44, 5], [51, 12, 36, 6, 3], [51, 23, 25, 6, 3], [51, 40, 28, 14, 7]].map(([x, y, width, height, rx], i) => (
      <g key={y}>
        <rect className="wire" {...{ x, y, width, height, rx }} />
        <rect className="fill" {...{ x, y, width, height, rx }} style={{ '--i': i }} />
      </g>
    ))}
    <path className="cursor" d="M70 45l4.5 13 2.6-5.3 5.3-2.600z" />
  </svg>,
  // Agile: two tasks cross the board; the first one reaches the last column.
  <svg viewBox="0 0 96 64">
    {[1, 34, 67].map((x) => <rect key={x} className="sheet" x={x} y="1" width="28" height="62" rx="7" />)}
    <rect className="task still" x="6" y="8" width="18" height="12" rx="4" />
    <rect className="task still" x="39" y="26" width="18" height="12" rx="4" />
    <rect className="task next" x="39" y="8" width="18" height="12" rx="4" />
    <g className="task done"><rect x="72" y="8" width="18" height="12" rx="4" /><path className="tick" pathLength="1" d="M77.5 14l2.5 2.5 4.5-5" /></g>
  </svg>,
  // Specifications: each point is written down, then agreed.
  <svg viewBox="0 0 96 64">
    <rect className="sheet" x="14" y="1" width="68" height="62" rx="9" />
    {[14, 32, 50].map((y, i) => (
      <g key={y} style={{ '--i': i }}>
        <rect className="row" x="42" y={y - 2.5} width={[30, 22, 27][i]} height="5" rx="2.5" />
        <circle cx="29" cy={y} r="6.5" /><path className="tick" pathLength="1" d={`M26 ${y}l2.2 2.3 4-4.5`} />
      </g>
    ))}
  </svg>,
]

export default function ProcessSteps() {
  const [step, setStep] = useState(0)
  const box = useRef(null)
  const seen = useSeen(box)
  return (
    <div className={seen ? 'process seen' : 'process'} ref={box}>
      <div className="shots">
        {steps.map(([title], i) => <img key={title} className={i === step ? 'on' : ''} src={a(`step-${i + 1}.webp`)} alt="" loading="lazy" decoding="async" />)}
      </div>
      <ol>
        {steps.map(([title, text], i) => {
          const open = () => setStep(i)
          return (
            <li key={title} className={i === step ? 'on' : ''} tabIndex={0} aria-current={i === step ? 'step' : undefined} onMouseEnter={open} onFocus={open} onClick={open}>
              {/* The line down to the next step doubles as the timer. */}
              <i className="timer"><b onAnimationEnd={() => setStep((i + 1) % steps.length)} /></i>
              <header><h3>{title}</h3><span aria-hidden="true">{drawings[i]}</span></header>
              <p>{text}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
