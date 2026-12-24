import { useEffect, useState } from 'react'
import { AppleLogo, LinuxLogo, WindowsLogo } from '../icons.js'

export const systems = [['windows', 'Windows'], ['macos', 'macOS'], ['linux', 'Linux']]
const marks = { windows: WindowsLogo, macos: AppleLogo, linux: LinuxLogo }

export function PlatformMark({ id, label, size = 24 }) {
  const Icon = marks[id]
  return <Icon size={size} {...(label && { role: 'img', 'aria-label': label, 'aria-hidden': false })} />
}

// The visitor's own system, or null on a phone, which none of the products run on.
export function useSystem() {
  const [system, setSystem] = useState(null)
  useEffect(() => {
    const ua = navigator.userAgent
    if (/Android|iPhone|iPad/i.test(ua)) return
    setSystem(/Win/i.test(ua) ? 'windows' : /Mac/i.test(ua) ? 'macos' : /Linux|X11/i.test(ua) ? 'linux' : null)
  }, [])
  return system
}
