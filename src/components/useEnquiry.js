import { useState } from 'react'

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
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      form.reset()
      setStatus({ text: 'Thanks — we’ve got it. We’ll reply within one business day.', kind: 'ok' })
    } catch (err) {
      setStatus({ text: err.message || 'Could not send. Please try again.', kind: 'err' })
    }
  }
  return { status, submit, busy: status.kind === 'busy' }
}
