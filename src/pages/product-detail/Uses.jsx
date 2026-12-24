import { useRef, useState } from 'react'
import { Armchair, Blueprint, BookOpenText, Desktop, FilmReel, FilmSlate, Flask, GameController, Globe, GraduationCap, MagnifyingGlass, Signature, TerminalWindow, Translate } from '@phosphor-icons/react'
import { a } from '../../data.js'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'

const icons = {
  docqora: [GraduationCap, Signature, Translate],
  mirrorforge: [BookOpenText, Blueprint, Flask],
  qmetiooma: [Globe, MagnifyingGlass, Desktop],
  studioultra: [FilmReel, FilmSlate, TerminalWindow],
  texelvane: [GameController, Armchair, TerminalWindow],
}

// Each kind of work is dropped onto the app, the way a file is opened with it.
export default function Uses({ slug, title, uses }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const [now, setNow] = useState(0)
  const [turn, setTurn] = useState(0)
  const pick = (i) => { setNow(i); setTurn(turn + 1) }
  return (
    <div ref={box} className={seen ? 'pd-uses on' : 'pd-uses'}>
      <div className="pd-drop" aria-hidden="true">
        <div className="pd-hand">
          {icons[slug].map((Icon, i) => (
            <span key={i} style={{ '--n': i - 1 }}>
              <i key={i === now ? turn : 'rest'} className={i === now ? 'now' : ''} onAnimationEnd={(e) => e.animationName === 'pd-drop' && pick((now + 1) % uses.length)}><Icon size={52} weight="duotone" /></i>
            </span>
          ))}
        </div>
        <div className="pd-dock"><img key={`app${turn}`} src={a(`app-${slug}.webp`)} width="192" height="192" alt="" /></div>
      </div>
      <div>
        <Eyebrow>WHERE IT HELPS</Eyebrow><h2>{title}</h2>
        <ul>
          {uses.map(([name, text], i) => {
            const Icon = icons[slug][i]
            return <li key={name} className={i === now ? 'on' : ''}><Icon size={30} weight="duotone" /><div><h3><button aria-pressed={i === now} onClick={() => pick(i)}>{name}</button></h3><p>{text}</p></div></li>
          })}
        </ul>
      </div>
    </div>
  )
}
