// Copies the latest release of every Ryvont product into downloads/ and writes src/downloads.json,
// the list the site draws its download pages from. On Vercel, which has no downloads/ folder, vercel.json sends each
// download to the same file in its release, so that is written here too. Run it again after a new release: npm run downloads
import { createHash } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'

const products = { docqora: 'Docqora', mirrorforge: 'MirrorForge', qmetiooma: 'Q-metiooma-Browser', studioultra: 'StudioUltra', texelvane: 'Texelvane' }
const root = fileURLToPath(new URL('../downloads/', import.meta.url))
const list = fileURLToPath(new URL('../src/downloads.json', import.meta.url))

// What a file is, read from its name. Command-line tools, update indexes and checksum lists are left out.
function describe(name) {
  if (/-cli-|\.zsync$|\.txt$/i.test(name)) return null
  const os = /windows|\.exe$|\.msi$/i.test(name) ? 'windows' : /mac|\.dmg$/i.test(name) ? 'macos' : /linux/i.test(name) ? 'linux' : null
  if (!os) return null
  const arm = /arm64|aarch64/i.test(name)
  const x64 = /x64|x86_64|amd64/i.test(name)
  if (!arm && !x64 && !/universal/i.test(name)) return null
  const chip = /universal/i.test(name) ? 'Apple Silicon And Intel' : os === 'macos' ? (arm ? 'Apple Silicon' : 'Intel') : arm ? 'ARM64' : 'x64'
  const ext = /\.tar\.gz$/i.test(name) ? 'tar.gz' : name.split('.').pop()
  const kind = /portable/i.test(name) ? 'Portable' : { exe: 'Installer', msi: 'MSI Installer', dmg: 'Disk Image', zip: 'ZIP Archive', deb: 'Debian And Ubuntu', rpm: 'Fedora And openSUSE', AppImage: 'AppImage', 'tar.gz': 'Archive' }[ext]
  return { os, chip, kind, ext }
}

async function sha256(path) {
  const hash = createHash('sha256')
  await pipeline(createReadStream(path), hash)
  return hash.digest('hex')
}

async function fetchFile({ url, path, size, digest }) {
  const have = await stat(path).catch(() => null)
  if (have?.size === size && (await sha256(path)) === digest) return 'kept'
  const part = `${path}.part`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  const hash = createHash('sha256')
  const tap = new Transform({ transform(chunk, _, done) { hash.update(chunk); done(null, chunk) } })
  await pipeline(Readable.fromWeb(res.body), tap, createWriteStream(part))
  if (hash.digest('hex') !== digest) { await rm(part); throw new Error(`Checksum does not match: ${path}`) }
  await rename(part, path)
  return 'saved'
}

const vercel = fileURLToPath(new URL('../vercel.json', import.meta.url))
const out = {}, tags = {}
const jobs = []
for (const [slug, repo] of Object.entries(products)) {
  const res = await fetch(`https://api.github.com/repos/TeamRyvont/${repo}/releases/latest`)
  if (!res.ok) throw new Error(`${repo}: ${res.status}`)
  const release = await res.json()
  await mkdir(`${root}${slug}`, { recursive: true })
  tags[slug] = release.tag_name
  out[slug] = { version: release.tag_name.replace(/^v/, ''), files: [] }
  for (const asset of release.assets) {
    const about = describe(asset.name)
    if (!about) continue
    const digest = asset.digest?.replace('sha256:', '')
    if (!digest) throw new Error(`${asset.name} has no checksum`)
    out[slug].files.push({ ...about, name: asset.name, size: asset.size, sha256: digest })
    jobs.push({ url: asset.browser_download_url, path: `${root}${slug}/${asset.name}`, size: asset.size, digest })
  }
  // Installers first, then the ordinary chip before ARM.
  const rank = (f) => ['Installer', 'Disk Image', 'MSI Installer', 'Debian And Ubuntu', 'Fedora And openSUSE', 'AppImage', 'ZIP Archive', 'Portable', 'Archive'].indexOf(f.kind)
  const chip = (f) => (f.os === 'macos' ? f.chip === 'Intel' : f.chip === 'ARM64') ? 1 : 0
  out[slug].files.sort((a, b) => chip(a) - chip(b) || rank(a) - rank(b))
}

console.log(`${jobs.length} files, ${(jobs.reduce((n, j) => n + j.size, 0) / 1e9).toFixed(1)} GB`)
const failed = []
const work = async () => {
  for (let job; (job = jobs.shift());) {
    try { console.log(await fetchFile(job), job.path.slice(root.length)) } catch (err) { failed.push(err.message); console.error(err.message) }
  }
}
await Promise.all([work(), work(), work(), work()])
if (failed.length) { console.error(`${failed.length} failed; the list was not changed.`); process.exit(1) }

// The list only changes once every file it names is on disk.
const next = JSON.stringify(out, null, 1) + '\n'
if (next !== await readFile(list, 'utf8').catch(() => '')) await writeFile(list, next)
const site = JSON.parse(await readFile(vercel, 'utf8'))
site.redirects = Object.entries(products).map(([slug, repo]) => ({ source: `/downloads/${slug}/:file`, destination: `https://github.com/TeamRyvont/${repo}/releases/download/${tags[slug]}/:file`, permanent: false }))
await writeFile(vercel, JSON.stringify(site, null, 2) + '\n')
console.log('Done')
