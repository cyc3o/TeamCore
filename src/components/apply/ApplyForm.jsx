import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Check, FileText } from '../../icons.js'
import { arrived } from '../Pulse.jsx'
import { still } from '../useSeen.js'
import Folder from './Folder.jsx'
import { LIMITS, MAX_FILE, checkFields, checkFile } from './rules.js'
import { sendApplication } from './send.js'
import './apply.css'

const order = ['name', 'email', 'phone', 'link', 'resume', 'note']
const empty = { name: '', email: '', phone: '', link: '', note: '' }
const weight = (n) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`)
const holdsFile = (e) => [...(e.dataTransfer?.types || [])].includes('Files')

export default function ApplyForm({ role, ticked, mail }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [file, setFile] = useState(null) // { name, size, bytes }
  const [over, setOver] = useState(false) // a file is held above the card
  const [state, setState] = useState('open') // open, sending, sent (the folder closes), thanks
  const [sent, setSent] = useState(0)
  const [problem, setProblem] = useState('')
  const card = useRef(null), picker = useRef(null), button = useRef(null), thanks = useRef(null)
  const sending = useRef(null), turn = useRef(0), timer = useRef(0)
  const busy = state === 'sending' || state === 'sent'

  useEffect(() => () => { sending.current?.stop(); clearTimeout(timer.current) }, [])
  // A file dropped beside the card would open in place of the page and take the answers with it.
  useEffect(() => {
    const hold = (e) => { if (holdsFile(e)) { e.preventDefault(); if (!card.current?.contains(e.target)) e.dataTransfer.dropEffect = 'none' } }
    addEventListener('dragover', hold); addEventListener('drop', hold)
    return () => { removeEventListener('dragover', hold); removeEventListener('drop', hold) }
  }, [])
  // The card gets shorter here, so it is brought back into view before anything is painted.
  useLayoutEffect(() => {
    if (state !== 'thanks') return
    thanks.current.focus({ preventScroll: true })
    const top = card.current.getBoundingClientRect().top
    if (top < 0 || top > innerHeight / 2) card.current.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [state])

  const set = (key, value) => { setValues((v) => ({ ...v, [key]: value })); setErrors((x) => ({ ...x, [key]: '' })) }
  const look = (key) => { if (values[key].trim()) setErrors((x) => ({ ...x, [key]: checkFields(values).errors[key] || '' })) }
  const toFirst = (wrong) => { const key = order.find((k) => wrong[k]); if (key) document.getElementById(`ap-${key}`)?.focus() }

  // The file is read once and kept, so moving or changing it on the disk later cannot break the sending.
  async function take(list) {
    if (busy || !list?.length) return
    const mine = ++turn.current
    let wrong = list.length > 1 ? 'Please choose one file only.' : '', next = null
    if (!wrong) {
      const f = list[0]
      try {
        const bytes = f.size > MAX_FILE ? null : await f.arrayBuffer()
        wrong = checkFile(f.size, new Uint8Array(bytes || 0))
        if (!wrong) next = { name: f.name, size: f.size, bytes }
      } catch { wrong = 'This file could not be read. Please choose it again.' }
    }
    if (mine !== turn.current || !card.current) return
    if (next) setFile(next)
    setErrors((x) => ({ ...x, resume: wrong }))
  }
  const remove = () => { turn.current++; setFile(null); setErrors((x) => ({ ...x, resume: '' })); document.getElementById('ap-resume').focus() }

  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const found = checkFields(values), wrong = found.errors
    if (!file) wrong.resume = 'Please add your résumé as a PDF.'
    setErrors(wrong); setProblem('')
    if (Object.keys(wrong).length) return toFirst(wrong)
    setSent(0); setState('sending')
    button.current.focus({ preventScroll: true })
    card.current.querySelector('.ap-stay').scrollIntoView({ block: 'nearest', behavior: still() ? 'instant' : 'smooth' })
    sending.current = sendApplication({ role: role.slug, ...found.values, ticked }, file.bytes, setSent)
    const answer = await sending.current.done
    sending.current = null
    if (answer.ok) {
      setSent(1); setState('sent'); arrived('apply')
      timer.current = setTimeout(() => setState('thanks'), still() ? 0 : 2100)
      return
    }
    setSent(0); setState('open'); setProblem(answer.error)
    if (answer.errors) { setErrors(answer.errors); toFirst(answer.errors) }
  }

  const field = (key, label, more = {}) => {
    const { area, hint, ...rest } = more, Tag = area ? 'textarea' : 'input', id = `ap-${key}`
    return (
      <div className={`ap-field${area ? ' wide' : ''}`}>
        <label htmlFor={id}>{label}{rest.required ? '' : <span> (Optional)</span>}</label>
        <Tag id={id} name={key} value={values[key]} maxLength={LIMITS[key]} aria-invalid={!!errors[key]} aria-describedby={`${id}-more`} onChange={(e) => set(key, e.target.value)} onBlur={() => look(key)} {...rest} />
        <small id={`${id}-more`} className={errors[key] ? 'bad' : ''}>{errors[key] || hint}</small>
      </div>
    )
  }

  const percent = Math.round(sent * 100)
  const word = state === 'sending' ? (percent < 100 ? `Sending ${percent}%` : 'Waiting for Confirmation') : busy || state === 'thanks' ? 'Application Sent' : problem ? 'Not Sent Yet' : 'Your Application'
  const first = values.name.trim().split(/\s+/)[0]
  return (
    <div className={`ap-card ${state}${over ? ' over' : ''}`} ref={card}
      onDragOver={(e) => { if (holdsFile(e) && state === 'open') { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; setOver(true) } }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false) }}
      onDrop={(e) => { if (holdsFile(e)) { e.preventDefault(); setOver(false); take(e.dataTransfer.files) } }}>
      <div className="ap-side">
        <div className="ap-stay">
          <Folder name={values.name.trim()} role={role.title} ticked={ticked.length} resume={file} note={values.note.trim()} sent={sent} open={over} shut={state === 'sent' || state === 'thanks'} />
          <p className="ap-word">{word}</p>
          <div className={state === 'sending' ? 'ap-line on' : 'ap-line'} {...(state === 'sending' ? { role: 'progressbar', 'aria-label': 'Sending your application', 'aria-valuenow': percent, 'aria-valuemin': 0, 'aria-valuemax': 100 } : {})}><i style={{ transform: `scaleX(${sent})` }} /></div>
        </div>
      </div>

      {state === 'thanks' ? (
        <div className="ap-thanks">
          <h3 ref={thanks} tabIndex={-1}>Thank You, {first}</h3>
          <p>Your application for {role.title} is with the Ryvont team. This is what we received:</p>
          <dl>
            <div><dt>Name</dt><dd>{values.name.trim()}</dd></div>
            <div><dt>Email</dt><dd>{values.email.trim()}</dd></div>
            <div><dt>Résumé</dt><dd>{file.name}</dd></div>
            {ticked.length > 0 && <div><dt>What Sounds Like You</dt><dd>{ticked.length} {ticked.length === 1 ? 'Line' : 'Lines'}</dd></div>}
          </dl>
          <a className="ap-link" href="#roles">Explore Other Roles <ArrowRight size={17} /></a>
        </div>
      ) : (
        <form onSubmit={submit} noValidate aria-label={`Apply for ${role.title}`}>
          <div className="ap-fields" inert={busy}>
            {field('name', 'Full Name', { required: true, autoComplete: 'name' })}
            {field('email', 'Email', { required: true, type: 'email', autoComplete: 'email' })}
            {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
            {field('link', 'Portfolio or GitHub Link', { type: 'url', inputMode: 'url', autoComplete: 'url' })}

            <div className="ap-field wide">
              <span className="ap-label" id="ap-resume-label">Résumé</span>
              <div className={`ap-drop${file ? ' full' : ''}${errors.resume ? ' wrong' : ''}`} onClick={(e) => { if (!e.target.closest('button')) picker.current.click() }}>
                <FileText size={28} aria-hidden="true" />
                <p id="ap-resume-file">{file ? <><b>{file.name}</b><span>{weight(file.size)}</span></> : <><b>{over ? 'Let Go to Add It' : 'Add Your PDF'}</b><span>Up to 4 MB<i>, dropped here or chosen</i></span></>}</p>
                <button type="button" id="ap-resume" aria-labelledby="ap-resume-label ap-resume" aria-describedby="ap-resume-file ap-resume-more" onClick={() => picker.current.click()}>{file ? 'Replace' : 'Choose a File'}</button>
                {file && <button type="button" onClick={remove}>Remove<span className="sr"> Résumé</span></button>}
                <input ref={picker} type="file" accept="application/pdf,.pdf" hidden onChange={(e) => { const list = [...e.target.files]; e.target.value = ''; take(list) }} />
              </div>
              <small id="ap-resume-more" className={errors.resume ? 'bad' : ''}>{errors.resume}</small>
            </div>

            {field('note', 'A Short Note', { required: true, area: true, rows: 4, hint: 'A few lines on your contribution are enough.' })}

            <div className="ap-lines">
              <h3>What Sounds Like You</h3>
              {ticked.length ? <><ul>{ticked.map((t) => <li key={t}><Check size={15} weight="bold" aria-hidden="true" />{t}</li>)}</ul><a className="ap-link" href="#fit">Change the Lines</a></>
                : <p>Tick the lines that fit under <a href="#fit">Is It for You?</a> and they travel with your application.</p>}
            </div>
          </div>
          <div className="ap-end">
            {problem && <p className="ap-problem">{problem} <a href={mail}>Apply by Email</a></p>}
            <button className="btn blue" ref={button} aria-disabled={busy}>{state === 'sending' ? 'Sending…' : state === 'sent' ? 'Sent' : problem ? 'Try Again' : 'Send Application'}{!busy && <ArrowRight size={18} aria-hidden="true" />}</button>
            <small>Your details and résumé go to the Ryvont team. To have them removed later, write to <a href="mailto:info@ryvont.com">info@ryvont.com</a>.</small>
          </div>
        </form>
      )}
      {/* Said once per change, not once per percent. */}
      <p className="sr" role="status">{state === 'sending' ? 'Sending your application.' : state === 'sent' ? 'Your application was sent.' : ''}</p>
      <p className="sr" role="alert">{state === 'open' ? problem || errors.resume || '' : ''}</p>
    </div>
  )
}
