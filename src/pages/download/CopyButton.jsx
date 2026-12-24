import { useEffect, useRef, useState } from 'react'
import { Check, Copy, X } from '../../icons.js'
import { copy } from './files.js'

// A copy button that says whether it worked.
export default function CopyButton({ text, children, className = '' }) {
  const [state, setState] = useState('')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const press = async () => {
    setState(await copy(text) ? 'Copied' : 'Could Not Copy')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState(''), 1800)
  }
  const Icon = state === 'Copied' ? Check : state ? X : Copy
  return <button className={`dw-copy ${className}`} onClick={press}><Icon size={18} /><span aria-live="polite">{state || children}</span></button>
}
