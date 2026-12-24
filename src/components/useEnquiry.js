import { useState } from 'react'

const failed = 'Could not send. Please try again.'

// Sends an enquiry form and reports how it went; both contact forms share it.
export function useEnquiry() {
  const [status, setStatus] = useState({ text: '', kind: '' })
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ text: 'Sending…', kind: 'busy' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) return setStatus({ text: data.error || failed, kind: 'err' })
      form.reset()
      setStatus({ text: 'Thanks — we’ve got it. We’ll reply within one business day.', kind: 'ok' })
    } catch {
      setStatus({ text: failed, kind: 'err' })
    }
  }
  return { status, submit, busy: status.kind === 'busy' }
}
