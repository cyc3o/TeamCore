import { Suspense, lazy, useEffect } from 'react'
import { match, useRoute } from './router.jsx'
import Home from './Home.jsx'

const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Legal = lazy(() => import('./pages/Legal.jsx'))

// Home ships with the first load; every other page arrives only when it is asked for.
// One page for both addresses, so moving between technologies only changes the picture and the words.
const TechDetail = lazy(() => import('./pages/TechDetail.jsx'))
const pages = [
  ['/about', lazy(() => import('./pages/About.jsx'))],
  ['/services', lazy(() => import('./pages/Services.jsx'))],
  ['/services/:slug', lazy(() => import('./pages/ServiceDetail.jsx'))],
  ['/technologies', lazy(() => import('./pages/Technologies.jsx'))],
  ['/technologies/:slug', TechDetail],
  ['/technologies/:slug/:tool', TechDetail],
  ['/industries', lazy(() => import('./pages/Industries.jsx'))],
  ['/industries/:slug', lazy(() => import('./pages/IndustryDetail.jsx'))],
  ['/products', lazy(() => import('./pages/Products.jsx'))],
  ['/products/:slug', lazy(() => import('./pages/ProductDetail.jsx'))],
  ['/downloads', lazy(() => import('./pages/Downloads.jsx'))],
  ['/blog', lazy(() => import('./pages/Blog.jsx'))],
  ['/blog/:slug', lazy(() => import('./pages/BlogPost.jsx'))],
  ['/faq', lazy(() => import('./pages/Faq.jsx'))],
  ['/contact', lazy(() => import('./pages/Contact.jsx'))],
  ['/careers', lazy(() => import('./pages/Careers.jsx'))],
  ['/careers/:slug', lazy(() => import('./pages/RoleDetail.jsx'))],
]

export default function App() {
  const path = useRoute()
  useEffect(() => { if (path === '/') document.title = 'Ryvont — We Build Software That Earns Its Place' }, [path])
  // A link to a section waits for its page to arrive, then goes to it.
  useEffect(() => {
    if (!location.hash) { scrollTo({ top: 0 }); return }
    let tries = 0
    const t = setInterval(() => {
      const spot = document.getElementById(location.hash.slice(1))
      if (spot) spot.scrollIntoView({ behavior: 'instant' })
      if (spot || ++tries > 40) clearInterval(t)
    }, 50)
    return () => clearInterval(t)
  }, [path])

  if (match('/', path)) return <Home />
  const wait = <div className="page-wait" />
  for (const [pattern, Page] of pages) {
    const params = match(pattern, path)
    if (params) return <Suspense fallback={wait}><Page {...params} /></Suspense>
  }
  for (const kind of ['privacy', 'terms']) {
    if (match(`/${kind}`, path)) return <Suspense fallback={wait}><Legal kind={kind} /></Suspense>
  }
  return <Suspense fallback={wait}><NotFound /></Suspense>
}
