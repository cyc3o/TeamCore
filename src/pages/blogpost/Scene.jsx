// The central idea of every article as a small scene. Each is drawn as it ends; the movement only leads up to that.
const Person = ({ className }) => <g className={className}><circle cy="-15" r="13" /><path d="M-25 27v-4a21 21 0 0 1 21-21h8a21 21 0 0 1 21 21v4z" /></g>
const at = (x, y) => ({ transform: `translate(${x} ${y})` })
const k = (n) => ({ '--k': n })

const scenes = {
  // Enough structure for the next stage: a floor lands, and the building gives a little instead of cracking.
  'mvp-to-scalable-product': ['#4971ff', '#2443c4', '#dbe4ff', <>
    <path className="bps-ground" d="M-600 214H960" />
    {[0, 1, 2].map((n) => (
      <g key={n} className="bp-floor" style={k(n + 1)}>
        <rect className={n ? 'bps-soft' : 'bps-full'} x="100" y={174 - n * 42} width="160" height="38" rx="9" />
        {[0, 1, 2, 3].map((w) => <rect key={w} className="bps-hole" x={116 + w * 34} y={185 - n * 42} width="22" height="16" rx="4" />)}
      </g>
    ))}
    <g className="bp-floor" style={k(4)}><g className="bp-land"><rect className="bps-hue" x="100" y="48" width="160" height="38" rx="9" />{[0, 1, 2, 3].map((w) => <rect key={w} className="bps-hole" x={116 + w * 34} y="59" width="22" height="16" rx="4" />)}</g></g>
    <g className="bp-ghost"><rect className="bps-dash" x="101" y="7" width="158" height="36" rx="9" /></g>
  </>],
  // The wait is lifted out from between the work and the person; the person stays.
  'where-ai-creates-real-value': ['#8b6bff', '#5a35d6', '#e6dfff', <>
    <path className="bps-ground" d="M-600 196H960" />
    <g className="bp-wait"><g {...at(180, 48)}><rect className="bps-dash" x="-32" y="-32" width="64" height="64" rx="18" /><path className="bps-line" d="M0-15V0" /><path className="bps-line bp-hand" d="M0 0h11" /></g></g>
    <g className="bp-doc"><g {...at(128, 146)}><rect className="bps-soft" x="-34" y="-44" width="68" height="88" rx="12" /><path className="bps-ink" d="M-18-22h36M-18-6h36M-18 10h22" /></g></g>
    <g className="bp-who"><g {...at(234, 163)}><Person className="bps-hue bp-nod" /></g></g>
  </>],
  // Everything above may be swapped. The plain slab at the bottom does not move.
  'choosing-a-technology-stack': ['#ff7f32', '#2443c4', '#ffe3cc', <>
    <path className="bps-ground" d="M-600 214H960" />
    <rect className="bps-full" x="66" y="146" width="228" height="64" rx="14" /><path className="bps-ink" d="M92 178h176" />
    {[0, 1, 2].map((n) => (
      <g key={n} style={k(n)}>
        <g className="bp-old"><rect className="bps-soft" x={68 + n * 78} y="76" width="68" height="64" rx="14" /></g>
        <g className="bp-swap"><rect className={n === 1 ? 'bps-soft' : 'bps-hue'} x={68 + n * 78} y="76" width="68" height="64" rx="14" /><g {...at(102 + n * 78, 108)}><path className={n === 1 ? 'bps-line' : 'bps-ink'} d={['M-6-10l-10 10 10 10M6-10l10 10-10 10', 'M-14-8h28M-14 8h28M-5-14v28', 'M-13 11V1M0 11v-22M13 11V-4'][n]} /></g></g>
      </g>
    ))}
  </>],
  // Bad news crosses the gap at once, and is met with a nod.
  'strong-product-partnership': ['#f0559f', '#a82a70', '#ffdcec', <>
    <path className="bps-ground" d="M-600 196H960" />
    <g {...at(52, 169)}><Person className="bps-full bp-lean" /></g>
    <g {...at(308, 169)}><Person className="bps-full bp-nod" /></g>
    {[0, 1, 2].map((n) => <path key={n} className="bps-line bp-dash" style={k(n)} d={`M${[96, 82, 104][n]} ${78 + n * 16}h${[62, 88, 50][n]}`} />)}
    <g className="bp-news"><path className="bps-hue" d="M206 58h72a14 14 0 0 1 14 14v44a14 14 0 0 1-14 14h-4v14l-18-14h-50a14 14 0 0 1-14-14V72a14 14 0 0 1 14-14z" /><path className="bps-ink bps-thick" d="M242 76v20M242 109v.5" /></g>
  </>],
  // Nobody stands at the box in the middle, so the work goes round it.
  'design-system-as-a-product': ['#12a594', '#0b6e63', '#cdf3ec', <>
    <path className="bps-route" d="M-600 122H92V38H268V122H960M92 122V206H268V122" />
    <g {...at(180, 122)}><rect className="bps-dark" x="-60" y="-52" width="120" height="104" rx="20" /><g className="bps-dash"><Person className="bp-nobody" /></g></g>
    {[[180, 38], [180, 206], [316, 122]].map(([x, y], n) => <g key={n} className={`bp-round bps-r${n}`}><rect className={n === 1 ? 'bps-full' : 'bps-hue'} x={x - 17} y={y - 17} width="34" height="34" rx="9" /></g>)}
  </>],
  // The lock opens by itself for work on the straight road: safe and quick are the same way.
  'secure-software-without-slowing-down': ['#27ae66', '#1a6b3a', '#d3f3df', <>
    <rect className="bps-road" x="-600" y="120" width="1560" height="52" />
    {[0, 1].map((n) => <g key={n} className="bp-pass" style={k(n)}><g {...at(n ? 60 : 300, 146)}><rect className={n ? 'bps-full' : 'bps-hue'} x="-18" y="-18" width="36" height="36" rx="10" />{!n && <path className="bps-ink" d="M-8 0l6 6 10-11" />}</g></g>)}
    <path className="bps-shackle" d="M150 100V76a30 30 0 0 1 60 0v24" />
    <rect className="bps-full" x="128" y="96" width="104" height="92" rx="22" /><path className="bps-ink bps-thick" d="M180 134v18" />
  </>],
}

// The colours of a scene: its own hue, a deep one for the solid parts and the words, a pale one for the ground.
export const tones = (slug) => ({ '--hue': scenes[slug][0], '--deep': scenes[slug][1], '--tint': scenes[slug][2] })

export default function Scene({ slug, on, wait = 0 }) {
  const art = scenes[slug][3]
  return <div className={on ? 'bp-scene bp-go' : 'bp-scene'} style={{ ...tones(slug), '--wait': `${wait}s` }} aria-hidden="true"><svg viewBox="0 0 360 240">{art}</svg></div>
}
