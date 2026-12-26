import { useRef } from 'react'
import TechIcon from '../../components/TechIcon.jsx'
import { useSeen } from '../../components/useSeen.js'
import { tech, toolHref } from '../../techs.js'

const groupOf = (name) => tech.find(([, , tools]) => tools.some(([tool]) => tool === name))[3]

// What we would build it with, said as one sentence. Every {name} in the text is a technology and leads to its page.
export default function ServiceTools({ text }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.4, true)
  return (
    <p className={`sd-tools ${seen ? 'sd-laid' : ''}`} ref={box}>
      {text.split(/(\{[^}]+\}[.,]?)/).map((part, i) => {
        const [, name, stop] = part.match(/^\{(.+)\}(.?)$/) ?? []
        if (!name) return part
        return <span key={i} className="sd-tool"><a href={toolHref(groupOf(name), name)} style={{ '--i': (i - 1) / 2 }}><i><TechIcon name={name} size={26} brand /></i>{name}</a>{stop}</span>
      })}
    </p>
  )
}
