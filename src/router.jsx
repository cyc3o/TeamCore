import { useEffect, useState } from 'react'

// A small router: real paths, no dependency. The server sends index.html for every route.
const subs = new Set()
const tell = () => subs.forEach((f) => f(location.pathname))

export function go(to) {
  // The page you are already on: a click still answers, by going back to its top.
  if (to === location.pathname + location.hash) { if (!location.hash) scrollTo({ top: 0, behavior: 'smooth' }); return }
  history.pushState(null, '', to)
  tell()
}

export function useRoute() {
  const [path, set] = useState(() => location.pathname)
  useEffect(() => {
    subs.add(set)
    addEventListener('popstate', () => set(location.pathname))
    return () => subs.delete(set)
  }, [])
  return path
}

// One listener turns every in-site <a href="/..."> into a route change.
export function catchLinks() {
  addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const link = e.target.closest('a')
    if (!link || link.target || link.hasAttribute('download')) return
    const href = link.getAttribute('href')
    if (!href || !href.startsWith('/')) return
    e.preventDefault()
    go(href)
  })
}

// Routes look like '/blog/:slug'; the parts after a colon come back as values.
export function match(pattern, path) {
  const want = pattern.split('/').filter(Boolean)
  const have = path.split('/').filter(Boolean)
  if (want.length !== have.length) return null
  const out = {}
  for (let i = 0; i < want.length; i++) {
    if (want[i].startsWith(':')) out[want[i].slice(1)] = decodeURIComponent(have[i])
    else if (want[i].toLowerCase() !== have[i].toLowerCase()) return null
  }
  return out
}
