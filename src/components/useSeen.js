import { useEffect, useState } from 'react'

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Whether the element is on screen; with once it stays true after the first time.
export function useSeen(ref, threshold = 0.35, once = false) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const view = new IntersectionObserver((entries) => {
      // A fast scroll delivers several entries at once; the last one is current.
      const on = once ? entries.some((e) => e.isIntersecting) : entries.at(-1).isIntersecting
      setSeen(on)
      if (once && on) view.disconnect()
    }, { threshold })
    view.observe(ref.current)
    return () => view.disconnect()
  }, [])
  return seen
}
