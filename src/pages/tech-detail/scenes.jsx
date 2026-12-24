import { ArrowLeft, Bell, Box as Cube, Camera, ClipboardText, Cloud as CloudIcon, Code, Cursor, Database, Envelope, FileText, Fingerprint, GasPump, Gear, Globe, Link, Lightning, MagnifyingGlass, MapPin, Rocket, ArrowsClockwise, ShieldCheck, Sparkle, DeviceMobile, User, Users, Wallet, WifiSlash, X } from './icons.js'
import { Act, At, Box, Go, Ico, Lines, Logo, Only, Tick, Tile, Win, Wire } from './kit.jsx'

// One drawing per technology. `on` is the topic that is open (0 to 5, in the order of techPages[slug].build);
// the pieces they share move to a new place, the rest belongs to a single topic.

const Page = ({ on }) => (
  <>
    <Act k={on === 3 ? 'load' : ''} i={0}><Box x={-100} y={-50} w={220} h={150} r={16} c="a" /><path className="td-c-l" d="M-190 10l62-66 44 46 26-24 50 44v7a8 8 0 0 1-8 8h-166a8 8 0 0 1-8-8z" /><circle className="td-c-w" cx="-42" cy="-84" r="15" /></Act>
    <Act k={on === 3 ? 'load' : ''} i={1}><Lines x={34} y={-112} ws={[170, 130]} h={16} gap={28} c={['d', 'd']} /><Lines x={34} y={-52} ws={[160, 120]} /></Act>
    <Act k={on === 5 ? 'press' : on === 3 ? 'load' : ''} i={on === 5 ? 0 : 2}><Box x={88} y={6} w={108} h={38} r={19} c="a" /></Act>
    {[-145, 0, 145].map((x, k) => (
      <g key={x}>
        {k === 2 && on === 0 && <rect className="td-slot" x="82" y="54" width="126" height="106" rx="16" />}
        <Act k={on === 3 ? 'load' : on === 0 && k === 2 ? 'put' : ''} i={on === 3 ? 3 + k : 1} x={64} y={74} r={9}>
          <Box x={x} y={107} w={130} h={110} r={16} c="s" /><Box x={x - 32} y={80} w={36} h={30} r={9} c={['a', 'k', 'v'][k]} /><Lines x={x - 50} y={116} ws={[92, 60]} gap={18} h={8} c="m" />
          {k === 2 && on === 0 && <Ico as={Cursor} x={x + 58} y={152} s={48} c="d" />}
        </Act>
      </g>
    ))}
  </>
)
const Frontend = ({ on }) => (
  <>
    <At to={on === 1 ? [196, 214, 0.74, 1, -6] : [300, 270, 0.8, 0]}>
      <Box w={460} h={370} r={6} c="o" /><Box y={-160} w={460} h={50} r={4} c="p" /><Box x={-160} y={22} w={110} h={290} r={2} c="p" />
      <Lines x={-80} y={-110} ws={[270, 270, 270, 270, 270, 270, 180]} gap={38} h={14} c="p" />
    </At>
    <Only show={on === 4}>
      {[Database, Wallet, CloudIcon].map((I, k) => <g key={k}><Wire d={`M360 ${165 + k * 105}h80`} /><Go x={428} y={165 + k * 105} dx={-60} i={k} /><Act k="pop" i={k}><Tile x={484} y={165 + k * 105} icon={I} /></Act></g>)}
    </Only>
    <At to={[[300, 270], [378, 318, 0.78], [300, 270], [300, 270], [200, 270, 0.72], [232, 220, 0.76]][on]}>
      <Win w={460} h={370} />
      <g className="td-swap" style={{ opacity: on === 2 ? 0 : 1 }}><Page on={on} /></g>
      <Only show={on === 2}>
        <Box x={-110} y={-60} w={190} h={130} r={20} c="s" /><Box x={-110} y={-60} w={112} h={60} r={30} c="a" /><Act k="flip" x={-52}><circle className="td-c-w" cx="-84" cy="-60" r="23" /></Act>
        <Box x={105} y={-60} w={210} h={130} r={20} c="s" />{[44, 78, 58, 92].map((h, k) => <Act key={k} k="dance" i={k}><Box x={42 + k * 42} y={-12 - h / 2} w={26} h={h} r={9} c={k === 3 ? 'a' : 'm'} /></Act>)}
        <Box y={90} w={400} h={100} r={20} c="s" /><Box y={90} w={330} h={12} r={6} c="m" /><Act k="flip" x={-190}><Box x={92} y={90} w={44} h={44} r={22} c="a" /><Ico as={Cursor} x={112} y={118} s={48} c="d" /></Act>
      </Only>
      <Only show={on === 3}><Act k="grow"><Box y={-138} w={400} h={6} r={3} c="a" /></Act></Only>
    </At>
    <Only show={on === 3}><Act k="pop" i={3}><Tile x={530} y={96} s={92} icon={Lightning} c="d" ic="w" /></Act></Only>
    <Only show={on === 5}>
      <Act k="put" x={60}><Box x={478} y={318} w={150} h={290} r={30} c="d" /><Box x={478} y={318} w={136} h={276} r={24} /><Box x={478} y={236} w={112} h={84} r={14} c="a" /><Lines x={422} y={300} ws={[96, 70]} h={10} gap={20} c={['d', 's']} /><Box x={478} y={420} w={112} h={50} r={14} c="s" /><Act k="press"><Box x={478} y={362} w={108} h={34} r={17} c="a" /></Act></Act>
      <Act k="put" y={60} i={1}><Box x={220} y={452} w={270} h={92} r={24} /><Box x={136} y={452} w={56} h={56} r={16} c="s" /><Ico as={Cube} x={136} y={452} /><Act k="press"><Box x={258} y={452} w={136} h={44} r={22} c="a" /></Act></Act>
    </Only>
  </>
)

const Slab = ({ w = 190, c = 'w' }) => <g><Box w={w} h={76} r={20} c={c} /><Box x={-w / 2 + 48} w={52} h={12} r={6} c={c === 'w' ? 'a' : 'p'} /><Box x={w / 2 - 44} w={44} h={12} r={6} c={c === 'w' ? 's' : 'p'} /></g>
const Backend = ({ on }) => (
  <>
    <Only show={on === 0}>
      <Box x={296} y={270} w={104} h={360} r={34} c="g" />
      {[Globe, DeviceMobile, Users].map((I, k) => <g key={k}><Wire d={`M130 ${150 + k * 120}h114`} /><Wire d={`M348 ${150 + k * 120}h40`} /><Go x={144} y={150 + k * 120} dx={96} i={k} /><Act k="pop" i={k}><Tile x={92} y={150 + k * 120} icon={I} /></Act></g>)}
      <Act k="pop" i={1}><Tile x={296} y={270} s={84} icon={Code} c="a" ic="w" /></Act>
    </Only>
    <Only show={on === 1}>
      {[0, 1, 2].map((k) => <rect key={k} className="td-slot lit" x="55" y={138 + k * 94} width="190" height="76" rx="20" />)}
      <g transform="translate(150 364)"><Slab c="o" /></g><Wire d="M262 270h76" />{[0, 1].map((k) => <Go key={k} x={266} y={270} dx={62} i={k} />)}
    </Only>
    <Only show={on === 4}>
      <Box x={300} y={270} w={236} h={330} r={40} c="g" />
      {[[96, 180, Wallet], [504, 180, Fingerprint], [96, 360, Envelope], [504, 360, MapPin]].map(([x, y, I], k) => <Act key={k} k="put" i={k} x={x < 300 ? -50 : 50}><Wire d={x < 300 ? `M130 ${y}h54` : `M416 ${y}h54`} /><Box x={x < 300 ? 182 : 418} y={y} w={16} h={40} r={8} /><Tile x={x} y={y} s={92} icon={I} /></Act>)}
    </Only>
    {[0, 1, 2].map((k) => (
      <At key={k} to={[[474, 150 + k * 120, 0.94], [450, 176 + k * 94, 1, k === 2 ? 0 : 1], [300, 270, 0.8, 0], [300, 270, 0.8, 0], [300, 176 + k * 94], [300, 270, 0.8, 0]][on]}><Slab /></At>
    ))}
    <Only show={on === 1}><Act k="put" x={-300} i={2}><g transform="translate(450 364)"><Slab /></g></Act></Only>
    <Only show={on === 2}>
      <Win x={300} y={270} w={480} h={400} />
      {[0, 1, 2].map((k) => (
        <g key={k}><Box x={300} y={176 + k * 104} w={432} h={88} r={20} c="s" /><Box x={128} y={176 + k * 104} w={56} h={56} r={18} c={['a', 'k', 'v'][k]} /><Ico as={User} x={128} y={176 + k * 104} s={32} c="w" />
          {[0, 1, 2].map((j) => <Act key={j} k="put" i={j + k * 0.8} x={50}><Box x={218 + j * 108} y={176 + k * 104} w={94} h={50} r={14} c={j === (k + 1) % 3 ? 'm' : 'w'} /></Act>)}</g>
      ))}
    </Only>
    <Only show={on === 3}>
      <Win x={300} y={270} w={480} h={400} />
      {[[90, 380, 'm'], [120, 90, 'm'], [160, 330, 'k'], [150, 130, 'm'], [240, 100, 'm']].map(([x, w, c], k) => <g key={k}><Box x={300} y={160 + k * 62} w={420} h={40} r={12} c="s" />{c === 'k' ? <Act k="cut"><Box x={x + 55} y={160 + k * 62} w={110} h={40} r={12} c="a" /></Act> : <Box x={x + w / 2} y={160 + k * 62} w={w} h={40} r={12} c={c} />}</g>)}
      <Act k="pop" i={3}><Tile x={500} y={100} s={92} icon={Lightning} c="d" ic="w" /></Act>
    </Only>
    <Only show={on === 5}>
      <Box x={300} y={210} w={520} h={116} r={34} c="g" /><Box x={300} y={390} w={300} h={90} r={30} c="g" />
      <clipPath id="td-rail"><rect x="40" y="152" width="260" height="116" rx="34" /></clipPath><g clipPath="url(#td-rail)"><Act k="belt"><g>{[0, 1].map((k) => <g key={k} transform={`translate(${70 + k * 160} 210)`}><Box w={84} h={68} r={18} /><Lines x={-26} y={-9} ws={[52, 34]} gap={18} c={['a', 'm']} /></g>)}</g></Act></g>
      {[430, 520].map((x, k) => <g key={x}><Act k="pop" i={k + 1}><Box x={x} y={210} w={72} h={68} r={18} /><Tick x={x} y={210} s={1.1} /></Act></g>)}
      <Tile x={300} y={210} s={128} icon={Gear} c="d" ic="w" />
      <Wire d="M300 276v66" /><Act k="again"><Box x={200} y={390} w={84} h={62} r={18} c="r" /><Ico as={X} x={200} y={390} c="w" /></Act><Act k="pop" i={2}><Tile x={300} y={390} s={78} icon={ArrowsClockwise} /></Act><Act k="pop" i={5}><Box x={400} y={390} w={84} h={62} r={18} /><Tick x={400} y={390} s={1.1} /></Act>
    </Only>
  </>
)

const Phone = ({ children }) => <g><Box w={214} h={430} r={44} c="d" /><Box w={196} h={412} r={36} />{children}<Box y={-184} w={62} h={18} r={9} c="d" /></g>
const Screen = ({ logo, c = 'a' }) => <g><Box y={-88} w={164} h={132} r={24} c="s" />{logo ? <Logo name={logo} y={-88} s={72} /> : <><Box y={-88} w={164} h={132} r={24} c={c} /><Box x={-34} y={-62} w={64} h={12} r={6} /></>}<Lines x={-80} y={6} ws={[150, 110]} h={12} gap={24} c={['d', 's']} /><Box x={-43} y={92} w={76} h={74} r={18} c="s" /><Box x={43} y={92} w={76} h={74} r={18} c="s" /><Box y={164} w={164} h={40} r={20} c={c} /></g>
const Mobile = ({ on }) => (
  <>
    <Only show={on === 1}>
      <Box x={160} y={286} w={190} h={350} r={22} c="o" /><Box x={160} y={272} w={160} h={236} r={3} c="p" /><circle className="td-c-p" cx="160" cy="426" r="19" /><Box x={160} y={132} w={48} h={8} r={4} c="p" />
      {[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} x={118 + (k % 3) * 42} y={196 + Math.floor(k / 3) * 46} w={30} h={30} r={4} c="o" />)}
      <Wire d="M262 270h64" />{[0, 1].map((k) => <Go key={k} x={268} y={270} dx={50} i={k} />)}
    </Only>
    <Only show={on === 4}>
      {[[92, 170, Camera], [508, 170, MapPin], [92, 370, Bell], [508, 370, Fingerprint]].map(([x, y, I], k) => <g key={k}><Wire d={x < 300 ? `M134 ${y}h62` : `M404 ${y}h62`} /><Go x={x < 300 ? 142 : 458} y={y} dx={x < 300 ? 48 : -48} i={k} /><Act k="pop" i={k}><Tile x={x} y={y} s={96} icon={I} /></Act></g>)}
    </Only>
    <Only show={on === 2}><Wire d="M200 270h200" /></Only>
    <At to={[[424, 270], [330, 270, 0.8, 0], [464, 270, 0.86], [300, 270, 0.8, 0], [300, 270, 0.8, 0], [300, 270, 0.8, 0]][on]}><Phone><Screen logo={on === 2 ? undefined : 'Kotlin'} c={on === 2 ? 'a' : 'k'} /></Phone></At>
    <At to={[[176, 270], [440, 270], [136, 270, 0.86], [300, 270, 1.04], [300, 270], [180, 270]][on]}>
      <Phone>
        <g className="td-swap" style={{ opacity: on === 0 || on === 2 ? 1 : 0 }}><Screen logo={on === 2 ? undefined : 'Swift'} /></g>
        <Only show={on === 1}>{[...Array(12).keys()].map((k) => <Act key={k} k="put" x={-60} i={k * 0.3}><Box x={-56 + (k % 3) * 56} y={-120 + Math.floor(k / 3) * 58} w={42} h={42} r={13} c={['a', 'k', 'm', 'v', 's'][(k * 2) % 5]} /></Act>)}<Box y={156} w={172} h={56} r={22} c="s" />{[-52, 0, 52].map((x) => <Box key={x} x={x} y={156} w={36} h={36} r={12} c="m" />)}</Only>
        <Only show={on === 3}>
          <clipPath id="td-screen"><rect x="-92" y="-160" width="184" height="356" rx="28" /></clipPath>
          <g clipPath="url(#td-screen)"><Act k="scroll">{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <g key={k}><Box y={-106 + k * 104} w={168} h={92} r={20} c="s" /><Box x={-50} y={-106 + k * 104} w={50} h={60} r={14} c={['a', 'k', 'v', 'm'][k % 4]} /><Lines x={-12} y={-116 + k * 104} ws={[80, 54]} gap={20} c={['d', 'm']} /></g>)}</Act></g>
        </Only>
        <Only show={on === 4}><Box y={-70} w={168} h={150} r={24} c="s" /><Ico as={Camera} y={-70} s={60} />{[Bell, Fingerprint].map((I, k) => <Act key={k} k="put" y={24} i={k + 2}><Box y={50 + k * 78} w={168} h={64} r={20} c="s" /><Ico as={I} x={-54} y={50 + k * 78} /><Lines x={-24} y={42 + k * 78} ws={[90, 58]} gap={18} h={8} c="m" /></Act>)}</Only>
        <Only show={on === 5}><Lines x={-80} y={-130} ws={[110]} h={14} c="d" />{[0, 1, 2, 3].map((k) => <g key={k}><Box y={-76 + k * 72} w={168} h={60} r={18} c="s" /><Lines x={-68} y={-84 + k * 72} ws={[84, 56]} gap={17} h={8} c={['m', 'm']} /><Act k="pop" i={k * 1.6 + 1}><Tick x={58} y={-76 + k * 72} s={0.95} /></Act></g>)}</Only>
      </Phone>
    </At>
    <Only show={on === 2}>
      <Act k="pop"><Box x={300} y={270} w={112} h={206} r={30} /><Logo name="React Native" x={300} y={222} s={58} /><Logo name="Flutter" x={300} y={318} s={52} /></Act>
      {[136, 464].map((x) => <Act key={x} k="press"><Box x={x} y={411} w={141} h={35} r={17} c="a" /></Act>)}
    </Only>
    <Only show={on === 3}><Act k="pop" i={2}><Tile x={440} y={130} s={92} icon={Lightning} c="d" ic="w" /></Act></Only>
    <Only show={on === 5}>
      <Wire d="M300 270h28M384 270h28" /><Act k="pop" i={1}><Tile x={466} y={270} s={132} icon={CloudIcon} /></Act><Act k="pop" i={2}><Tile x={356} y={270} s={60} icon={WifiSlash} c="r" ic="w" /></Act>
    </Only>
  </>
)

const Ai = ({ on }) => (
  <>
    <Only show={on === 1}><Wire d="M90 230h420" /><Go x={130} y={230} dx={50} /><Go x={270} y={230} dx={50} i={1} /><Go x={405} y={230} dx={36} i={2} />
      {[[92, FileText], [232, null], [372, Envelope]].map(([x, I], k) => <g key={x}>{I && <Act k="pop" i={k}><Tile x={x} y={230} s={96} icon={I} /></Act>}<Act k="pop" i={k + 2}><Tick x={x + 40} y={186} s={1.1} /></Act><Box x={x} y={352} w={112} h={92} r={20} c="g" /><Lines x={x - 38} y={340} ws={[76, 50]} c="w" /></g>)}
      <Act k="pop" i={4}><Tile x={512} y={230} s={116} icon={User} /></Act><Box x={512} y={352} w={116} h={92} r={20} /><Act k="pop" i={5}><Lines x={474} y={340} ws={[76, 50]} c={['a', 'm']} /></Act>
    </Only>
    <Only show={on === 0}>
      <Box x={326} y={270} w={440} h={420} r={34} />
      <Act k="put" y={20}><Box x={420} y={128} w={210} h={66} r={24} c="a" /><Lines x={340} y={119} ws={[150, 90]} gap={19} c="w" /></Act>
      <Act k="put" y={20} i={2}><Box x={296} y={258} w={320} h={132} r={26} c="s" /><Lines x={164} y={222} ws={[250, 262, 230, 150]} gap={24} c={['d', 'm', 'm', 'm']} /></Act>
      {[0, 1, 2].map((k) => <Act key={k} k="put" y={24} i={k + 4}><Wire c="ink" d={`M${190 + k * 106} 324v28`} /><Box x={190 + k * 106} y={392} w={92} h={80} r={18} c="s" /><Ico as={FileText} x={190 + k * 106} y={392} s={42} /></Act>)}
    </Only>
    <Only show={on === 2}>
      <Box x={156} y={270} w={210} h={330} r={22} /><Lines x={76} y={136} ws={[110, 0, 150, 150, 84, 0, 150, 120, 0, 150, 96]} gap={27} c={['d', 's', 's', 'a', 's', 's', 'k', 's', 's', 's', 'v']} />
      <Act k="scan"><Box x={156} y={124} w={226} h={6} r={3} c="a" /></Act><Wire d="M262 270h90" />
      <Box x={456} y={270} w={200} h={260} r={24} />{['a', 'k', 'v'].map((c, k) => <Act key={c} k="put" x={-90} i={k + 1}><Box x={456} y={190 + k * 80} w={172} h={64} r={18} c="s" /><Box x={396} y={190 + k * 80} w={30} h={30} r={10} c={c} /><Lines x={424} y={182 + k * 80} ws={[96, 60]} gap={18} c={['d', 'm']} h={8} /></Act>)}
    </Only>
    <Only show={on === 3}>
      {[300, 236, 160, 96].map((w, k) => <Act key={w} k="put" y={[184, 92, -92, -184][k]} i={2}><Box x={300} y={188 + k * 92} w={460} h={78} r={22} /><Box x={112} y={188 + k * 92} w={46} h={46} r={15} c={['a', 'v', 'm', 's'][k]} /><Ico as={User} x={112} y={188 + k * 92} s={28} c={k === 3 ? 'a' : 'w'} /><Box x={330} y={188 + k * 92} w={330} h={18} r={9} c="s" /><Box x={165 + w / 2} y={188 + k * 92} w={w} h={18} r={9} c={k ? 'm' : 'a'} /></Act>)}
    </Only>
    <Only show={on === 4}>
      {['OpenAI APIs', 'TensorFlow', 'PyTorch'].map((n, k) => <g key={n}><Wire d={`M${160 + k * 140} 150v70`} /><Go x={160 + k * 140} y={160} dy={48} i={k} /><Act k="pop" i={k}><Tile x={160 + k * 140} y={108} s={96} {...(k ? { logo: n } : { icon: Cube })} /></Act></g>)}
      <Win x={300} y={360} w={460} h={280} /><Box x={132} y={376} w={84} h={196} r={16} c="s" /><Box x={352} y={376} w={320} h={196} r={16} c="s" /><Lines x={104} y={306} ws={[56, 56, 40]} gap={28} c="m" /><Lines x={420} y={352} ws={[70, 70, 46]} gap={24} c="m" /><Lines x={214} y={352} ws={[70, 54, 70]} gap={24} c="m" />
    </Only>
    <Only show={on === 5}>
      <Box x={318} y={270} w={440} h={420} r={30} /><Lines x={190} y={104} ws={[150]} h={16} c="d" />
      {[0, 1, 2, 3].map((k) => <g key={k}><Box x={318} y={178 + k * 82} w={392} h={68} r={20} c="s" /><Lines x={146} y={169 + k * 82} ws={[[120, 90], [104, 120], [120, 70], [90, 110]][k]} gap={20} c={['d', 'm']} /><Lines x={300} y={169 + k * 82} ws={[[110, 80], [120, 60], [96, 110], [120, 84]][k]} gap={20} c="m" />{k === 2 && <Act k="miss"><circle className="td-c-r" cx="474" cy={178 + k * 82} r="17" /><Ico as={X} x={474} y={178 + k * 82} s={20} c="w" /></Act>}<Act k="pop" i={k === 2 ? 7 : k * 1.2 + 1}><Tick x={474} y={178 + k * 82} s={1.2} /></Act></g>)}
    </Only>
    <At to={[[106, 402], [232, 230], [306, 270, 0.86], [300, 86, 0.9], [352, 376, 0.94], [104, 110, 1.1]][on]}><Box w={104} h={104} r={30} c="ring" /><Tile s={92} icon={Sparkle} c="d" ic="w" /></At>
  </>
)

const disc = (y) => `M-84 ${y}v44c0 17 38 30 84 30s84-13 84-30v-44z`
const Store = ({ c = 'w' }) => <g>{[42, -14, -70].map((y, k) => <g key={y}><path className={`td-c-${c}`} d={disc(y)} /><ellipse className={c === 'w' ? 'td-c-s' : 'td-c-l'} cy={y} rx="84" ry="30" />{c === 'w' && <Box x={-46} y={y + 46} w={40} h={10} r={5} c={['m', 'm', 'a'][k]} />}</g>)}</g>
const Table = ({ x, y, w = 190, rows = 3, c = 'a' }) => { const h = 58 + rows * 34, top = y - h / 2; return <g><Box x={x} y={y} w={w} h={h} r={22} /><Box x={x} y={top + 24} w={w - 20} h={30} r={13} c={c} /><Lines x={x - w / 2 + 24} y={top + 24} ws={[70]} h={8} c="w" />{[...Array(rows).keys()].map((k) => <g key={k}><Box x={x - w / 2 + 32} y={top + 66 + k * 34} w={18} h={18} r={6} c={k ? 's' : c} /><Lines x={x - w / 2 + 54} y={top + 66 + k * 34} ws={[[100, 76, 90, 64, 96, 80, 70, 88, 60][k]]} c={k ? 's' : 'm'} /></g>)}</g> }
const Data = ({ on }) => (
  <>
    <Only show={on === 0}>
      <Wire d="M150 156h300M150 156v230M450 156v230M150 386h300" />
      <Act k="put" x={-40} y={-30}><Table x={148} y={156} /></Act><Act k="put" x={40} y={-30} i={1}><Table x={452} y={156} c="v" /></Act><Act k="put" x={-40} y={30} i={2}><Table x={148} y={386} c="k" /></Act>
    </Only>
    <Only show={on === 1}>
      <Wire d="M210 226h180M210 330h180" />{[0, 1, 2].map((k) => <Go key={k} x={230} y={226} dx={130} i={k} />)}
      <Act k="pop" i={1}><Tile x={300} y={226} s={88} icon={ShieldCheck} /></Act><Act k="pop" i={2}><Tile x={300} y={330} s={62} icon={ArrowLeft} c="g" ic="w" /></Act>
    </Only>
    <At to={on === 1 ? [466, 278] : [300, 300, 0.7, 0]}><Store /></At>
    <Only show={on === 1}><Act k="pop" i={4}><Tick x={540} y={190} s={1.5} /></Act></Only>
    <Only show={on === 2}>
      <Wire d="M300 330v80" /><Go x={300} y={392} dy={-40} />
      <Win x={300} y={200} w={480} h={310} /><Box x={196} y={222} w={232} h={214} r={20} c="s" />{[60, 104, 82, 140, 168].map((h, k) => <Act key={k} k="rise" i={k}><Box x={112 + k * 42} y={314 - h / 2} w={28} h={h} r={9} c={k === 4 ? 'a' : 'm'} /></Act>)}
      <Box x={426} y={166} w={196} h={102} r={20} c="s" /><path className="td-line" d="M348 190l40-28 34 14 40-38 36 12" /><Box x={426} y={278} w={196} h={102} r={20} c="s" /><circle className="td-pie" cx="372" cy="278" r="27" /><circle className="td-pie a" cx="372" cy="278" r="27" pathLength="100" /><Lines x={420} y={268} ws={[80, 54]} gap={20} c={['d', 'm']} />
    </Only>
    <Only show={on === 3}>
      <Wire d="M380 270h60" /><Table x={222} y={270} w={330} rows={9} /><Act k="find"><Box x={222} y={329} w={306} h={36} r={12} c="a" /><Lines x={90} y={329} ws={[150]} c="w" /><Act k="pop" i={3}><Tick x={350} y={329} s={0.8} /></Act><Ico as={MagnifyingGlass} x={300} y={358} s={88} c="d" /></Act>
    </Only>
    <Only show={on === 4}>
      <Box x={284} y={270} w={64} h={440} r={28} c="g" /><Wire d="M316 270h50" />
      {['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'].map((n, k) => <g key={n}><Wire d={`M146 ${105 + k * 110}h106`} /><Go x={156} y={105 + k * 110} dx={84} i={k} /><Act k="pop" i={k}><Tile x={104} y={105 + k * 110} s={90} logo={n} /></Act></g>)}
    </Only>
    <Only show={on === 5}>
      {[2, 1, 0].map((k) => <g key={k} transform={`translate(${424 + k * 26} ${290 - k * 34})`}><Act k="put" x={-150} i={2 - k}><Store c={`c${k}`} /></Act></g>)}
      <Wire d="M268 290h66" />{[0, 1].map((k) => <Go key={k} x={326} y={290} dx={-50} i={k} />)}
    </Only>
    <At to={[[452, 386, 0.86], [134, 278], [300, 456, 0.66], [496, 270, 0.72], [456, 270, 1.12], [174, 290, 1.06]][on]}><Store /></At>
    <Only show={on === 5}><Act k="pop" i={4}><Tick x={252} y={196} s={1.7} /></Act></Only>
  </>
)

const Brick = ({ c = 0 }) => <g><path className="td-c-w" d="M0-62L56-31 0 0-56-31z" /><path className={c ? 'td-c-a' : 'td-c-m'} d="M-56-31L0 0V64L-56 32z" /><path className={c ? 'td-c-d' : 'td-c-k2'} d="M56-31L0 0V64L56 32z" /></g>
const Paper = ({ x, y, w = 190, h = 230, children }) => <g><Box x={x} y={y} w={w} h={h} r={24} />{children}</g>
const Web3 = ({ on }) => {
  const base = on !== 4
  return (
    <>
      {base && <Wire d="M130 452h340" />}
      <Only show={on === 4}><Box x={300} y={270} w={210} h={320} r={44} c="g" />
        {[[92, 175, 'Ethereum'], [508, 175, 'Polygon'], [92, 365, 'Chainlink'], [508, 365, 'IPFS']].map(([x, y, n], k) => <g key={n}><Wire d={x < 300 ? `M140 ${y}h56` : `M404 ${y}h56`} /><Go x={x < 300 ? 146 : 454} y={y} dx={x < 300 ? 44 : -44} i={k} /><Act k="pop" i={k}><Tile x={x} y={y} s={104} logo={n} /></Act></g>)}
      </Only>
      {[0, 1, 2].map((k) => <At key={k} to={base ? [130 + k * 170, 452, 0.8] : [300, 358 - k * 86, 1]}><Brick c={k === 2} /></At>)}
      <Only show={on === 0}>
        <Wire d="M470 330v66" /><Go x={470} y={342} dy={44} /><Win x={300} y={196} w={480} h={300} />
        <Box x={160} y={214} w={160} h={210} r={20} c="s" /><Ico as={Wallet} x={160} y={184} s={64} /><Lines x={110} y={244} ws={[100, 70]} c={['d', 'm']} />
        {[0, 1, 2].map((k) => <Act key={k} k="put" x={40} i={k}><Box x={392} y={138 + k * 58} w={256} h={48} r={16} c="s" /><Box x={292} y={138 + k * 58} w={26} h={26} r={9} c={['a', 'k', 'v'][k]} /><Lines x={318} y={138 + k * 58} ws={[[120, 90, 140][k]]} c="m" /></Act>)}
        <Act k="press"><Box x={470} y={306} w={100} h={32} r={16} c="a" /></Act>
      </Only>
      <Only show={on === 1}>
        <Act k="pop"><Tile x={122} y={200} s={112} icon={Link} /></Act><Wire d="M180 200h116" />{[0, 1].map((k) => <Go key={k} x={190} y={200} dx={90} i={k} />)}
        <rect className="td-slot lit" x="298" y="70" width="210" height="260" rx="32" />
        <Act k="leave"><Paper x={403} y={200}><Lines x={334} y={122} ws={[90, 130, 110, 130, 70]} gap={30} h={11} c="p" /></Paper></Act>
        <Act k="put" y={-240} i={3}><Paper x={403} y={200}><Lines x={334} y={122} ws={[90, 130, 110, 130, 70]} gap={30} h={11} c={['a', 's', 'm', 's', 'm']} /><Act k="pop" i={6}><Tick x={466} y={286} s={1.3} /></Act></Paper></Act>
      </Only>
      <Only show={on === 2}>
        <Box x={300} y={204} w={330} h={330} r={36} /><Tile x={192} y={96} s={72} icon={Wallet} c="s" /><Lines x={246} y={86} ws={[150, 100]} gap={24} h={12} c={['d', 'm']} />
        <Box x={300} y={210} w={282} h={124} r={24} c="s" /><Wire c="ink" d="M184 244h232" /><path className="td-sign" pathLength="1" d="M190 230c22-46 36-52 38-34s-20 48-8 46 26-50 40-48-8 44 6 44 22-42 36-40-6 38 8 38 20-30 32-30 0 26 14 26 22-10 40-16" />
        <Act k="press" i={1}><Box x={300} y={320} w={282} h={56} r={28} c="a" /><Ico as={Fingerprint} x={300} y={320} c="w" s={34} /></Act>
      </Only>
      <Only show={on === 3}>
        <Paper x={196} y={206} w={260} h={300}><Lines x={98} y={96} ws={[110, 190, 160, 0, 130, 196, 150, 0, 90]} gap={28} h={12} c={['a', 's', 'm', 's', 'a', 's', 'm', 's', 'a']} /></Paper>
        <Box x={452} y={206} w={160} h={300} r={36} c="g" /><Act k="drain" f={3.1}><Box x={452} y={304} w={128} h={72} r={24} /></Act><Act k="pop"><Tile x={452} y={122} s={92} icon={GasPump} c="a" ic="w" /></Act>
      </Only>
      <Only show={on === 5}>
        <Paper x={300} y={206} w={420} h={320}><Logo name="Solidity" x={138} y={92} s={52} /><Lines x={186} y={84} ws={[130, 80]} gap={22} h={11} c={['d', 'm']} />
          {[0, 1, 2].map((k) => <g key={k}><Box x={300} y={166 + k * 68} w={376} h={56} r={18} c="s" /><Lines x={134} y={157 + k * 68} ws={[[180, 120], [140, 200], [200, 90]][k]} gap={19} c={['a', 'm']} /><Act k="pop" i={k * 2 + 2}><Tick x={456} y={166 + k * 68} s={1.1} /></Act></g>)}</Paper>
        <Act k="review"><Ico as={MagnifyingGlass} x={400} y={316} s={96} c="d" /></Act>
      </Only>
    </>
  )
}

const Cumulus = ({ c = 'w' }) => <path className={`td-c-${c}`} d="M-90 62a52 52 0 0 1-6-103 72 72 0 0 1 137-20 62 62 0 1 1 27 123z" />
const Cloud = ({ on }) => (
  <>
    <Only show={on === 1}>
      {[0, 1, 2].map((k) => <Box key={k} x={118 + k * 124} y={496 - (k * 78) / 2 - 36} w={112} h={78 + k * 78} r={22} c="g" />)}
    </Only>
    <At to={[[450, 270, 1.7, 0], [430, 150, 1.25], [300, 270, 1, 0], [300, 270, 1, 0], [300, 270, 1, 0], [300, 270, 1, 0]][on]}><Cumulus /></At>
    <Only show={on === 1}><Act k="climb"><Tile x={428} y={160} s={92} icon={Cube} c="a" ic="w" /></Act>{[0, 1, 2].map((k) => <Act key={k} k="pop" i={k * 2 + 1}><Tick x={118 + k * 124} y={460 - k * 78} s={1.1} /></Act>)}</Only>
    <Only show={on === 0}>
      <Win x={174} y={270} w={268} h={400} /><Lines x={66} y={138} ws={[90, 150, 120, 0, 90, 170, 130, 0, 90, 140, 110]} gap={28} h={12} c={['a', 's', 'm', 's', 'a', 's', 'm', 's', 'a', 's', 'm']} />
      {[0, 1, 2].map((k) => <g key={k}><Wire d={`M308 ${134 + k * 136}h62`} /><Go x={312} y={134 + k * 136} dx={46} i={k} /><Act k="put" x={50} i={k * 1.4 + 1}><Box x={462} y={134 + k * 136} w={190} h={120} r={28} /><Ico as={CloudIcon} x={412} y={134 + k * 136} s={52} /><Lines x={452} y={112 + k * 136} ws={[80, 60, 72]} c={['a', 's', 'm']} /></Act></g>)}
    </Only>
    <Only show={on === 2}>
      <Win x={300} y={280} w={500} h={370} />{[0, 1, 2].map((k) => <Box key={k} x={300} y={216 + k * 62} w={440} h={3} r={1} c="s" />)}
      <path className="td-line big" d="M80 340h70l34-60 34 90 34-54h42l30-28 40-118 40 146 30-34h66" /><Act k="watch"><Box x={300} y={286} w={6} h={240} r={3} c="m" /></Act>
      <Act k="ring"><Tile x={470} y={112} s={108} icon={Bell} c="d" ic="w" /></Act><Lines x={90} y={434} ws={[110]} c="m" /><Lines x={246} y={434} ws={[110]} c="m" /><Lines x={402} y={434} ws={[110]} c="m" />
    </Only>
    <Only show={on === 3}>
      {[2, 3, 5, 6, 4, 2].map((n, k) => <g key={k}><Box x={90 + k * 84} y={270} w={72} h={430} r={24} c="g" />{[...Array(n).keys()].map((j) => <Act key={j} k="put" y={-40} i={k * 0.8 + j * 0.5}><Box x={90 + k * 84} y={450 - j * 66} w={56} h={56} r={17} c={n === 6 ? 'a2' : 'w'} /><Box x={90 + k * 84} y={450 - j * 66} w={26} h={8} r={4} c={n === 6 ? 'w' : 'm'} /></Act>)}</g>)}
    </Only>
    <Only show={on === 4}>
      <Box x={300} y={150} w={540} h={96} r={34} c="g" />
      {[Code, ClipboardText, Cube, Rocket].map((I, k) => <g key={k}><Tile x={98 + k * 135} y={150} s={76} icon={I} />
        <Box x={98 + k * 135} y={344} w={118} h={236} r={26} />{[0, 1, 2].map((j) => <g key={j}><Box x={98 + k * 135} y={274 + j * 70} w={96} h={54} r={16} c="s" /><Lines x={62 + k * 135} y={274 + j * 70} ws={[[34, 26, 38][j]]} c="m" /><Act k="pop" i={k * 1.6 + j * 0.5 + 1}><Tick x={122 + k * 135} y={274 + j * 70} s={0.85} /></Act></g>)}</g>)}
      <Act k="release"><Box x={503} y={150} w={92} h={92} r={28} c="ring" /></Act>
    </Only>
    <Only show={on === 5}>
      <Act k="pop"><Tile x={226} y={102} s={104} logo="Docker" /></Act><Act k="pop" i={1}><Tile x={374} y={102} s={104} logo="Kubernetes" /></Act>
      <Box x={300} y={338} w={520} h={310} r={40} c="g" />
      {[...Array(12).keys()].map((k) => { const x = 114 + (k % 4) * 124, y = 248 + Math.floor(k / 4) * 90, c = ['w', 'a2', 'w', 'l2'][(k * 3 + Math.floor(k / 4)) % 4]; return <Act key={k} k={k === 6 ? 'renew' : 'put'} y={-50} i={(k % 4) * 0.4 + (2 - Math.floor(k / 4))}><Box x={x} y={y} w={110} h={74} r={18} c={c} />{[-26, 0, 26].map((d) => <Box key={d} x={x + d} y={y} w={7} h={38} r={3} c={c === 'w' ? 'm' : 'w'} />)}</Act> })}
    </Only>
  </>
)

export default { frontend: Frontend, backend: Backend, mobile: Mobile, ai: Ai, data: Data, web3: Web3, cloud: Cloud }
