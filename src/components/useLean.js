import { useEffect } from 'react'
import { still } from './useSeen.js'

// Leans a stage towards the mouse: --px and --py go from -1 to 1, one write per frame, and rest when the mouse does.
export function useLean(ref) {
  useEffect(() => {
    const el = ref.current, area = el.closest('header') || el
    if (still() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const now = [0, 0], goal = [0, 0]
    let frame = 0
    const step = () => {
      let moving = false
      for (const i of [0, 1]) { now[i] += (goal[i] - now[i]) * 0.1; if (Math.abs(goal[i] - now[i]) > 0.002) moving = true }
      el.style.setProperty('--px', now[0].toFixed(3)); el.style.setProperty('--py', now[1].toFixed(3))
      frame = moving ? requestAnimationFrame(step) : 0
    }
    const go = (x, y) => { goal[0] = x; goal[1] = y; frame ||= requestAnimationFrame(step) }
    const move = (e) => { if (e.pointerType === 'mouse') { const b = area.getBoundingClientRect(); go(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1) } }
    const leave = () => go(0, 0)
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave) }
  }, [])
}
