import { siReact, siNextdotjs, siVuedotjs, siAngular, siTypescript, siNodedotjs, siPython, siPhp, siLaravel, siDotnet, siOpenjdk, siFlutter, siSwift, siKotlin, siTensorflow, siPytorch, siPostgresql, siMysql, siMongodb, siRedis, siFirebase, siEthereum, siSolidity, siPolygon, siWeb3dotjs, siChainlink, siIpfs, siGooglecloud, siDocker, siKubernetes, siGithubactions, siFigma, siBitcoin, siPolkadot } from 'simple-icons'
import { Boxes } from '../icons.js'

// Brands missing from simple-icons fall back to a neutral glyph.
const brands = {
  'React': siReact, 'Next.js': siNextdotjs, 'Vue.js': siVuedotjs, 'Angular': siAngular, 'TypeScript': siTypescript,
  'Node.js': siNodedotjs, 'Python': siPython, 'PHP': siPhp, 'Laravel': siLaravel, '.NET': siDotnet, 'Java': siOpenjdk,
  'React Native': siReact, 'Flutter': siFlutter, 'Swift': siSwift, 'Kotlin': siKotlin, 'TensorFlow': siTensorflow, 'PyTorch': siPytorch,
  'PostgreSQL': siPostgresql, 'MySQL': siMysql, 'MongoDB': siMongodb, 'Redis': siRedis, 'Firebase': siFirebase,
  'Ethereum': siEthereum, 'Solidity': siSolidity, 'Polygon': siPolygon, 'Web3.js': siWeb3dotjs, 'Chainlink': siChainlink, 'IPFS': siIpfs,
  'Google Cloud': siGooglecloud, 'Docker': siDocker, 'Kubernetes': siKubernetes, 'CI/CD': siGithubactions,
  'Figma': siFigma, 'Bitcoin': siBitcoin, 'Avalanche': null, 'Polkadot': siPolkadot, 'Filecoin': null,
}

// The outline of a brand's logo, for the 3D pictures.
export const iconPath = (name) => brands[name]?.path

const drawn = {
  Avalanche: ['290 210 930 930', <path key="a" d="M538.7 1050.9H392.9C362.3 1050.9 347.2 1050.9 338 1045C328 1038.5 321.9 1027.8 321.2 1016C320.6 1005.1 328.2 991.8 343.3 965.3L703.2 330.9C718.5 304 726.2 290.5 736 285.6C746.5 280.2 759.1 280.2 769.6 285.6C779.4 290.5 787.1 304 802.4 330.9L876.4 460.1C893.3 489.6 901.7 504.3 905.4 519.7C909.4 536.5 909.4 554.2 905.4 571C901.7 586.5 893.4 601.2 876.6 630.5L687.6 964.7C670.4 994.7 662 1009.5 650.3 1020.6C637.6 1032.7 622.3 1041.6 605.5 1046.6C590.2 1050.9 573 1050.9 538.7 1050.9ZM906.8 1050.9H1115.6C1146.4 1050.9 1161.9 1050.9 1171.1 1044.8C1181.1 1038.3 1187.4 1027.4 1187.9 1015.6C1188.5 1005.1 1181.1 992.3 1166.6 967.3L1060.4 785.8C1044.5 758.9 1037.1 746.3 1027.6 741.5C1017.1 736.1 1004.7 736.1 994.2 741.5C984.6 746.5 976.9 759.6 961.5 785.9L857.3 964.9C841.7 991.8 834.1 1005 834.6 1015.8C835.4 1027.6 841.4 1038.5 851.4 1045C860.4 1050.9 875.9 1050.9 906.8 1050.9Z" />],
  Filecoin: ['0 0 24 24', <g key="f"><circle cx="12" cy="12" r="12" /><path fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" d="M16.6 6.2C14.6 4.6 13 5.8 12.5 8.4L11 15.9C10.6 18.4 9.2 19.4 7.4 18M8.6 10.4l7 1.3M8 13.2l7 1.3" /></g>],
}

const extra = { Avalanche: '#E84142', Filecoin: '#0090FF' }

// Brand colours that are too pale for white tiles, in the deeper shade.
const deeper = { React: '#149eca', 'React Native': '#149eca', 'Vue.js': '#2f9e6b', IPFS: '#2a93a0', Flutter: '#02569b' }

// Brand colour, or ink when the brand is all but black.
export function brandColor(name) {
  const hex = deeper[name] || (brands[name] ? `#${brands[name].hex}` : extra[name])
  if (!hex) return undefined
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.3 + g * 0.59 + b * 0.11 < 70 ? '#09143c' : hex
}

// The same for white tiles: colours too pale to see there (React's cyan, Bitcoin's orange) are deepened to 3:1.
export function brandOnWhite(name) {
  const hex = brands[name] ? `#${brands[name].hex}` : extra[name]
  if (!hex) return '#09143c'
  let rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const light = () => { const [r, g, b] = rgb.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return r * 0.2126 + g * 0.7152 + b * 0.0722 }
  if (light() < 0.012) return '#09143c'
  while (light() > 0.295) rgb = rgb.map((v) => v * 0.96)
  return `rgb(${rgb.map(Math.round).join(' ')})`
}

export default function TechIcon({ name, size = 22, brand = false }) {
  const icon = brands[name]
  const style = brand ? { color: brandOnWhite(name) } : undefined
  if (drawn[name]) return <svg width={size} height={size} viewBox={drawn[name][0]} fill="currentColor" aria-hidden="true" style={style}>{drawn[name][1]}</svg>
  if (!icon) return <Boxes size={size} style={style} />
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={style}><path d={icon.path} /></svg>
}
