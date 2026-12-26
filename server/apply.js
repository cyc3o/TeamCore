import express from 'express'
import { randomUUID } from 'node:crypto'
import { appendFile, mkdir, rm, stat, truncate, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { roles } from '../src/pagedata.js'
import { MAX_FILE, checkFields, checkFile } from '../src/components/apply/rules.js'

// POST /api/apply takes one body: four bytes with the length of the JSON, the JSON, then the résumé's own bytes.
// Applications go to applications.jsonl and résumés to resumes/<random id>.pdf in the data folder. Nothing here is ever served.
const HEAD = 24 * 1024, HOUR = 3600_000, TRIES = 10

// Ten tries an hour for each address. An IPv6 visitor owns a whole /64, so that counts as one address.
const seen = new Map()
function home(ip = '') {
  const v4 = ip.match(/(\d+\.){3}\d+$/)
  if (v4) return v4[0]
  const [a, b] = ip.split('::').map((s) => s.split(':').filter(Boolean))
  return (b ? [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b] : a).slice(0, 4).join(':')
}
function limit(req, res, next) {
  const now = Date.now(), key = home(req.ip)
  for (const [k, times] of seen) if (now - times.at(-1) > HOUR) seen.delete(k)
  const times = (seen.get(key) || []).filter((t) => now - t < HOUR)
  if (times.length >= TRIES) {
    res.set('Retry-After', String(Math.ceil((times[0] + HOUR - now) / 1000)))
    return res.status(429).json({ error: 'Too many tries from this connection. Please try again in an hour, or apply by email.' })
  }
  seen.set(key, [...times, now])
  next()
}

function open(body) {
  if (!Buffer.isBuffer(body) || body.length < 4) return null
  const end = 4 + body.readUInt32BE(0)
  if (end > HEAD || end > body.length) return null
  try {
    const fields = JSON.parse(body.toString('utf8', 4, end))
    return fields && typeof fields === 'object' ? { fields, file: body.subarray(end) } : null
  } catch { return null }
}

// Adds one line to the list, one at a time. If the disk fills up halfway, the piece that was written is cut off again,
// so it cannot run into the next application.
let queue = Promise.resolve()
function addLine(file, line) {
  const turn = queue.then(async () => {
    const before = await stat(file).then((s) => s.size, () => 0)
    try { await appendFile(file, line, { mode: 0o600 }) } catch (e) { await truncate(file, before).catch(() => {}); throw e }
  })
  queue = turn.catch(() => {})
  return turn
}

export default function applyRoute(folder) {
  const route = express.Router()
  route.post('/', limit, express.raw({ type: 'application/octet-stream', limit: MAX_FILE + HEAD, inflate: false }), async (req, res) => {
    const sent = open(req.body)
    if (!sent) return res.status(400).json({ error: 'This application could not be read. Please try again.' })
    const role = roles.find((r) => r.slug === sent.fields.role)
    if (!role) return res.status(400).json({ error: 'This role is not on our list. Please open it again from the careers page.' })
    const { values, errors } = checkFields(sent.fields)
    const wrong = checkFile(sent.file.length, sent.file)
    if (wrong) errors.resume = wrong
    if (Object.keys(errors).length) return res.status(400).json({ error: 'Some answers need another look.', errors })
    const ticked = Array.isArray(sent.fields.ticked) ? sent.fields.ticked : []

    const id = randomUUID(), resume = path.join(folder, 'resumes', `${id}.pdf`)
    try {
      await mkdir(path.dirname(resume), { recursive: true, mode: 0o700 })
      await writeFile(resume, sent.file, { flag: 'wx', mode: 0o600 })
      const entry = { id, role: role.slug, ...values, ticked: [...role.bring, ...role.nice].filter((t) => ticked.includes(t)), resume: `resumes/${id}.pdf`, at: new Date().toISOString() }
      await addLine(path.join(folder, 'applications.jsonl'), JSON.stringify(entry) + '\n')
      res.json({ ok: true })
    } catch (e) {
      // No résumé stays behind without its application. The log says what broke, never who applied.
      await rm(resume, { force: true }).catch(() => {})
      console.error('Could not save an application:', e.code || e.name)
      res.status(500).json({ error: 'We could not save your application. Please try again, or apply by email.' })
    }
  })
  route.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    const big = err.status === 413
    res.status(big ? 413 : 400).json(big ? { error: 'Some answers need another look.', errors: { resume: checkFile(MAX_FILE + 1) } } : { error: 'This application could not be read. Please try again.' })
  })
  return route
}
