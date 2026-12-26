import express from 'express'
import { appendFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import applyRoute from './apply.js'

const app = express()
const here = (p) => fileURLToPath(new URL(p, import.meta.url))
// What visitors send is kept here. DATA_DIR points it somewhere else, for tests or a disk of its own.
const data = path.resolve(process.env.DATA_DIR || here('.'))
// Behind a proxy every visitor would look like one address; TRUST_PROXY=1 says that one proxy may name the real one.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY)
app.use('/api/apply', applyRoute(data))
app.use(express.json({ limit: '20kb' }))

// Enquiries are appended to inbox.jsonl in the data folder. Swap for email or a database before going live.
app.post('/api/contact', async (req, res) => {
  const pick = (k) => String(req.body?.[k] ?? '').trim().slice(0, 4000)
  const entry = { name: pick('name'), email: pick('email'), company: pick('company'), phone: pick('phone'), interest: pick('interest'), details: pick('details') }
  if (!entry.name || !/^\S+@\S+\.\S+$/.test(entry.email) || !entry.details)
    return res.status(400).json({ error: 'Name, a valid email and project details are required.' })
  try {
    await appendFile(path.join(data, 'inbox.jsonl'), JSON.stringify({ ...entry, at: new Date().toISOString() }) + '\n')
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Could not save your message.' })
  }
})

// The product files that npm run downloads collected. A missing file is a 404, never the site's own page.
app.use('/downloads', express.static(here('../downloads'), {
  index: false, redirect: false,
  setHeaders: (res) => res.setHeader('Content-Disposition', 'attachment'),
}))
app.get('/downloads/:product/:file', (req, res) => res.status(404).type('text').send('This file is not available.'))

app.use(express.static(here('../dist')))
// A tab opened before the site was updated asks for scripts that are gone. It is given one that loads the new version instead,
// at most once in 30 seconds. Any other missing file is a 404.
const renew = `const old = +sessionStorage.fresh || 0
if (Date.now() - old > 30000) { sessionStorage.fresh = Date.now(); location.reload() }
throw new Error('This page was from an older version of the site')`
app.use('/assets', (req, res) => {
  res.set('Cache-Control', 'no-store')
  if (req.path.endsWith('.js')) return res.type('js').send(renew)
  res.status(404).type('text').send('Not found')
})
// Every other address is a page of the site: hand back the app and let the router decide.
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(here('../dist/index.html')))
app.listen(process.env.PORT || 3001, () => console.log(`API on http://localhost:${process.env.PORT || 3001}`))
