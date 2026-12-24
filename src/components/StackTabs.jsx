import { useState } from 'react'
import { techGroups } from '../pagedata.js'
import TechIcon from './TechIcon.jsx'

const shown = ['backend', 'frontend', 'mobile', 'data', 'cloud'].map((s) => techGroups.find((g) => g.slug === s))

// Pick a part of the stack, see the tools in it.
export default function StackTabs() {
  const [pick, setPick] = useState(0)
  return (
    <>
      <div className="seg on-dark" role="group" aria-label="Part of the stack">
        {shown.map((g, i) => <button key={g.slug} aria-pressed={i === pick} onClick={() => setPick(i)}>{g.name.replace(' Development', '').replace(' & Storage', '')}</button>)}
      </div>
      <ul className="tool-tiles" key={pick}>
        {shown[pick].items.map((name, i) => <li key={name} style={{ '--i': i }}><TechIcon name={name} />{name}</li>)}
      </ul>
    </>
  )
}
