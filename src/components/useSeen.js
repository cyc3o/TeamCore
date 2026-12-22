import { useEffect, useState } from 'react'

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Whether the element is on screen; with once it stays true after the first time.
export function useSeen(ref, threshold = 0.35, once = false) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const view = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting)
      if (once && e.isIntersecting) view.disconnect()
    }, { threshold })
    view.observe(ref.current)
    return () => view.disconnect()
  }, [])
  return seen
}
