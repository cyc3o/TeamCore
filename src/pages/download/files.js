import downloads from '../../downloads.json'
import { work } from '../../data.js'

export const mb = (bytes) => `${Math.round(bytes / 1048576)} MB`
export const link = (slug, file) => `/downloads/${slug}/${file.name}`
// The list keeps the best choice for each system first, so the first one is the main download.
export const filesFor = (slug, system) => downloads[slug].files.filter((f) => f.os === system)
export const apps = work.map((w) => ({ ...w, version: downloads[w.slug].version }))
export const every = apps.flatMap((app) => downloads[app.slug].files.map((f) => ({ ...f, app })))

export const copy = async (text) => {
  try { await navigator.clipboard.writeText(text); return true } catch { return false }
}
