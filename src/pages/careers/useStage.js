import { useEffect, useRef } from 'react'
import { still, useSeen } from '../../components/useSeen.js'

// For a drawing at the top of a page: says whether it is on screen, and lets the mouse turn it a little (--tx and --ty, from -0.5 to 0.5).
export function useStage() {
  const ref = useRef(null)
  const seen = useSeen(ref, 0.1)
  useEffect(() => {
    if (still()) return
    const el = ref.current, area = el.closest('.page-top')
    let frame = 0
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = area.getBoundingClientRect()
        el.style.setProperty('--tx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
        el.style.setProperty('--ty', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
      })
    }
    area.addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(frame); area.removeEventListener('pointermove', move) }
  }, [])
  return [ref, seen]
}
