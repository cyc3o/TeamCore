// Small sounds drawn by the browser itself, and a voice that lives on the visitor's own machine, so nothing said here is sent anywhere.
let ctx
export function chime(kind) {
  try {
    ctx ||= new AudioContext(); if (ctx.state === 'suspended') ctx.resume()
    const notes = { send: [[520, 0], [780, 0.06]], get: [[660, 0], [880, 0.09]], like: [[700, 0], [930, 0.07], [1180, 0.14]] }[kind]
    for (const [hz, at] of notes) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at
      o.type = 'sine'; o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2)
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.22)
    }
  } catch { /* no sound on this device */ }
}
const box = typeof speechSynthesis === 'undefined' ? null : speechSynthesis
const best = () => { const v = (box?.getVoices() || []).filter((x) => x.localService && x.lang.startsWith('en')); return v.find((x) => /IN$/.test(x.lang)) || v.find((x) => /US$/.test(x.lang)) || v[0] }
export const canSpeak = () => !!best()
export const onVoices = (f) => { box?.addEventListener?.('voiceschanged', f); return () => box?.removeEventListener?.('voiceschanged', f) }
export const hush = () => box?.cancel()
export function speakUp(text, end) { const u = new SpeechSynthesisUtterance(text), v = best(); if (!v) return end(); u.voice = v; u.lang = v.lang; u.rate = 1.04; u.pitch = 1.15; u.onend = u.onerror = end; box.speak(u) }
