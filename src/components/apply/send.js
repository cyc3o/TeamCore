// Sends one application and says how much of it has really left this device. Gives { done, stop }.
// The body is four bytes with the length of the JSON, the JSON, then the PDF (see server/apply.js).
export function sendApplication(fields, pdf, onProgress) {
  const json = new TextEncoder().encode(JSON.stringify(fields))
  const size = new DataView(new ArrayBuffer(4)); size.setUint32(0, json.length)
  const xhr = new XMLHttpRequest()
  const done = new Promise((resolve) => {
    const lost = () => resolve({ ok: false, error: 'The connection dropped before we could confirm your application. Everything you wrote is still here; please try again.' })
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded / e.total) }
    xhr.onload = () => {
      let answer = {}
      try { answer = JSON.parse(xhr.responseText) || {} } catch { /* not from our server */ }
      if (xhr.status === 200 && answer.ok === true) return resolve({ ok: true })
      resolve({ ok: false, error: answer.error || 'Your application did not go through. Please try again, or apply by email.', errors: answer.errors })
    }
    xhr.onerror = lost
    xhr.ontimeout = lost
  })
  xhr.open('POST', '/api/apply')
  xhr.timeout = 300_000
  xhr.setRequestHeader('Content-Type', 'application/octet-stream')
  xhr.send(new Blob([size.buffer, json, pdf]))
  return { done, stop: () => xhr.abort() }
}
