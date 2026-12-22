import { useRef } from 'react'
import { a, stats, work, toolkit } from '../data.js'
import TechIcon from './TechIcon.jsx'
import { useSeen } from './useSeen.js'

const [projects, developers, years] = stats
// Two copies back to back, so a row can drift by half its width and start again unseen.
const twice = (list) => [...list, ...list]
const covers = work.map((w) => w.slug)
const stack = toolkit.map(([name]) => name)

const Figure = ({ of: [value, label] }) => <><dt>{value}<span>+</span></dt><dd>{label}</dd></>

// Each figure sits on something from the site itself: our apps, our stack, our mark.
export default function StatTiles() {
  const box = useRef(null)
  const seen = useSeen(box, 0.1)
  return (
    <div className={seen ? 'stats seen' : 'stats'} ref={box}>
      <figure><img src={a('stats.webp')} alt="" loading="lazy" /></figure>
      <dl>
        <div className="tile apps">
          <div className="wall" aria-hidden="true">
            {[covers, [...covers.slice(2), ...covers.slice(0, 2)]].map((row, r) => (
              <p key={r}>{twice(row).map((s, i) => <img key={i} src={a(`wall-${s}-540.webp`)} srcSet={`${a(`wall-${s}-270.webp`)} 270w, ${a(`wall-${s}-540.webp`)} 540w`} sizes="(min-width: 1181px) min(13.9vw, 268px), 230px" alt="" loading="lazy" />)}</p>
            ))}
          </div>
          <Figure of={projects} />
        </div>
        <div className="tile people">
          <div className="techs" aria-hidden="true">
            {[stack.slice(0, 10), stack.slice(10, 20)].map((row, r) => (
              <p key={r}>{twice(row).map((name, i) => <i key={i}><TechIcon name={name} size={24} brand /></i>)}</p>
            ))}
          </div>
          <Figure of={developers} />
        </div>
        <div className="tile mark">
          <img src={a('logo-mark.svg')} alt="" />
          <Figure of={years} />
        </div>
      </dl>
    </div>
  )
}
