import { useRef } from 'react'
import TechIcon from '../../components/TechIcon.jsx'
import { useSeen } from '../../components/useSeen.js'
import { ArrowRight } from '../../icons.js'
import { glows, toolHref } from '../../techs.js'
import { station } from './tools.js'
import { tint } from './kit.jsx'

// One product this technology could be part of. A request runs from the screen to the far end and comes back answered;
// each part gives a little as it passes through.
export default function Path({ group, name, path }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const once = useSeen(box, 0.08, true)
  const stations = path.map((n) => station(n, group))
  return (
    <div className={`td-path ${seen ? 'td-run' : ''} ${once ? 'in' : ''}`} ref={box} style={{ '--n': path.length, '--glow': glows[name] }}>
      <div className="td-track" aria-hidden="true"><i /><span><b /></span></div>
      <ol>
        {stations.map((s, i) => {
          const here = s.name === name
          const inside = (
            <>
              <i className="td-stop"><span><TechIcon name={s.name} size={here ? 64 : 44} /></span></i>
              <span className="td-role">{s.role}</span>
              <h3>{s.name}</h3><p>{s.line}</p>
            </>
          )
          return (
            <li key={s.name} className={here ? 'here' : ''} style={{ '--i': i, '--at': i / (path.length - 1), color: tint(s.name) }}>
              {here ? <div aria-current="true">{inside}</div> : <a href={toolHref(s.group, s.name)}>{inside}<ArrowRight size={18} /></a>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
