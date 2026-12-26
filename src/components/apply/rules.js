// What an application must look like. The form and the server both use this file, so they always agree.
// Vercel takes at most 4.5 MB in one request.
export const MAX_FILE = 4 * 1024 * 1024
export const LIMITS = { name: 120, email: 254, phone: 40, link: 300, note: 3000 }

const text = (v) => (typeof v === 'string' ? v.trim() : '')

// "github.com/me" is what people type; it becomes a full web address. Anything that is not one gives ''.
export function webLink(value) {
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`)
    return /^https?:$/.test(url.protocol) && /[^.]\.[^.]/.test(url.hostname) && !url.username && !/\s/.test(value) ? url.href : ''
  } catch { return '' }
}

// Gives the tidied values, and one plain sentence for every field that needs another look.
export function checkFields(raw) {
  const values = {}, errors = {}
  for (const [key, most] of Object.entries(LIMITS)) {
    values[key] = text(raw?.[key])
    // Only the note may have several lines.
    if (key !== 'note') values[key] = values[key].replace(/[\u0000-\u001f\u007f]+/g, ' ')
    if (values[key].length > most) errors[key] = `Please keep this under ${most} characters.`
  }
  if (!values.name) errors.name = 'Please enter your full name.'
  if (!values.email) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;.]{2,}$/.test(values.email)) errors.email = 'This email address looks incomplete.'
  if (values.phone && !/^\+?[\d\s().\-/x]{6,}$/i.test(values.phone)) errors.phone = 'Please use digits, spaces and + only.'
  if (values.link && !errors.link) { const url = webLink(values.link); if (url && url.length <= LIMITS.link) values.link = url; else errors.link = 'This does not look like a web address.' }
  if (!values.note) errors.note = 'Please add a short note.'
  return { values, errors }
}

// first: the opening bytes of the file.
export function checkFile(size, first) {
  if (!size) return 'This file is empty. Please choose another one.'
  if (size > MAX_FILE) return 'This file is larger than 4 MB. Please choose a smaller one.'
  if (String.fromCharCode(...first.slice(0, 5)) !== '%PDF-') return 'This file is not a PDF. Please save your résumé as a PDF first.'
  return ''
}
