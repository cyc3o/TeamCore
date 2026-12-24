import { useEffect, useState } from 'react'
import { still } from '../../components/useSeen.js'

// Which of n things is having its turn. It moves on by itself while `going`, until someone picks one.
export function useTurns(n, ms, going) {
  const [on, setOn] = useState(0)
  const [picked, setPicked] = useState(false)
  const auto = going && !picked && !still()
  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setOn((on + 1) % n), ms)
    return () => clearTimeout(t)
  }, [on, auto])
  return [on, setOn, setPicked]
}
