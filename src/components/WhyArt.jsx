// A tall drawing for each shut card, about the promise itself.
const person = <><circle cy="-6" r="6.5" /><path d="M-12 13a12 12 0 0 1 24 0" /></>
const art = [
  // You and a senior engineer, with nobody in between: messages go straight across.
  <>
    <path className="wa-soft" d="M60 86v188" />
    <g transform="translate(60 56)"><circle className="wa-disc" r="29" />{person}</g>
    <g transform="translate(60 304)"><circle className="wa-disc" r="29" />{person}</g>
    <g className="wa-ask"><rect className="wa-full" x="42" y="98" width="36" height="25" rx="8" /><path className="wa-cut" d="M50 107h20M50 114h12" /></g>
  </>,
  // One push after another, always upwards.
  <>{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} className="wa-push" style={{ '--k': k }} d={`M26 ${334 - k * 52}l34-30 34 30`} />)}</>,
  // Every bar is there to reach the target line.
  <>
    <path className="wa-soft wa-dash" d="M8 70h104" />
    {[70, 124, 182, 246].map((h, k) => <rect key={h} className="wa-bar" style={{ '--k': k }} x={10 + k * 26} y={330 - h} width="20" height={h} rx="7" />)}
    <circle className="wa-hit" cx="98" cy="70" r="7" /><circle className="wa-full" cx="98" cy="70" r="7" />
  </>,
  // Two sides moving towards the same middle.
  <><circle className="wa-near wa-up" cx="60" cy="138" r="46" /><circle className="wa-near" cx="60" cy="222" r="46" /></>,
]

export default function WhyArt({ n }) {
  return (
    <span className={`why-art art-${n}`} aria-hidden="true">
      <svg viewBox="0 0 120 360">
        {art[n]}
      </svg>
    </span>
  )
}
