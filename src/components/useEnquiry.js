import { useState } from 'react'
import { arrived } from './Pulse.jsx'

const failed = 'Could not send. Please try again.'

// Sends an enquiry form and reports how it went; both contact forms share it.
// least keeps the sending state on screen long enough to be seen.
export function useEnquiry(least = 0) {
  const [status, setStatus] = useState({ text: '', kind: '' })
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget, shown = new Promise((r) => setTimeout(r, least))
    setStatus({ text: 'Sending…', kind: 'busy' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json().catch(() => ({}))
      await shown
      if (!res.ok) return setStatus({ text: data.error || failed, kind: 'err' })
      form.reset()
      arrived('contact')
      setStatus({ text: 'Thanks — we’ve got it. We’ll reply within one business day.', kind: 'ok' })
    } catch {
      await shown
      setStatus({ text: failed, kind: 'err' })
    }
  }
  return { status, submit, busy: status.kind === 'busy' }
}
