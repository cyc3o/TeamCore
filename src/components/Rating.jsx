import { a } from '../data.js'
import './pulse.css'

const star = 'M12 1.8l3.1 6.5 7.1 1-5.2 5 1.3 7.1L12 18l-6.3 3.4 1.3-7.1-5.2-5 7.1-1z'
const Stars = ({ on }) => <svg viewBox="0 0 128 24" className={on ? 'ra-on' : ''} aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 26})`} />)}</svg>

// The faces step in one by one, then the stars fill up to the score, the last one to nine tenths.
export default function Rating() {
  return (
    <div className="rating">
      <div className="faces">{[1, 2, 3].map((n) => <img key={n} src={a(`avatar-${n}.webp`)} style={{ '--i': n }} alt="" />)}</div>
      <p><span className="ra-score"><b>4.9 / 5</b><span className="ra-stars"><Stars /><span><Stars on /></span></span></span><small>From 30+ Partners</small></p>
    </div>
  )
}
