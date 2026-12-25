import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bell, ChatCircle, Check, Lock, Package, Plus, Question } from '@phosphor-icons/react'
import { still, useSeen } from '../../components/useSeen.js'
import { Box, Chip, Line, Tick } from './SolutionArt.jsx'

const tilt = (deg, x, y) => `rotate(${deg} ${x} ${y})`
const steps5 = [0, 1, 2, 3, 4]

// The same things twice: how they are without the work, and with it.
const pairs = {
  gather: [({ icons: [A, B, C] }) => <>
    <g transform={tilt(-14, 60, 60)}><Chip of={A} x={24} y={26} s={64} c="q" /></g><g transform={tilt(12, 180, 80)}><Chip of={B} x={158} y={62} s={64} c="q" /></g><g transform={tilt(-8, 90, 170)}><Chip of={C} x={52} y={140} s={64} c="q" /></g>
  </>, ({ icons }) => <>
    <Box x={18} y={46} width="204" height="128" r={26} />{icons.map((Icon, i) => <Chip key={i} of={Icon} x={30 + i * 62} y={60} s={56} c={['c', 'd', 'c'][i]} />)}<Line c="g" x={34} y={132} w={124} h={9} /><Line x={34} y={150} w={84} h={9} />
  </>],
  steps: [() => steps5.map((i) => <g key={i}><Box c="q" x={40} y={14 + i * 40} width="160" height="32" r={10} /><Line c="q" x={54} y={26 + i * 40} w={[70, 96, 54, 84, 62][i]} /></g>),
    () => <><Box x={40} y={50} width="160" height="54" r={16} /><Line c="g" x={58} y={73} w={84} /><Box c="d" x={40} y={116} width="160" height="54" r={16} /><ArrowRight x={106} y={129} size={28} weight="bold" color="#fff" /></>],
  signal: [() => steps5.map((r) => steps5.map((c) => <Box key={`${r}${c}`} c="q" x={24 + c * 40} y={16 + r * 39} width="33" height="30" r={8} />)),
    () => <><Box x={24} y={16} width="193" height="186" r={22} />{[46, 74, 60, 112].map((h, i) => <Box key={i} c={i === 3 ? 'd' : 'l'} x={42 + i * 41} y={182 - h} width="33" height={h} r={9} />)}<Tick x={181.5} y={46} r={15} c="d" /><Line c="g" x={42} y={36} w={76} /></>],
  grow: [() => <><Box c="q" x={42} y={160} width="124" height="26" r={9} /><Box c="q" x={46} y={100} width="54" height="54" r={13} /><Box c="q" x={108} y={100} width="54" height="54" r={13} /><g transform={tilt(24, 200, 130)}><Box c="q" x={172} y={104} width="54" height="54" r={13} /></g></>,
    () => <><Box c="d" x={16} y={160} width="208" height="26" r={9} />{[0, 1, 2].map((i) => <Box key={i} x={22 + i * 68} y={96} width="60" height="58" r={14} />)}<Box x={22} y={32} width="60" height="58" r={14} /><rect className="id-dashed id-on-c" x="91" y="33" width="58" height="56" rx="14" /><Plus x={108} y={49} size={24} weight="bold" color="#fff" /></>],
  load: [() => [0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={tilt([4, -5, 7, -3, 6, -8][i], 120, 182 - i * 30)}><Box c="q" x={52 + (i % 2) * 8} y={168 - i * 30} width="128" height="25" r={8} /></g>),
    () => <><Box x={60} y={26} width="120" height="160" r={20} /><Line c="g" x={78} y={52} w={64} /><Line x={78} y={72} w={84} /><Line x={78} y={90} w={72} /><Tick x={120} y={144} r={22} c="d" /></>],
  peak: [() => <><rect className="id-dashed id-on-q" x="14" y="82" width="212" height="1" />{[46, 72, 158, 84, 54].map((h, i) => <Box key={i} c="q" x={20 + i * 41} y={196 - h} width="34" height={h} r={9} />)}</>,
    () => <><Box c="d" x={14} y={14} width="212" height="10" r={5} />{[46, 72, 158, 84, 54].map((h, i) => <Box key={i} c={i === 2 ? 'w' : 'h'} x={20 + i * 41} y={196 - h} width="34" height={h} r={9} />)}<Tick x={119} y={62} r={12} /></>],
  stock: [() => <>{[0, 1].map((r) => <Box key={r} c="q" x={20} y={98 + r * 82} width="200" height="10" r={5} />)}<Chip of={Package} x={26} y={38} s={54} c="q" /><Chip of={Question} x={93} y={38} s={54} c="z" /><Chip of={Question} x={26} y={120} s={54} c="z" /><Chip of={Package} x={160} y={120} s={54} c="q" /></>,
    () => <>{[0, 1].map((r) => <g key={r}><Box c="d" x={20} y={98 + r * 82} width="200" height="10" r={5} />{[0, 1, 2].map((i) => <Chip key={i} of={Package} x={26 + i * 67} y={38 + r * 82} s={54} c="w" ink="var(--c)" />)}</g>)}</>],
  control: [() => <>{[0, 1, 2].map((i) => <g key={i}><Box c="q" x={24} y={22 + i * 62} width="192" height="50" r={16} /><Line c="q" x={42} y={43 + i * 62} w={64} /><Lock x={174} y={34 + i * 62} size={26} color="#ffffff80" /></g>)}</>,
    () => <>{[0, 1, 2].map((i) => <g key={i}><Box x={24} y={22 + i * 62} width="192" height="50" r={16} /><Line c="g" x={42} y={43 + i * 62} w={64} /><Box c="d" x={152} y={33 + i * 62} width="50" height="28" r={14} /><circle className="id-f-w" cx="188" cy={47 + i * 62} r="10" /></g>)}</>],
  next: [() => <>{[0, 1, 2].map((i) => <g key={i}><Box c="q" x={24} y={22 + i * 62} width="192" height="50" r={16} /><Question x={36} y={34 + i * 62} size={26} color="#ffffff80" /><Line c="q" x={76} y={43 + i * 62} w={[84, 62, 96][i]} /></g>)}</>,
    () => <>{[0, 1].map((i) => <g key={i}><Box c="h" x={24} y={22 + i * 62} width="192" height="50" r={16} /><Check x={36} y={34 + i * 62} size={26} weight="bold" color="#fff" /><Line c="h" x={76} y={43 + i * 62} w={[84, 62][i]} /></g>)}<Box x={12} y={142} width="216" height="58" r={18} /><Chip of={ArrowRight} x={20} y={150} s={42} c="d" /><Line c="g" x={76} y={160} w={104} h={9} /><Line x={76} y={177} w={68} /></>],
  remind: [() => [[22, 14, 0], [92, 34, 9], [40, 74, -7], [124, 92, 5], [26, 132, 4], [104, 146, -8]].map(([x, y, r]) => <g key={x} transform={tilt(r, x + 40, y + 30)}><ChatCircle x={x} y={y} size={76} weight="fill" className="id-bubble" /></g>),
    () => <><Chip of={Bell} x={76} y={22} s={88} c="w" ink="var(--c)" /><Box c="d" x={28} y={128} width="184" height="56" r={18} /><Tick x={58} y={156} r={14} /><Line c="w" x={84} y={144} w={96} /><Line c="s" x={84} y={161} w={62} /></>],
}

const COLS = 4
// One picture in four parts. The line crosses it and leaves the better version behind; the slider moves it by hand.
export default function Impact({ items, art }) {
  const box = useRef(null)
  const range = useRef(null)
  const own = useRef(false)
  const seen = useSeen(box, 0.4)
  const [drag, setDrag] = useState(false)
  const set = (p) => { if (!box.current) return; box.current.style.setProperty('--p', p); range.current.value = p * 100 }
  useEffect(() => {
    if (!seen || own.current || still()) return
    let frame, start
    const step = (now) => {
      if (own.current) return
      start ??= now
      const t = Math.max(0, Math.min((now - start - 350) / 2400, 1))
      set(t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [seen])

  const move = (e) => {
    const r = box.current.firstChild.getBoundingClientRect()
    own.current = true
    set(Math.max(0, Math.min((e.clientX - r.left) / r.width, 1)))
  }
  return (
    <div className={`id-impact ${drag ? 'id-drag' : ''}`} ref={box}>
      <div className="id-parts" onPointerDown={(e) => { if (e.target.closest('.id-view')) { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); move(e) } }}
        onPointerMove={(e) => drag && move(e)} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}>
        {items.map(([title, text], i) => {
          const [kind, props] = art[i], [Before, After] = pairs[kind]
          return (
            <article key={title} style={{ '--col': i % COLS, '--half': i % 2 }}>
              <div className="id-view" aria-hidden="true">
                <svg viewBox="0 0 240 220"><Before {...props} /></svg>
                <div className="id-wipe"><div><svg viewBox="0 0 240 220"><After {...props} /></svg></div></div>
                <i className="id-edge" />
              </div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          )
        })}
      </div>
      <label className="id-slide"><span>Before</span>
        <input ref={range} type="range" min="0" max="100" step="1" defaultValue="100" aria-label="Compare before and after"
          onInput={(e) => { own.current = true; box.current.style.setProperty('--p', e.target.value / 100) }} />
        <span>After</span></label>
    </div>
  )
}
