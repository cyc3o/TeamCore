import { appendFile, mkdir, readFile, rm, stat, truncate, writeFile } from 'node:fs/promises'
import path from 'node:path'

// Where messages and applications go. With TELEGRAM_TOKEN and TELEGRAM_CHAT set they are sent to that private chat, which is
// how it works on Vercel, where nothing written to disk stays. Without them they are kept as files in the data folder.
// Both give the same three: saveMessage, saveApplication, and recent, the kinds and times of the latest arrivals. recent is
// public, so it never holds who wrote or what they said.
const KEEP = 3
const kindOf = (entry) => (entry.interest === 'Chat' ? 'chat' : 'contact')

export default process.env.TELEGRAM_TOKEN && process.env.TELEGRAM_CHAT ? telegram : files

function files(folder) {
  const inbox = path.join(folder, 'inbox.jsonl'), list = path.join(folder, 'applications.jsonl')
  // Adds one line, one at a time. If the disk fills up halfway, the piece that was written is cut off again,
  // so it cannot run into the next one.
  let queue = Promise.resolve()
  const addLine = (file, entry) => {
    const turn = queue.then(async () => {
      const before = await stat(file).then((s) => s.size, () => 0)
      try { await appendFile(file, JSON.stringify(entry) + '\n', { mode: 0o600 }) } catch (e) { await truncate(file, before).catch(() => {}); throw e }
    })
    queue = turn.catch(() => {})
    return turn
  }
  const read = async (file, kind) => (await readFile(file, 'utf8').catch(() => '')).trimEnd().split('\n').slice(-KEEP).flatMap((line) => {
    try { const entry = JSON.parse(line); return [{ kind: kind || kindOf(entry), at: entry.at }] } catch { return [] }
  })
  return {
    saveMessage: (entry) => addLine(inbox, entry),
    async saveApplication(entry, pdf) {
      const resume = path.join(folder, 'resumes', `${entry.id}.pdf`)
      try {
        await mkdir(path.dirname(resume), { recursive: true, mode: 0o700 })
        await writeFile(resume, pdf, { flag: 'wx', mode: 0o600 })
        await addLine(list, { ...entry, resume: `resumes/${entry.id}.pdf` })
      } catch (e) {
        // No résumé stays behind without its application.
        await rm(resume, { force: true }).catch(() => {})
        throw e
      }
    },
    recent: async () => newest([...await read(inbox), ...await read(list, 'apply')]),
  }
}

function newest(all) { return all.filter((x) => !Number.isNaN(Date.parse(x.at))).sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).slice(0, KEEP) }

function telegram() {
  const chat = process.env.TELEGRAM_CHAT
  const base = `${process.env.TELEGRAM_API || 'https://api.telegram.org'}/bot${process.env.TELEGRAM_TOKEN}/`
  async function call(method, body) {
    const form = body instanceof FormData
    let answer
    try {
      const res = await fetch(base + method, { method: 'POST', signal: AbortSignal.timeout(25_000), ...(form ? { body } : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) })
      answer = await res.json()
    } catch { throw Object.assign(new Error(), { code: `TELEGRAM_${method}_UNREACHABLE` }) } // The address holds the token, so the first error is never logged.
    if (!answer.ok) throw Object.assign(new Error(), { code: `TELEGRAM_${method}_${answer.error_code}` })
    return answer.result
  }
  // One message holds 4096 characters; a longer text goes out in several. All of them arrive, or none.
  async function send(title, fields, pdf) {
    const text = [title, ...fields.filter(([, value]) => value).map(([name, value]) => `${name}: ${value}`)].join('\n'), sent = []
    try {
      for (let at = 0; at < text.length; at += 4000) sent.push((await call('sendMessage', { chat_id: chat, text: text.slice(at, at + 4000), link_preview_options: { is_disabled: true } })).message_id)
      if (pdf) {
        const form = new FormData()
        form.set('chat_id', chat); form.set('reply_parameters', JSON.stringify({ message_id: sent[0] })); form.set('document', new Blob([pdf.file], { type: 'application/pdf' }), pdf.name)
        await call('sendDocument', form)
      }
    } catch (e) {
      for (const message_id of sent) await call('deleteMessage', { chat_id: chat, message_id }).catch(() => {})
      throw e
    }
  }

  // The latest times live in a message pinned in that same chat, so no database is needed.
  const HEAD = 'Ryvont website: latest arrivals. Please keep this message pinned.'
  async function pinned() {
    const message = (await call('getChat', { chat_id: chat })).pinned_message
    if (!message?.text?.startsWith(HEAD)) return { list: [] }
    return { id: message.message_id, list: newest(message.text.split('\n').slice(1).map((line) => { const [kind, at] = line.split(' '); return { kind, at } })) }
  }
  // The message itself has arrived by now, so trouble here is only logged.
  async function note(kind, at) {
    try {
      const { id, list } = await pinned()
      const text = [HEAD, ...newest([{ kind, at }, ...list]).map((x) => `${x.kind} ${x.at}`)].join('\n')
      if (id) return await call('editMessageText', { chat_id: chat, message_id: id, text })
      const { message_id } = await call('sendMessage', { chat_id: chat, text, disable_notification: true })
      await call('pinChatMessage', { chat_id: chat, message_id, disable_notification: true })
    } catch (e) { console.error('Could not note the time of a message:', e.code || e.name) }
  }
  return {
    async saveMessage(m) {
      await send(m.interest === 'Chat' ? '💬 New Chat Message' : '📩 New Project Enquiry', [['Name', m.name], ['Email', m.email], ['Phone', m.phone], ['Company', m.company], ['Interest', m.interest === 'Chat' ? '' : m.interest], ['Message', m.details]])
      await note(kindOf(m), m.at)
    },
    async saveApplication(p, file) {
      await send('👤 New Job Application', [['Role', p.role], ['Name', p.name], ['Email', p.email], ['Phone', p.phone], ['Link', p.link], ['Note', p.note], ['Sounds like them', p.ticked.join(' · ')]], { file, name: `${p.role}-${p.name.replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 60)}.pdf` })
      await note('apply', p.at)
    },
    recent: async () => (await pinned()).list,
  }
}
