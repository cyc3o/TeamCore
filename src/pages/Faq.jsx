import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Key, MagnifyingGlass } from '@phosphor-icons/react'
import { Blocks, Building2, CalendarClock, Globe, HandHeart, LayoutGrid, LifeBuoy, MessagesSquare, PenLine, RefreshCw, Rocket, Sparkles, Users, Wallet, Workflow, X } from '../icons.js'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Button } from '../components/ui.jsx'
import { useSeen } from '../components/useSeen.js'
import { Footer } from '../sections/Bottom.jsx'
import { faqPage } from '../pagedata.js'
import Row from './faq/Row.jsx'
import Scene from './faq/Scene.jsx'
import { glide, slide } from './faq/motion.js'
import { holds, terms } from './faq/search.js'
import './faq/faq.css'

// Same order as faqPage.categories: the drawing of the topic, then the icon of each question.
const looks = [
  ['general', [Sparkles, Users, Building2, Globe]],
  ['services', [LayoutGrid, Rocket, RefreshCw, PenLine]],
  ['project', [Workflow, CalendarClock, Wallet, MessagesSquare, HandHeart]],
  ['support', [LifeBuoy, Blocks, Key]],
]
const topicIcons = [Sparkles, LayoutGrid, Workflow, LifeBuoy]
const topics = faqPage.categories
const every = topics.flatMap(([, items], c) => items.map((item, i) => ({ id: `${c}-${i}`, item })))

// What a search leaves on the page, and which of those open by themselves: the only one left,
// and any whose reason for being there is in the answer.
function look(query) {
  const words = terms(query)
  const hits = every.filter(({ item }) => holds(item.join(' '), words))
  return { words, ids: new Set(hits.map((h) => h.id)), open: hits.filter((h) => words.length && (hits.length === 1 || !holds(h.item[0], words))).map((h) => h.id) }
}

export default function Faq() {
  const [at, setAt] = useState(0)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(() => new Set(['0-0']))
  const browsed = useRef(open) // what was open before the search began
  const page = useRef(null)
  const input = useRef(null)
  const seen = useSeen(page, 0, true)
  const { words, ids } = look(query)
  const searching = words.length > 0

  // The last topic is shorter than the panel, so going to it stops where the panel is still whole.
  function land() {
    const last = page.current.querySelector('.fq-group:last-of-type')
    const panel = page.current.querySelector('.fq-side').offsetHeight
    last.style.scrollMarginTop = panel ? `${Math.max(32, panel + 24 - last.offsetHeight)}px` : ''
  }

  // The panel on the left follows the topic being read.
  useEffect(() => {
    const groups = [...page.current.querySelectorAll('.fq-group')]
    const side = page.current.querySelector('.fq-side')
    const read = () => {
      const tops = groups.map((g) => g.getBoundingClientRect())
      const end = side.offsetHeight && tops.at(-1).height && tops.at(-1).bottom <= side.offsetHeight + 32
      setAt(end ? groups.length - 1 : Math.max(0, tops.findLastIndex((r) => r.height && r.top < innerHeight * 0.36)))
    }
    land()
    const view = new IntersectionObserver(read)
    groups.forEach((g) => view.observe(g))
    addEventListener('scroll', read, { passive: true })
    return () => { view.disconnect(); removeEventListener('scroll', read) }
  }, [])

  function search(text) {
    glide(() => {
      const next = look(text)
      if (!searching && next.words.length) browsed.current = open
      flushSync(() => {
        setQuery(text)
        if (next.words.length) setOpen(new Set(next.open))
        else if (searching) setOpen(browsed.current)
      })
      // Results start at the top of the list, wherever the reader had got to.
      const top = page.current.getBoundingClientRect().top + scrollY - 24
      if (next.words.length && scrollY > top) scrollTo({ top, behavior: 'instant' })
    })
  }
  const clear = () => { search(''); input.current.focus({ preventScroll: true }) }

  const flip = (id) => (now) => { const next = new Set(now); if (!next.delete(id)) next.add(id); return next }
  const toggle = (id) => slide(page.current.querySelector(`[data-q="${id}"]`), !open.has(id), () => setOpen(flip(id)))

  const status = ids.size ? `${ids.size} ${ids.size === 1 ? 'Answer' : 'Answers'} Found` : 'No Match Yet'
  const frame = searching || !seen ? 0 : at + 1
  return (
    <>
      <PageTop pic="faq" className="wide" crumb="FAQ" title="Everything You Need to Know Before We Build Together."
        lead="Have questions about working with Ryvont? We've answered some of the most common ones to help you understand our services, process and what to expect when partnering with us." />
      <main>
        <section className="paper block fq-block">
          <div className={`wrap fq-page ${searching ? 'fq-searching' : ''}`} ref={page}>
            <div className="fq-side">
              <h2>Find Your Answer</h2>
              <form className="fq-find" role="search" onSubmit={(e) => { e.preventDefault(); page.current.querySelector('.fq-row:not([hidden]) button')?.focus() }}>
                <MagnifyingGlass size={22} aria-hidden="true" />
                <input ref={input} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" aria-label="Search the questions" placeholder="Try “cost” or “support”"
                  value={query} onChange={(e) => search(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape' && query) { e.preventDefault(); clear() } }} />
                {query && <button type="button" aria-label="Clear the search" onClick={clear}><X size={18} /></button>}
              </form>
              <p className="fq-said" role="status">{searching ? status : ''}</p>
              <div className="fq-stage" aria-hidden="true">
                <div style={{ '--f': frame }}>
                  <div className={`fq-frame fq-dark ${ids.size ? '' : 'fq-lost'}`}><Scene name="search" /><b>{searching ? status : 'Find Your Answer'}</b></div>
                  {looks.map(([name], c) => <div key={name} className={`fq-frame fq-c${c}`}><Scene name={name} /></div>)}
                </div>
              </div>
              <nav aria-label="Question categories" className={`fq-topics fq-c${at}`} style={{ '--at': at }}>
                <ol>{topics.map(([name], c) => {
                  const Icon = topicIcons[c]
                  const on = c === at && !searching
                  return <li key={name} className={`fq-c${c}`}><a href={`#faq-${c}`} className={on ? 'fq-on' : ''} aria-current={on ? 'true' : undefined} onClick={() => { if (searching) search(''); land() }}><i><Icon size={20} /></i>{name}</a></li>
                })}</ol>
              </nav>
            </div>
            <div className="fq-list">
              {topics.map(([name, items], c) => (
                <section key={name} id={`faq-${c}`} className={`fq-group fq-c${c}`} aria-labelledby={`fq-h-${c}`} hidden={!items.some((_, i) => ids.has(`${c}-${i}`))}>
                  <div className="fq-head"><h2 id={`fq-h-${c}`}>{name}</h2><Scene name={looks[c][0]} /></div>
                  {items.map((item, i) => {
                    const id = `${c}-${i}`
                    return <Row key={id} id={id} icon={looks[c][1][i]} item={item} words={words} off={!ids.has(id)} open={open.has(id)} onToggle={() => toggle(id)} onFound={() => setOpen((now) => new Set(now).add(id))} />
                  })}
                </section>
              ))}
              {!ids.size && (
                <div className="fq-none">
                  <div className="fq-frame fq-dark fq-lost" aria-hidden="true"><Scene name="search" /></div>
                  <h2>Nothing Here on “{query.trim()}” Yet</h2>
                  <p>Try a shorter or simpler word, or ask us directly and we'll help you figure it out.</p>
                  <div><button className="btn blue" onClick={clear}>Show All Questions</button><Button variant="outline">Ask Our Team</Button></div>
                </div>
              )}
            </div>
          </div>
        </section>
        <Cta title={'Still Have Questions? Let\'s\u00a0Talk.'} action="Contact our team" second=""
          text="Every project starts with a conversation. Tell us what you're planning, and we'll help you figure out the right next step." />
      </main>
      <Footer />
    </>
  )
}
