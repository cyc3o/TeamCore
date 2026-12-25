import { services, slug } from '../../data.js'
import { ArrowRight } from '../../icons.js'
import Handset from './Handset.jsx'
import Learner from './Learner.jsx'
import Miner from './Miner.jsx'
import Pile from './Pile.jsx'
import Stretch from './Stretch.jsx'
import Week from './Week.jsx'
import './lab.css'

// What each service makes, as a small working piece of it: name, the piece, and what to try.
const pieces = { orbit: [Learner, 'Tap Anywhere. It Learns From Every Dot.'], phone: [Handset, 'Swipe It. Everything On It Works.'], window: [Stretch, 'Pull The Edge. The Page Fits Itself.'], panels: [Week, 'Drag A Day. The Week Adds Itself Up.'], hex: [Miner, 'Change The Words. It Mines Again.'], diamond: [Pile, 'Pick One Up. Throw It.'] }

export default function ServiceLab() {
  return (
    <div className="lab">
      {Object.entries(pieces).map(([key, [Piece, hint]]) => {
        const [, title, text] = services.find(([k]) => k === key)
        return (
          <article key={key} className={`lab-card lab-${key}`}>
            <Piece />
            <div className="lab-text"><small>{hint}</small><h3>{title}</h3><p>{text}</p><a className="more" href={`/services/${slug(title)}`}>Explore Service<ArrowRight size={20} /></a></div>
          </article>
        )
      })}
    </div>
  )
}
