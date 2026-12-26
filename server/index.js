import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import applyRoute from './apply.js'
import openStore from './store.js'

const app = express()
const here = (p) => fileURLToPath(new URL(p, import.meta.url))
// What visitors send is kept in this folder, or goes to Telegram (see store.js). DATA_DIR points the folder somewhere else,
// for tests or a disk of its own.
const store = openStore(path.resolve(process.env.DATA_DIR || here('.')))
// Behind a proxy every visitor would look like one address; TRUST_PROXY=1 says that one proxy may name the real one.
if (process.env.VERCEL) app.set('trust proxy', 1)
else if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY)
app.use('/api/apply', applyRoute(store))
app.use(express.json({ limit: '20kb' }))

app.post('/api/contact', async (req, res) => {
  const pick = (k) => String(req.body?.[k] ?? '').trim().slice(0, 4000)
  const entry = { name: pick('name'), email: pick('email'), company: pick('company'), phone: pick('phone'), interest: pick('interest'), details: pick('details') }
  if (!entry.name || !/^\S+@\S+\.\S+$/.test(entry.email) || !entry.details)
    return res.status(400).json({ error: 'Name, a valid email and project details are required.' })
  try {
    await store.saveMessage({ ...entry, at: new Date().toISOString() })
    res.json({ ok: true })
  } catch (e) {
    console.error('Could not save a message:', e.code || e.name)
    res.status(500).json({ error: 'Could not save your message.' })
  }
})

// When the latest messages came in, for the home page: only what kind and when.
app.get('/api/pulse', async (req, res) => {
  res.set('Cache-Control', 'public, max-age=0, s-maxage=30')
  try { res.json({ recent: await store.recent() }) } catch (e) {
    console.error('Could not read the latest arrivals:', e.code || e.name)
    res.set('Cache-Control', 'no-store').status(503).json({ recent: [] })
  }
})

// The product files that npm run downloads collected. A missing file is a 404, never the site's own page.
app.use('/downloads', express.static(here('../downloads'), {
  index: false, redirect: false,
  setHeaders: (res) => res.setHeader('Content-Disposition', 'attachment'),
}))
app.get('/downloads/:product/:file', (req, res) => res.status(404).type('text').send('This file is not available.'))

app.use(express.static(here('../dist')))
// Scripts of an older version are gone: renew.js loads the new one instead. Any other missing file is a 404.
app.use('/assets', (req, res) => {
  res.set('Cache-Control', 'no-store')
  if (req.path.endsWith('.js')) return res.sendFile(here('../dist/renew.js'), { cacheControl: false })
  res.status(404).type('text').send('Not found')
})
// Every other address is a page of the site: hand back the app and let the router decide.
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(here('../dist/index.html')))
if (!process.env.VERCEL) app.listen(process.env.PORT || 3001, () => console.log(`API on http://localhost:${process.env.PORT || 3001}`))
export default app
