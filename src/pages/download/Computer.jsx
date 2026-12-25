import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronRight, Download, X } from '../../icons.js'
import { a } from '../../data.js'
import { PlatformMark, systems } from '../../components/Platforms.jsx'
import { still, useSeen } from '../../components/useSeen.js'
import CopyButton from './CopyButton.jsx'
import { apps, filesFor, link, mb } from './files.js'

const kindOf = (f) => (f.os === 'macos' ? f.chip : f.kind)
const restOf = (f) => (f.os === 'macos' ? f.kind : f.chip)

// One wallpaper per system: hills, ridges and facets.
const Wallpapers = () => (
  <div className="dw-walls" aria-hidden="true">
    <svg className="windows" viewBox="0 0 1200 740" preserveAspectRatio="xMidYMax slice"><path fill="#2f5bf0" d="M0 470C260 330 470 390 690 500s360 80 510-40v280H0z" /><path fill="#1f45cf" d="M0 610c220-110 420-70 620 0s400 40 580-90v220H0z" /></svg>
    <svg className="macos" viewBox="0 0 1200 740" preserveAspectRatio="xMidYMax slice"><path fill="#8d5be0" d="M0 430 190 250l150 150 210-230 230 260 170-170 250 240v240H0z" /><path fill="#5f35b8" d="m0 600 230-190 190 170 240-210 220 220 160-130 160 130v150H0z" /></svg>
    <svg className="linux" viewBox="0 0 1200 740" preserveAspectRatio="xMidYMax slice"><path fill="#ff7f8f" d="M0 0h420L180 420 0 300z" /><path fill="#c65bb0" d="m180 420 240-420 330 360-260 380H0V300z" /><path fill="#ffd07a" d="M1200 740H860l-110-380L1200 90z" /></svg>
  </div>
)

const Glyph = ({ d }) => <i><svg viewBox="0 0 10 10" width="10" height="10"><path d={d} /></svg></i>

// What the machine stands on: a monitor foot, a laptop deck, a two-legged stand.
const Stand = () => (
  <div className="dw-stand" aria-hidden="true">
    <svg className="windows" viewBox="0 0 360 64"><path fill="#b4bfdf" d="M140 0h80l10 50H130z" /><rect x="70" y="48" width="220" height="14" rx="7" fill="#cdd6ef" /></svg>
    <i className="macos" />
    <svg className="linux" viewBox="0 0 360 64"><path fill="none" stroke="#bcc7e6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" d="m64 57 34-54m198 54L262 3" /></svg>
  </div>
)

// All the files of one app for the system, in a sheet that slides up inside the window.
function Sheet({ app, system, onSend, onClose }) {
  const box = useRef(null)
  const files = filesFor(app.slug, system)
  useEffect(() => { box.current.querySelector('.dw-close').focus({ preventScroll: true }) }, [])
  return (
    <div className="dw-sheet" role="dialog" aria-label={`${app.title} files`} ref={box}>
      <figure key={app.slug}><img src={a(`soft-${app.slug}-1000.webp`)} alt="" /></figure>
      <div className="dw-files">
        <header>
          <img src={a(`app-${app.slug}.webp`)} width="44" height="44" alt="" />
          <div><h4>{app.title}</h4><small>Version {app.version} · {files.length} {files.length > 1 ? 'Files' : 'File'}</small></div>
          <button className="dw-close" onClick={onClose} aria-label="Close files"><X size={18} /></button>
        </header>
        <ul key={app.slug + system}>
          {files.map((f, i) => (
            <li key={f.name} style={{ '--i': i }}>
              <a href={link(app.slug, f)} download onClick={() => onSend(app, f, box.current.querySelector('header img'))}>
                <Download size={20} /><span><b>{kindOf(f)}</b><small>{restOf(f)} · .{f.ext}</small></span><em>{mb(f.size)}</em>
              </a>
            </li>
          ))}
        </ul>
        <CopyButton key={system + app.slug} text={files.map((f) => `${f.sha256}  ${f.name}`).join('\n')}>Copy Checksums</CopyButton>
      </div>
    </div>
  )
}

// A computer that turns into the chosen system. Its window lists the apps and its dock holds them.
export default function Computer({ system, onFile }) {
  const root = useRef(null), screen = useRef(null), folder = useRef(null), opener = useRef(null)
  const [open, setOpen] = useState(null)
  const [sent, setSent] = useState(null)
  const seen = useSeen(root, 0.15, true)
  const name = systems.find(([id]) => id === system)[1]

  useEffect(() => {
    if (!sent) return
    const t = setTimeout(() => setSent(null), 4500)
    return () => clearTimeout(t)
  }, [sent])

  // The list cannot take the focus back until the sheet is gone.
  useEffect(() => { if (!open) opener.current?.focus({ preventScroll: true }) }, [open])

  const show = (app) => (e) => {
    if (!open) opener.current = e.currentTarget
    setOpen(app); setSent(null); onFile(filesFor(app.slug, system)[0])
  }
  const close = () => setOpen(null)
  // Inside the window on a computer; on a phone the window is taller than the screen, so it opens at the bottom of the screen instead.
  const phone = open && matchMedia('(max-width:767px)').matches
  const sheet = open && <><div className="dw-shade" onClick={close} /><Sheet app={open} system={system} onSend={(...sent) => send(...sent)} onClose={close} /></>

  // The browser does the downloading and tells us nothing, so the page only shows the file being handed over.
  const send = (app, file, icon) => {
    setSent({ app, file, at: Date.now() }); onFile(file)
    if (still()) return
    const s = screen.current.getBoundingClientRect(), from = icon.getBoundingClientRect(), to = folder.current.getBoundingClientRect()
    const x = to.left + to.width / 2 - from.left - from.width / 2, y = to.top + to.height / 2 - from.top - from.height / 2
    const ghost = document.createElement('span'), img = icon.cloneNode()
    ghost.className = 'dw-ghost'; ghost.setAttribute('aria-hidden', 'true')
    ghost.style.cssText = `left:${from.left - s.left}px;top:${from.top - s.top}px;width:${from.width}px;height:${from.height}px`
    ghost.append(img); screen.current.append(ghost)
    ghost.animate({ transform: ['none', `translateX(${x}px)`] }, { duration: 620, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'forwards' })
    img.animate({ transform: ['none', `translateY(${y * 0.35 - 50}px) scale(.8)`, `translateY(${y}px) scale(.3)`], opacity: [1, 1, 0.2] }, { duration: 620, easing: 'ease-in-out', fill: 'forwards' })
      .onfinish = () => {
        ghost.remove()
        folder.current?.firstElementChild.animate({ transform: ['none', 'scale(1.2) translateY(-5px)', 'scale(.95)', 'none'] }, { duration: 420, easing: 'ease-out' })
      }
  }

  return (
    <div className={`dw-computer is-${system} ${seen ? 'in' : ''}`} ref={root} onKeyDown={(e) => { if (e.key === 'Escape' && open) close() }}>
      <div className="dw-bezel">
        <div className="dw-screen" ref={screen}>
          <Wallpapers />
          <div className="dw-top" aria-hidden="true"><span className="macos"><PlatformMark id="macos" size={16} /><b>Ryvont</b></span><span className="linux"><PlatformMark id="linux" size={16} /><b>Ryvont</b></span></div>
          <div className="dw-window">
            <div className="dw-title">
              <strong key={system}><PlatformMark id={system} size={17} />Ryvont For {name}</strong>
              <span className="dw-ctl" aria-hidden="true"><Glyph d="M1 5h8" /><Glyph d="M1.5 1.5h7v7h-7z" /><Glyph d="m1.5 1.5 7 7m0-7-7 7" /></span>
            </div>
            <ul className="dw-list" inert={!!open}>
              {apps.map((app, i) => {
                const files = filesFor(app.slug, system), main = files[0]
                const all = files.length > 1 ? `All ${files.length} Files` : 'File Details'
                const done = sent?.file === main
                return (
                  <li key={app.slug} style={{ '--i': i }}>
                    <img className="dw-icon" src={a(`app-${app.slug}.webp`)} width="64" height="64" alt="" />
                    <div className="dw-name">
                      <h3><a href={`/products/${app.slug}`}>{app.title}</a></h3>
                      <p>{app.line}</p>
                      <small>Version {app.version}<b className={app.status === 'Alpha' ? 'alpha' : ''}>{app.status}</b></small>
                    </div>
                    <p className="dw-kind" key={system}><b>{kindOf(main)}</b><small>{restOf(main)} · .{main.ext} · {mb(main.size)}</small></p>
                    <a className={`dw-get ${done ? 'done' : ''}`} href={link(app.slug, main)} download aria-label={`Download ${app.title} for ${name}`}
                      onClick={(e) => send(app, main, e.currentTarget.parentElement.querySelector('.dw-icon'))}>
                      {done ? <Check size={18} /> : <Download size={18} />}{done ? 'Sent To Browser' : 'Download'}
                    </a>
                    <button className="dw-more" aria-haspopup="dialog" onClick={show(app)} aria-label={`${all}, ${app.title}`}><span>{all}</span><ChevronRight size={16} /></button>
                  </li>
                )
              })}
            </ul>
            {!phone && sheet}
          </div>
          <div className="dw-plates" aria-hidden="true"><i className="windows" /><i className="macos" /><i className="linux" /></div>
          <div className="dw-dock">
            <span className="dw-start" aria-hidden="true"><PlatformMark id="windows" size={26} /></span>
            {apps.map((app, i) => (
              <button key={app.slug} style={{ '--i': i }} className={open === app ? 'on' : ''} onClick={show(app)} aria-label={`Show ${app.title} files`}><img src={a(`app-${app.slug}.webp`)} width="48" height="48" alt="" /></button>
            ))}
            <span className="dw-folder" style={{ '--i': 5 }} ref={folder} aria-hidden="true">
              <svg viewBox="0 0 48 48"><path fill="#2f6be8" d="M5 13a5 5 0 0 1 5-5h9l5 5h14a5 5 0 0 1 5 5v18H5z" /><rect x="4" y="17" width="40" height="24" rx="5" fill="#7eb2ff" /><path fill="none" stroke="#173f9c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M24 22v12m-5-5 5 5 5-5" /></svg>
            </span>
          </div>
        </div>
      </div>
      {phone && createPortal(sheet, root.current)}
      <Stand />
      <div className="dw-note" role="status">
        {sent && <div key={sent.at}><img src={a(`app-${sent.app.slug}.webp`)} width="44" height="44" alt="" /><p><b>{sent.app.title} Is With Your Browser</b><span>Look for {sent.file.name} in its downloads.</span></p></div>}
      </div>
    </div>
  )
}
