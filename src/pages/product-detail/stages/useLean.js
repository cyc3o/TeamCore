import { useEffect } from 'react'
import { still } from '../../../components/useSeen.js'

// Leans a stage toward the mouse: --px and --py go from -1 to 1 across the page's top, at most once a frame.
export function useLean(ref) {
  useEffect(() => {
    const el = ref.current, area = el.closest('.ph') || el
    if (still()) return
    let frame = 0, x = 0, y = 0
    const set = () => { frame = 0; el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)) }
    const ask = () => { frame ||= requestAnimationFrame(set) }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const b = area.getBoundingClientRect()
      x = ((e.clientX - b.left) / b.width) * 2 - 1; y = ((e.clientY - b.top) / b.height) * 2 - 1; ask()
    }
    const leave = () => { x = y = 0; ask() }
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave) }
  }, [])
}
