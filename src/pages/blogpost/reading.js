import { useEffect, useState } from 'react'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// The article as its real sections: paragraphs without a heading belong to the one before them.
export function sectionsOf(p) {
  const out = []
  for (const [heading, text] of p.body) {
    if (heading || !out.length) out.push({ id: heading ? slug(heading) : 'opening', heading, label: heading || 'Opening', texts: [] })
    out.at(-1).texts.push(text)
  }
  return out
}

// Follows the reader: which part is being read, and how far each one has been, as --p on every [data-part] of the maps.
export function useReading(box, ids) {
  const [now, setNow] = useState(-1)
  const [over, setOver] = useState(false)
  useEffect(() => {
    const parts = ids.map((id) => document.getElementById(id))
    const marks = ids.map((_, i) => [...box.current.querySelectorAll(`[data-part="${i}"]`)])
    const last = ids.map(() => -1)
    let frame = 0
    const read = () => {
      frame = 0
      if (!box.current) return // the article may have just been left
      const line = innerHeight * 0.55
      const spots = parts.map((el) => el.getBoundingClientRect())
      spots.forEach((r, i) => {
        const p = Math.round(Math.min(1, Math.max(0, (line - r.top) / r.height)) * 200) / 200
        if (p !== last[i]) { last[i] = p; marks[i].forEach((m) => m.style.setProperty('--p', p)) }
      })
      setNow(spots.findLastIndex((r) => r.top <= line))
      setOver(box.current.getBoundingClientRect().bottom < innerHeight)
    }
    const ask = () => { frame ||= requestAnimationFrame(read) }
    read()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', ask); removeEventListener('resize', ask) }
  }, [])
  return { now, over }
}
