import { useEffect, useLayoutEffect, useRef } from 'react'
import { pieces } from './search.js'

const Marked = ({ text, words }) => words.length ? pieces(text, words).map(([piece, hit], i) => hit ? <mark key={i}>{piece}</mark> : piece) : text

// One question. A shut answer is "hidden until found": out of sight and out of the tab order, but the
// browser's own find-in-page still reaches it and opens it.
export default function Row({ id, icon: Icon, item: [question, answer], open, off, words, onToggle, onFound }) {
  const drawer = useRef(null)
  const found = useRef(onFound)
  found.current = onFound
  useLayoutEffect(() => {
    const el = drawer.current
    el.getAnimations({ subtree: true }).forEach((m) => m.cancel())
    el.style.marginBottom = ''
    if (open) el.removeAttribute('hidden')
    else el.setAttribute('hidden', 'until-found')
  }, [open])
  useEffect(() => {
    const el = drawer.current
    const show = () => found.current()
    el.addEventListener('beforematch', show)
    return () => el.removeEventListener('beforematch', show)
  }, [])
  return (
    <article className="fq-row" hidden={off} data-q={id}>
      <h3>
        <button aria-expanded={open} aria-controls={`fq-a-${id}`} onClick={onToggle}>
          <i><Icon size={22} /></i><span><Marked text={question} words={words} /></span><b aria-hidden="true" />
        </button>
      </h3>
      <div className="fq-drawer" id={`fq-a-${id}`} ref={drawer}><div><p><Marked text={answer} words={words} /></p></div></div>
    </article>
  )
}
