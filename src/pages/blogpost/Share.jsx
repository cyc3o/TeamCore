import { useEffect, useRef, useState } from 'react'
import { siFacebook, siX } from 'simple-icons'

const icon = (i) => <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={i.path} /></svg>

// Browsers only offer the clipboard on secure pages; the old way still works on the rest.
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true } catch {}
  const area = Object.assign(document.createElement('textarea'), { value: text })
  const back = document.activeElement
  area.style.cssText = 'position:fixed;top:0;opacity:0'
  document.body.append(area)
  area.select()
  let done = false
  try { done = document.execCommand('copy') } catch {}
  area.remove()
  back?.focus({ preventScroll: true })
  return done
}

const looks = { idle: '', done: ' bp-did', failed: ' bp-didnt' }
const says = { idle: 'Copy Link', done: 'Link Copied', failed: 'Copy Failed' }

export default function Share({ title }) {
  const [state, setState] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  // The address of the article itself, whichever section is open.
  const link = location.origin + location.pathname
  const url = encodeURIComponent(link)
  const copy = async () => {
    const done = await copyText(link)
    clearTimeout(timer.current)
    setState(done ? 'done' : 'failed')
    timer.current = setTimeout(() => setState('idle'), 2200)
  }
  return (
    <div className="bp-share" role="group" aria-label="Share this article">
      <button className={`bp-copy${looks[state]}`} onClick={copy}>
        {/* Two halves of a chain that lock together once the link is yours. */}
        <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true"><path d="M11 4H7a5 5 0 0 0 0 10h4" /><path d="M15 4h4a5 5 0 0 1 0 10h-4" /><path d="M9 9h8" /></svg>
        <span aria-live="polite" key={state}>{says[state]}</span>
      </button>
      <a href={`https://x.com/intent/post?url=${url}&text=${encodeURIComponent(title)}`} target="_blank" rel="noreferrer" aria-label="Share On X" title="Share On X">{icon(siX)}</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" aria-label="Share On Facebook" title="Share On Facebook">{icon(siFacebook)}</a>
    </div>
  )
}
