import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import LineNav from '../components/LineNav.jsx'
import WhyGlyph from '../components/WhyGlyph.jsx'
import { a, services, slug, work, why } from '../data.js'
import { Button, Eyebrow, Head } from '../components/ui.jsx'
import { useSeen } from '../components/useSeen.js'

const logoRows = [
  ['agency', 'company', 'enterprise', 'startup', 'venture'],
  ['startup', 'enterprise', 'venture', 'agency', 'company'],
]

export function Partners() {
  const row = useRef(null)
  const seen = useSeen(row, 0)
  return (
  <section className="paper partners">
    <div className="wrap split">
      <div><Eyebrow>Your technology partner</Eyebrow><h2>More than a software provider. A partner in your digital growth.</h2></div>
      <div className={seen ? 'marquee' : 'marquee away'} ref={row}>
        {logoRows.map((names, r) => (
          <div key={r}>
            {/* The row is repeated so the loop has no gap; only the first copy is read out. */}
            {[...names, ...names, ...names, ...names].map((n, i) => (
              <span key={i} aria-hidden={i >= names.length}><img src={a(`${n}-icon.svg`)} alt="" /><img className="word" src={a(`${n}-word.svg`)} alt={n} /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
  )
}

export const Services = ({ eyebrow = 'WHAT WE DO', title = <>From first thought<br />to full scale.</>, children = 'We bring strategy, design, and technology under one roof—so your product gets to market faster, stronger, and ready to grow.' }) => (
  <section className="paper block" id="services">
    <div className="wrap">
      <Head eyebrow={eyebrow} title={title}>{children}</Head>
      <div className="grid-services">
        {services.map(([icon, title, text, link]) => (
          <article key={title}>
            <div className="icon">
              {icon === 'hex' ? <img src={a('hexagon.svg')} alt="" /> : <i className={icon} />}
            </div>
            <h3>{title}</h3><p>{text}</p>
            <a className="more" href={`/services/${slug(title)}`}>{link || title}<img src={a('arrow-blue.svg')} width="20" height="20" alt="" /></a>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export function Work() {
  // pos counts on without end so the slider loops; the card at pos is always in the middle
  const [pos, setPos] = useState(0)
  const productAt = (k) => ((k % work.length) + work.length) % work.length
  const active = productAt(pos)
  const drag = useRef(null)
  const wheeled = useRef(0)
  const rail = useRef(null)
  const dialog = useRef(null)
  const progress = useRef(null)
  const [seen, setSeen] = useState(false)
  const [demo, setDemo] = useState(null)
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 })
    watch.observe(rail.current)
    return () => watch.disconnect()
  }, [])
  useEffect(() => { if (demo) dialog.current.showModal() }, [demo])
  const go = (step) => setPos((k) => k + step)
  const onUp = (e) => {
    if (!drag.current) return
    const moved = e.clientX - drag.current.x
    drag.current = { moved }
    if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1)
  }
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) < 20 || Math.abs(e.deltaX) < Math.abs(e.deltaY) || e.timeStamp - wheeled.current < 500) return
    wheeled.current = e.timeStamp
    go(e.deltaX > 0 ? 1 : -1)
  }
  return (
    <section className="dark glow block">
      <div className="wrap">
        <Head eyebrow="SELECTED WORK" title={<>Things We’re Building For<br />Ourselves.</>}>
          Software Ryvont Builds In The Open. Some Of It You Can Use Today, And Some Is Still Taking Shape.
        </Head>
      </div>
      <div className="rail work" ref={rail} role="group" aria-label="Products" tabIndex={0} onWheel={onWheel}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: 0 } }}
        onPointerUp={onUp} onPointerLeave={onUp} onPointerCancel={() => { drag.current = null }}>
        <div className="track">
          {[-3, -2, -1, 0, 1, 2, 3].map((d) => {
            const item = work[productAt(pos + d)]
            return (
              <ProductCard key={pos + d} item={item} offset={d} on={d === 0} seen={seen && !demo}
                dragged={() => Math.abs(drag.current?.moved || 0) >= 8} onProgress={(p) => progress.current?.(p)} onOpen={() => setPos(pos + d)} onDemo={() => setDemo(item)} />
            )
          })}
        </div>
      </div>
      <LineNav pos={pos} active={active} count={work.length} progress={progress} go={go} />
      <dialog className="demo" ref={dialog} aria-label={demo ? `${demo.title} demo` : undefined} onClose={() => setDemo(null)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        {demo && (
          <div>
            <header><h3>{demo.title}</h3><button aria-label="Close demo" onClick={() => dialog.current.close()}><X size={20} /></button></header>
            <video src={a(`demo-${demo.slug}.mp4`)} controls autoPlay muted loop playsInline />
          </div>
        )}
      </dialog>
    </section>
  )
}

export function Why() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true) // cards advance on their own until the visitor takes over
  const [seen, setSeen] = useState(false)
  const [moving, setMoving] = useState(false)
  const box = useRef(null)
  const startX = useRef(null)
  const show = (n) => setActive((n + why.length) % why.length)
  const go = (n, e) => {
    setAuto(false)
    show(n)
    // Keyboard users: the pressed button goes away, so move focus into the opened card.
    if (e?.detail === 0) requestAnimationFrame(() => box.current?.querySelector('.on .arrows button:last-child')?.focus({ preventScroll: true }))
  }
  const onUp = (e) => {
    const moved = startX.current === null ? 0 : e.clientX - startX.current
    startX.current = null
    if (Math.abs(moved) > 50) go(active + (moved < 0 ? 1 : -1))
  }
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 })
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [])
  // The cards take --t to slide across; the little drawings hold still meanwhile, so nothing competes for frames.
  useEffect(() => {
    setMoving(true)
    const done = setTimeout(() => setMoving(false), 950)
    return () => clearTimeout(done)
  }, [active])
  return (
    <section className="cream block" id="why">
      <div className="wrap">
        <div className="head">
          <div><Eyebrow>Why Ryvont</Eyebrow><h2>Visionary Minds<br />Significant Influence.</h2></div>
          <div className="aside">
            <p className="lead">We Built Ryvont To Be The Partner We Always Wanted To Work With: Senior, Direct, Fast, And Deeply Invested.</p>
            <Button variant="outline" icon="why-arrow.svg">Meet The Studio</Button>
          </div>
        </div>
        <div className="why-box"><div className={`accordion ${auto ? 'auto' : ''} ${seen ? 'seen' : ''} ${moving ? 'moving' : ''}`} ref={box}
          onPointerDown={(e) => { startX.current = e.clientX }} onPointerUp={onUp} onPointerCancel={() => { startX.current = null }}>
          {why.map(([img, title, text], i) => {
            const on = i === active
            return (
              <article key={title} className={`${on ? 'on' : ''} ${i === 0 ? 'why-first' : ''}`} style={{ '--i': i, '--after': i > active ? 1 : 0 }}>
                <div className="slide"><div className="face">
                {/* The blur is a ready-made picture that fades out; blurring live made the cards stutter. */}
                <div className="photo"><img src={a(img)} alt="" decoding="async" draggable="false" /><img className="haze" src={a(img.replace('.webp', '-blur.webp'))} alt="" draggable="false" /></div>
                <div className="frost" aria-hidden="true" />
                <button className="closed" inert={!!on} onClick={(e) => go(i, e)}><i><ArrowRight size={20} /></i><WhyGlyph n={i} /><span className="title">{title}</span></button>
                <div className="open" inert={!on}>
                  <div className="arrows">
                    <button onClick={() => go(i - 1)} aria-label="Previous"><ArrowLeft size={20} /></button>
                    <button onClick={() => go(i + 1)} aria-label="Next"><ArrowRight size={20} /></button>
                  </div>
                  <div className="caption">
                    <h3>{title}</h3><p>{text}</p>
                    <div className="dots" aria-hidden="true">
                      {why.map((_, d) => <i key={d} className={d === active ? 'now' : ''} onAnimationEnd={() => on && show(i + 1)} />)}
                    </div>
                  </div>
                </div>
                </div></div>
              </article>
            )
          })}
        </div></div>
      </div>
    </section>
  )
}
