import { useRef, useState } from 'react'
import { Armchair, Blueprint, BookOpenText, Desktop, FilmReel, FilmSlate, Flask, GameController, Globe, GraduationCap, MagnifyingGlass, Signature, TerminalWindow, Translate } from '@phosphor-icons/react'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'
import { useArt } from './useArt.jsx'

const icons = {
  docqora: [GraduationCap, Signature, Translate],
  mirrorforge: [BookOpenText, Blueprint, Flask],
  qmetiooma: [Globe, MagnifyingGlass, Desktop],
  studioultra: [FilmReel, FilmSlate, TerminalWindow],
  texelvane: [GameController, Armchair, TerminalWindow],
}

// Three sheets in a pile, one for each kind of work. The chosen one comes to the front and its drawing plays.
// They take turns by themselves until the visitor chooses.
export default function Uses({ slug, title, uses }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const [now, setNow] = useState(0)
  const [plays, setPlays] = useState([0, 0, 0])
  const [chosen, setChosen] = useState(false)
  const show = (i) => { setNow(i); setPlays(plays.map((n, k) => (k === i ? n + 1 : n))) }
  const pick = (i) => { setChosen(true); show(i) }
  const count = uses.length
  return (
    <div ref={box} className={seen ? 'pd-uses on' : 'pd-uses'}>
      <div className="pd-pile" aria-hidden="true">
        {uses.map(([name], i) => (
          <div key={name} className={i === now ? 'pd-sheet now' : 'pd-sheet'} style={{ '--d': (i - now + count) % count }} onClick={() => pick(i)}>
            <svg key={plays[i]} className={plays[i] ? 'up' : undefined} viewBox="0 0 560 400">{useArt[slug][i]}</svg>
          </div>
        ))}
      </div>
      <div className="pd-uses-text">
        <Eyebrow>WHERE IT HELPS</Eyebrow><h2>{title}</h2>
        <ul style={{ '--now': now }}>
          {uses.map(([name, text], i) => {
            const Icon = icons[slug][i], on = i === now
            return (
              <li key={name} className={on ? 'on' : ''}>
                <Icon size={30} weight="duotone" /><div><h3><button aria-pressed={on} onClick={() => pick(i)}>{name}</button></h3><p>{text}</p></div>
                {on && !chosen && <i className="pd-turn" aria-hidden="true" onAnimationEnd={() => show((now + 1) % count)} />}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
