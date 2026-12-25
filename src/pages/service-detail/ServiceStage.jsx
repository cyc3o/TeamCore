import { useEffect, useRef, useState } from 'react'
import { Cpu, FileText, Phone as Call, Wallet } from '../../icons.js'
import { still, useSeen } from '../../components/useSeen.js'
import { Box, Go, Person, Rows, Tick } from './ServiceScenes.jsx'

const Icon = ({ of: Of, x, y, size = 32, c = 'k' }) => <Of x={x} y={y} width={size} height={size} className={`sd-${c}`} />

// The opening argument of each service, acted out on a 480 x 480 stage. pagedata.js names the scene.
const scenes = {
  // A ready-made block does not fit the business; the one shaped for it does.
  fit: <>
    <path className="sd-c sd-round" d="M55 255h85v95h90v-30h100v-25h95v130H55z" />
    <Rows x={74} y={376} w={[120, 84]} gap={18} h={8} />
    <Go k="misfit"><Box at={[132, 122, 216, 126, 16]} c="b" /><Box at={[156, 146, 90, 10, 5]} c="w" /><Box at={[156, 170, 168, 10, 5]} c="w" /><Box at={[156, 194, 130, 10, 5]} c="w" /></Go>
    <Go k="trip" d={1.9} y={-350}>
      <path className="sd-a sd-round" d="M158 155h154v147h-100v30h-54z" />
      <Box at={[166, 172, 60, 10, 5]} c="k" /><Box at={[166, 200, 62, 62, 14]} c="k" /><Box at={[240, 200, 66, 26, 9]} c="b" /><Box at={[240, 236, 66, 26, 9]} c="b" />
    </Go>
    <Tick x={326} y={150} d={2.6} r={24} c="b" />
  </>,
  // The data already held becomes one clear proposal, and a person decides.
  decision: <>
    {[56, 184, 312].map((x, i) => <g key={x}><Go k="slide" d={i * 0.12} y={-30}><Box at={[x, 46, 112, 116, 18]} c="w" /><Icon of={FileText} x={x + 16} y={60} size={30} c="a" /></Go><Rows x={x + 18} y={106} w={[74, 50]} gap={18} h={8} d={0.3 + i * 0.12} />
      <Go k="pass" d={0.9 + i * 0.25} y={62}><Box at={[x + 40, 148, 32, 22, 8]} c="b" /></Go></g>)}
    <Box at={[56, 212, 368, 62, 24]} c="c" /><Go k="growx" d={1.1}><Box at={[56, 212, 368, 62, 24]} /></Go><Icon of={Cpu} x={221} y={224} size={38} />
    <Go k="slide" d={2} y={-54}><Box at={[56, 322, 368, 112, 26]} c="w" /><circle cx="112" cy="378" r="32" className="sd-c" /><Person x={112} y={379} s={1.2} /></Go>
    <Rows x={164} y={358} w={[150, 104]} gap={26} h={10} d={2.3} /><Tick x={376} y={378} d={2.9} r={24} />
  </>,
  // The screen explains each consequence first. Only then is it signed, and a block is added.
  sign: <>
    <Box at={[96, 30, 288, 312, 32]} c="w" /><Go k="pop" d={0.1}><Box at={[120, 54, 52, 52, 16]} /><Icon of={Wallet} x={131} y={65} size={30} /></Go><Rows x={188} y={66} w={[130, 88]} gap={20} h={9} d={0.2} />
    {[128, 174, 220].map((y, i) => <Go key={y} k="slide" d={0.5 + i * 0.35} x={-20}><Box at={[120, y, 240, 36, 12]} c="c" /><Box at={[132, y + 14, [90, 64, 78][i], 8, 4]} c="b" /><Box at={[[292, 306, 280][i], y + 14, [56, 42, 68][i], 8, 4]} /></Go>)}
    <Box at={[120, 318, 240, 3, 1.5]} c="b" /><path className="sd-line sd-thick sd-draw" pathLength="1" style={{ '--d': '1.8s' }} d="M142 304c16-34 34-38 28-12s14 10 24-6 14 18 28 4 12-22 22-6 22 12 46-4" />
    {[46, 147, 248, 349].map((x, i) => <g key={x}>{i > 0 && <Go k="growx" d={i > 2 ? 2.6 : 0}><Box at={[x - 16, 403, 16, 8, 4]} c="b" /></Go>}<Go k={i > 2 ? 'slide' : 'fade'} d={i > 2 ? 2.75 : 0} y={-60}><Box at={[x, 372, 85, 70, 20]} c={i > 2 ? 'a' : 'c'} /><Box at={[x + 18, 396, 48, 8, 4]} c={i > 2 ? 'k' : 'b'} /><Box at={[x + 18, 412, 30, 8, 4]} c={i > 2 ? 'k' : 'b'} /></Go></g>)}
  </>,
  // The page is there in the first moment, and still up on every day after.
  uptime: <>
    <Box at={[40, 40, 400, 268, 26]} c="w" /><Rows x={62} y={60} w={[74]} h={10} />
    {[[62, 86, 356, 96, 16], [62, 196, 108, 90, 16], [186, 196, 108, 90, 16], [310, 196, 108, 90, 16]].map((at, i) => <g key={i}><Box at={at} c="c" /><Go k="fade" d={0.35 + i * 0.09}><Box at={at} c={i === 0 ? 'a' : 'b'} /></Go></g>)}
    <Rows x={86} y={114} w={[170, 120]} gap={24} h={12} d={0.45} c="k" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><Box at={[40 + i * 58.700, 336, 48, 104, 16]} c="c" /><Go k="growy" d={1 + i * 0.26}><Box at={[40 + i * 58.700, 336, 48, 104, 16]} /></Go><Tick x={64 + i * 58.700} y={412} d={1.2 + i * 0.26} r={13} c="a" /></g>)}
  </>,
  // A new engineer in the review: they question a line, explain why, and it goes in better.
  context: <>
    <Box at={[44, 34, 392, 140, 26]} c="w" />{[[66, 150], [90, 210], [90, 128], [66, 96]].map(([x, w], i) => <Rows key={i} x={x} y={58 + i * 27} w={[w]} h={10} d={i * 0.1} c={i === 1 ? 'a' : 'b'} />)}
    <Go k="pop" d={0.5}><circle cx="78" cy="236" r="32" className="sd-w" /><Person x={78} y={237} s={1.2} /></Go><Go k="slide" d={0.7} x={-24}><Box at={[124, 204, 206, 64, 24]} c="w" /></Go><Rows x={148} y={222} w={[146, 98]} gap={20} h={9} d={0.9} />
    <Go k="pop" d={1.3}><circle cx="402" cy="330" r="32" className="sd-a" /><Person x={402} y={331} s={1.2} c="k" /></Go><Go k="slide" d={1.5} x={24}><Box at={[96, 288, 260, 86, 24]} /></Go><Rows x={120} y={308} w={[204, 176, 120]} gap={20} h={9} d={1.7} c="k" />
    <Go k="slide" d={2.5} y={24}><Box at={[140, 396, 200, 52, 26]} c="c" /><Box at={[196, 418, 112, 9, 4.5]} c="b" /></Go><Tick x={168} y={422} d={2.7} r={15} />
  </>,
  // A call cuts in halfway. The task waits, then carries on from where it was.
  interrupted: <>
    <Box at={[126, 18, 228, 444, 44]} c="b" /><Box at={[134, 26, 212, 428, 37]} c="w" /><Box at={[204, 40, 72, 20, 10]} c="c" /><Rows x={152} y={92} w={[84, 118]} gap={18} h={9} />
    <Box at={[152, 136, 176, 116, 22]} /><Rows x={172} y={164} w={[110, 74]} gap={24} h={11} c="k" />
    <Rows x={152} y={278} w={[176, 128]} gap={24} h={11} d={0.2} />
    <Box at={[152, 342, 176, 22, 11]} c="c" /><Go k="resume"><Box at={[152, 342, 176, 22, 11]} /></Go>
    <Box at={[152, 388, 176, 44, 18]} c="c" /><Go k="fade" d={3.3}><Box at={[152, 388, 176, 44, 18]} c="b" /></Go><Tick x={240} y={410} d={3.4} r={15} />
    <Go k="banner" d={0.9} y={-60}><Box at={[104, 70, 272, 70, 26]} c="b" /><Box at={[118, 82, 46, 46, 23]} /><Icon of={Call} x={129} y={93} size={24} /><Box at={[178, 92, 104, 9, 4.5]} c="w" /><Box at={[178, 110, 66, 9, 4.5]} c="w" /></Go>
  </>,
}

// Plays when it comes into view and again every few seconds while it stays there.
export default function ServiceStage({ of }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.35)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (!seen || still()) return
    const t = setInterval(() => setRun((n) => n + 1), 9000)
    return () => clearInterval(t)
  }, [seen])
  return (
    <div className={`sd-stage sd-of-${of} ${seen ? 'sd-play' : ''}`} ref={box} aria-hidden="true">
      <svg key={run} viewBox="0 0 480 480" className="sd-scene">{scenes[of]}</svg>
    </div>
  )
}
