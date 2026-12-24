// Words people type that the answers put differently. They only help the search; they are never shown.
const alike = {
  price: ['cost'], pricing: ['cost'], budget: ['cost'], fee: ['cost'], charge: ['cost'], quote: ['cost', 'estimate'],
  timeline: ['schedule'], deadline: ['schedule'], duration: ['schedule'], week: ['months'], time: ['schedule'],
  bug: ['fixes'], maintenance: ['fixes', 'monitoring'], maintain: ['fixes', 'monitoring'], warranty: ['fixes'], help: ['support'],
  ownership: ['own the'], rights: ['own the'], source: ['repository'], location: ['based'], office: ['based'], country: ['based'],
  website: ['web applications', 'web and'], site: ['web applications', 'web and'], blockchain: ['web3'], crypto: ['web3'], upgrade: ['modernis'], redesign: ['modernis'], rebuild: ['modernis', 'rewriting'],
  updates: ['updated'], progress: ['updated'], sector: ['industries'], hospital: ['healthcare'], school: ['education'], shop: ['retail'], bank: ['fintech'],
}
const small = new Set('a an the do does did you your i we us our is are can to of for in on and or how what which who will my me it its with be much there if from'.split(' '))

// Same length as the text, so a place found in one is the same place in the other.
const flat = (text) => text.toLowerCase().replace(/iz/g, 'is')
const stem = (w) => (w.length > 3 ? w.replace(/s$/, '') : w)

// Every word becomes the list of beginnings that would satisfy it.
export function terms(query) {
  const all = flat(query).split(/[^a-z0-9]+/).filter(Boolean)
  const main = all.filter((w) => !small.has(w))
  return (main.length ? main : all).map((w) => {
    const near = w.length < 3 ? [] : Object.keys(alike).filter((k) => k.startsWith(stem(w))).flatMap((k) => alike[k])
    return [stem(w), ...near]
  })
}

const finder = (starts) => new RegExp(`\\b(?:${starts.join('|')})[a-z0-9]*`, 'g')
export const holds = (text, words) => words.every((starts) => finder(starts).test(flat(text)))

// The text cut into pieces: [piece, whether it was searched for].
export function pieces(text, words) {
  const hit = new Uint8Array(text.length)
  for (const starts of words) for (const m of flat(text).matchAll(finder(starts))) hit.fill(1, m.index, m.index + m[0].length)
  const out = []
  for (let i = 0, from = 0; i < text.length; i++) if (i + 1 === text.length || hit[i + 1] !== hit[i]) { out.push([text.slice(from, i + 1), !!hit[i]]); from = i + 1 }
  return out
}
