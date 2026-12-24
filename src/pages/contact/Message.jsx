import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Info, PenLine } from '../../icons.js'
import { services } from '../../data.js'
import { useEnquiry } from '../../components/useEnquiry.js'
import Letter from './Letter.jsx'
import Stamp from './Stamp.jsx'
import { next } from './next.js'

// What is still missing, said kindly. The rules are the server's own.
const checks = {
  name: (v) => !v && 'What should we call you?',
  email: (v) => !v ? 'We need an email address to write back to.' : !/^\S+@\S+\.\S+$/.test(v) && 'This address looks unfinished. It should look like you@company.com.',
  details: (v) => !v && 'Tell us a little about your project. A sentence or two is enough.',
}
const problem = (key, words) => (checks[key]?.((words[key] ?? '').trim())) || ''

function Field({ name, label, optional, error, className = '', as: Tag = 'input', ...rest }) {
  return (
    <div className={`co-field ${className}`}>
      <label htmlFor={`co-${name}`}>{label}{optional && <small>Optional</small>}</label>
      <Tag id={`co-${name}`} name={name} aria-invalid={error ? true : undefined} aria-describedby={error ? `co-${name}-error` : undefined} {...rest} />
      {error && <p className="co-error" id={`co-${name}-error`}><Info size={17} />{error}</p>}
    </div>
  )
}

export default function Message() {
  const { status, submit, busy } = useEnquiry()
  const [words, setWords] = useState({})
  const [errors, setErrors] = useState({})
  const [field, setField] = useState('')
  const [again, setAgain] = useState(false) // a new message after one was sent
  const form = useRef(null), done = useRef(null)
  const sent = status.kind === 'ok' && !again
  const failed = status.kind === 'err'

  const read = () => {
    const now = Object.fromEntries(new FormData(form.current))
    setWords(now)
    // A field that was marked is checked again while it is being put right.
    setErrors((old) => Object.fromEntries(Object.keys(old).map((k) => [k, problem(k, now)]).filter(([, e]) => e)))
  }
  const send = (e) => {
    const now = Object.fromEntries(new FormData(form.current))
    const found = Object.fromEntries(Object.keys(checks).map((k) => [k, problem(k, now)]).filter(([, v]) => v))
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first || busy) {
      e.preventDefault()
      if (first) form.current.elements[first].focus()
      return
    }
    setWords(now)
    setField('')
    setAgain(false)
    submit(e)
  }
  const leave = (e) => {
    setField('')
    const { name, value } = e.target
    // Only when moving on to another field: a note appearing under a press on Send would push the button away.
    if (name === 'email' && value.trim() && e.relatedTarget?.name && problem('email', { email: value })) setErrors((old) => ({ ...old, email: problem('email', { email: value }) }))
  }
  const clear = () => {
    form.current.querySelectorAll('[name=interest]').forEach((r) => { r.checked = false })
    form.current.querySelector('[name=interest]').focus()
    read()
  }
  const restart = () => {
    setWords({})
    setAgain(true)
  }

  // The form has just given way to the thank-you (or come back): keep it in view and move focus along.
  const was = useRef(false)
  useLayoutEffect(() => {
    if (was.current === sent) return
    was.current = sent
    const el = sent ? done.current : form.current.elements.name
    el.focus({ preventScroll: true })
    const top = form.current.getBoundingClientRect().top
    if (top < 0 || top > innerHeight * 0.6) scrollTo({ top: top + scrollY - 20, behavior: 'instant' })
  }, [sent])

  return (
    <form className={`co-form ${sent ? 'sent' : ''}`} ref={form} noValidate onSubmit={send} onInput={read} onFocus={(e) => setField(e.target.name ?? '')} onBlur={leave}>
      <div className="co-fields">
        <Field name="name" label="Full Name" required error={errors.name} autoComplete="name" autoCapitalize="words" enterKeyHint="next" placeholder="Your name" />
        <Field name="email" label="Email" type="email" required error={errors.email} autoComplete="email" autoCapitalize="none" spellCheck={false} enterKeyHint="next" placeholder="you@company.com" />
        <Field name="company" label="Company" optional className="co-wide" autoComplete="organization" autoCapitalize="words" enterKeyHint="next" placeholder="Company name" />
        <fieldset className="co-wide">
          <legend>I’m Interested In<small>Optional</small></legend>
          {words.interest && <button type="button" className="co-clear" onClick={clear}>Clear<span className="sr"> chosen service</span></button>}
          <div className="co-picks">
            {services.map(([, name], n) => (
              <label key={name} className="co-pick">
                <input type="radio" name="interest" value={name} />
                <Stamp n={n} /><span>{name}</span><i aria-hidden="true"><Check size={13} weight="bold" /></i>
              </label>
            ))}
          </div>
        </fieldset>
        <Field as="textarea" name="details" label="Tell Us About Your Project" className="co-wide" required error={errors.details} rows="5" maxLength={4000} placeholder="What are you building, and where are you now?" />
      </div>

      <Letter words={words} field={field} phase={sent ? 'sent' : busy ? 'post' : 'write'} />

      <div className="co-end">
        <output aria-live="polite">
          {busy && <span className="sr">{status.text}</span>}
          {failed && <span className="co-failed"><b>Your message did not go through.</b> Nothing is lost: your words are still here. Please try again, or write to <a href="mailto:info@ryvont.com">info@ryvont.com</a>.</span>}
        </output>
        <p>By submitting this form, you agree that we may contact you about your inquiry.</p>
        <button className="btn blue" disabled={busy}>{busy ? 'Sending…' : <>{failed ? 'Try Again' : 'Send Inquiry'} <ArrowRight size={18} /></>}</button>
      </div>

      {sent && (
        <div className="co-sent">
          <h3 ref={done} tabIndex={-1} aria-describedby="co-thanks">Your Letter Is On Its Way.</h3>
          <p id="co-thanks">{status.text}</p>
          <ol>{next.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}</ol>
          <button type="button" className="btn outline" onClick={restart}><PenLine size={18} />Write Another Message</button>
        </div>
      )}
    </form>
  )
}
