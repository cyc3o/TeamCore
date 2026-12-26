import { Check } from '../../icons.js'
import { useStage } from '../careers/useStage.js'
import { more } from './more/index.js'

const Ok = () => <span className="ro-ok"><Check weight="bold" /></span>
const at = (k) => ({ '--pop': `ro-fpop${k}` })

// Every line that is typed puts its part on the screen beside it.
const T = ({ children }) => <b>{children}</b>
const lines = [
  [0, <>&lt;<T>Card</T> title=<u>"Today"</u>&gt;</>],
  [1, <>&lt;<T>Chart</T> data=<u>{'{week}'}</u> /&gt;</>],
  [1, <>&lt;<T>Switch</T> on=<u>{'{goal}'}</u> /&gt;</>],
  [1, <>&lt;<T>Button</T>&gt;Save&lt;/<T>Button</T>&gt;</>],
  [0, <>&lt;/<T>Card</T>&gt;</>],
]
const Frontend = () => (
  <>
    <div className="ro-fcode">{lines.map(([indent, text], k) => <div key={k} className="ro-fline" style={{ '--in': indent, '--type': `ro-ftype${k}` }}><code>{text}</code><i /></div>)}</div>
    <div className="ro-fview">
      <div className="ro-fpop" style={at(0)}><em>Today</em></div>
      <div className="ro-fpop ro-fbars" style={at(1)}>{[46, 64, 40, 78, 96, 58, 72].map((h, j) => <i key={j} style={{ height: `${h}%`, '--j': j }} />)}</div>
      <div className="ro-fpop ro-fswitch" style={at(2)}><i /><i><i /></i></div>
      <div className="ro-fpop ro-fsave" style={at(3)}><em>Save</em></div>
    </div>
  </>
)

const Slip = () => <div className="ro-cslip"><i /><i style={{ width: '70%' }} /><i style={{ width: '84%' }} /><svg viewBox="0 0 60 24"><path d="M2 16c6-16 13-18 11-6s5 6 9-2 7-2 7 3 7 3 15-3" fill="none" stroke="#4a2bd0" strokeWidth="4" strokeLinecap="round" /></svg></div>
const Cube = ({ at: place, open, className = '' }) => (
  <div className={`ro-ccube ${open ? 'ro-copen' : ''} ${className}`} style={{ '--at': place }}>
    <i className="ro-cshade" />{open && <><i className="ro-cfloor" /><i className="ro-cback" /><i className="ro-cleft" /><Slip /></>}
    <i className="ro-cfront">{className !== 'ro-cnext' && <Check weight="bold" />}</i><i className="ro-cside" /><i className="ro-clid" />
  </div>
)
const Link = ({ after, className = '' }) => <div className="ro-ccube" style={{ '--at': after }}><div className={`ro-clink ${className}`}><i /><i /></div></div>
const Blockchain = () => (
  <div className="ro-croom"><div className="ro-crow">
    <Cube at={0} className="ro-cfirst" /><Link after={0} className="ro-cfirst" /><Cube at={1} /><Link after={1} className="ro-cjoin" /><Cube at={2} open className="ro-cnow" /><Cube at={3} open className="ro-cnext" />
  </div></div>
)

// One layout, drawn three times: in pencil, as a plan, and finished.
const Pencil = () => (
  <svg viewBox="0 0 200 320" className="ro-dpencil">
    <path d="M6 9c60-5 130-2 188-3 3 50 0 88 1 128-64 3-126 0-190 2 2-46-1-84 1-127zM9 12c60 40 122 80 184 121M192 10C130 50 70 92 8 133" />
    <path d="M8 163c44-3 90 2 138-2M7 185c30 2 60-2 92 0M6 211c30-3 56 0 86-2 2 14 0 26 1 38-30 2-56-1-86 1 1-12-2-24-1-37zM108 210c30-1 56 1 86-1 1 14-1 26 0 38-28 1-56-1-86 0 0-12-1-24 0-37zM6 271c62-3 126 1 189-2 1 16-1 30 0 44-62 2-126-1-188 1 1-14-2-28-1-43zM76 293c16-1 32 1 48 0" />
  </svg>
)
// First thoughts: small versions side by side, and a ring around the one worth drawing properly.
const Ideas = () => (
  <svg viewBox="0 0 200 320" className="ro-dpencil">
    <path d="M10 12c22-2 46 1 68-1 2 40-1 78 1 116-24 2-46-1-70 1 2-40-1-78 1-116zM20 24h48M20 36h30M21 52c16-1 30 1 46 0v20c-16 1-30-1-46 0zM21 84c16-1 30 1 46 0v28c-16 1-30-1-46 0z" />
    <path d="M118 11c24-1 46 2 70 0 1 40-1 78 1 116-24 2-48 0-71 1 1-40-1-78 0-117zM128 24c18-1 34 1 50 0v44c-18 1-34-1-50 0zM128 24l50 44M178 24l-50 44M129 82h46M129 94h28M128 106c18-1 34 1 50 0v12c-18 1-34-1-50 0z" />
    <path stroke="#d63764" strokeWidth="4" d="M150-6c44-6 60 34 56 78-3 50-24 74-58 72-36-2-46-40-42-84 4-42 22-66 60-62" />
    <path d="M10 170h120M10 190h164M10 210h94M12 244l8 8 14-18M48 244h110M12 274l8 8 14-18M48 274h84M12 304l8 8 14-18M48 304h122" />
  </svg>
)
const Plan = () => (
  <svg viewBox="0 0 200 320">
    <rect className="ro-dwire ro-dwire2" x="4" y="4" width="192" height="132" rx="18" /><path className="ro-dwire" d="M9 9l182 122M191 9L9 131" />
    <rect className="ro-dwire" x="4" y="154" width="140" height="13" rx="6" /><rect className="ro-dwire" x="4" y="178" width="96" height="13" rx="6" />
    <rect className="ro-dwire" x="4" y="208" width="90" height="42" rx="14" /><rect className="ro-dwire" x="106" y="208" width="90" height="42" rx="14" /><rect className="ro-dwire ro-dwire2" x="4" y="268" width="192" height="46" rx="16" />
  </svg>
)
// The way through, step by step.
const Steps = () => (
  <svg viewBox="0 0 200 320" className="ro-dpencil">
    {[0, 112, 224].map((y) => <path key={y} transform={`translate(0 ${y})`} d="M10 8c22-2 42 1 62-1 2 26-1 52 1 78-22 2-42-1-63 1 2-26-1-52 0-78zM20 22h40M20 36h26M21 58c14-1 28 1 41 0v14c-14 1-28-1-41 0zM98 26h90M98 46h72M98 66h40" />)}
    <path stroke="#d63764" strokeWidth="4" d="M41 90v24M33 107l8 8 8-8M41 202v24M33 219l8 8 8-8" />
  </svg>
)
const Finished = () => (
  <svg viewBox="0 0 200 320">
    <defs><linearGradient id="ro-dg" x2="1" y2="1"><stop stopColor="#ff9db3" /><stop offset="1" stopColor="#b32450" /></linearGradient><clipPath id="ro-dclip"><rect x="0" y="0" width="200" height="136" rx="18" /></clipPath></defs>
    <g clipPath="url(#ro-dclip)"><rect width="200" height="136" fill="#ffe1e8" /><path d="M-10 40h70v110M60 40V-10M60 90h150M130 90V-10" fill="none" stroke="#fff" strokeWidth="13" /><path d="M28 118V62a22 22 0 0 1 22-22h52a22 22 0 0 1 22 22v6a22 22 0 0 0 22 22h18" fill="none" stroke="url(#ro-dg)" strokeWidth="9" strokeLinecap="round" /><circle cx="28" cy="118" r="9" fill="#fff" stroke="#b32450" strokeWidth="6" /><path d="M166 92c-11-16-17-23-17-32a17 17 0 0 1 34 0c0 9-6 16-17 32z" fill="#b32450" /><circle cx="166" cy="60" r="6.500" fill="#fff" /></g>
    <rect x="4" y="154" width="140" height="13" rx="6.500" fill="#2b1a2e" /><rect x="4" y="178" width="96" height="11" rx="5.500" fill="#cdbac3" />
    <rect x="2" y="206" width="94" height="46" rx="15" fill="#ffe9ee" /><rect x="18" y="224" width="46" height="10" rx="5" fill="#d63764" /><rect x="104" y="206" width="94" height="46" rx="15" fill="#fff1d6" /><rect x="120" y="224" width="54" height="10" rx="5" fill="#c98a16" />
    <rect x="2" y="266" width="196" height="50" rx="17" fill="#d63764" /><rect x="68" y="286" width="64" height="10" rx="5" fill="#fff" />
  </svg>
)
const Designer = () => (
  <div className="ro-dbook">
    <div className="ro-dpage ro-dleft"><Ideas /></div><div className="ro-dpage ro-dbase" />
    <div className="ro-dup"><Finished /></div>
    <div className="ro-dleaf two" style={{ '--z': '.6em', '--from': '.3em' }}><div className="ro-dpage"><Plan /></div><div className="ro-dpage ro-dback"><Pencil /><div className="ro-dinks">{['#d63764', '#ffbccb', '#ffcf70', '#2b1a2e'].map((c) => <i key={c} style={{ background: c }} />)}</div></div></div>
    <div className="ro-dleaf" style={{ '--z': '.3em', '--from': '.6em' }}><div className="ro-dpage"><Pencil /></div><div className="ro-dpage"><Steps /></div></div>
  </div>
)

const Screen = ({ phone }) => (
  <div className="ro-qscreen"><i className="ro-qpic" /><i className="ro-qtxt" /><i className="ro-qtxt half" /><div className="ro-qbtn"><em>Continue</em>{phone && <i className="ro-qwrong" />}<i className="ro-qtap" /></div></div>
)
const Quality = () => (
  <>
    <div className="ro-qlap"><div className="ro-qdeck"><i /><i /></div><div className="ro-qdev"><Screen /></div><Ok /></div>
    <div className="ro-qtab ro-qdev"><Screen /><Ok /></div>
    <div className="ro-qtel ro-qdev"><Screen phone /><Ok /></div>
  </>
)

const stages = { ...more('stage'), 'blockchain-engineer': [Blockchain, 'ro-c'], 'frontend-engineer': [Frontend, 'ro-f'], 'product-designer': [Designer, 'ro-d'], 'quality-engineer': [Quality, 'ro-q'] }

// Each role's own craft, as one object that can be turned a little with the mouse.
export default function RoleStage({ slug }) {
  const [ref, seen] = useStage()
  const [Scene, name] = stages[slug]
  return <div className={`ro-stage ${name}stage ${seen ? 'live' : ''}`} ref={ref}><div className="ro-turnable"><Scene /></div></div>
}
