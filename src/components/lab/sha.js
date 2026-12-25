// SHA-256, written out so a block can be hunted for inside a frame. The part before the last full 64 bytes is only worked out once.
const K = new Uint32Array(64), START = new Uint32Array(8), W = new Uint32Array(64)
{
  const frac = (v) => ((v - Math.floor(v)) * 4294967296) >>> 0
  for (let n = 2, i = 0; i < 64; n++) {
    let prime = true
    for (let d = 2; d * d <= n; d++) if (n % d === 0) prime = false
    if (!prime) continue
    if (i < 8) START[i] = frac(Math.sqrt(n))
    K[i++] = frac(Math.cbrt(n))
  }
}

function round(state, bytes, at) {
  for (let i = 0; i < 16; i++, at += 4) W[i] = (bytes[at] << 24) | (bytes[at + 1] << 16) | (bytes[at + 2] << 8) | bytes[at + 3]
  for (let i = 16; i < 64; i++) {
    const x = W[i - 15], y = W[i - 2]
    W[i] = W[i - 16] + W[i - 7] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))
  }
  let a = state[0], b = state[1], c = state[2], d = state[3], e = state[4], f = state[5], g = state[6], h = state[7]
  for (let i = 0; i < 64; i++) {
    const p = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0
    const q = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0
    h = g; g = f; f = e; e = (d + p) | 0; d = c; c = b; b = a; a = (p + q) | 0
  }
  state[0] += a; state[1] += b; state[2] += c; state[3] += d; state[4] += e; state[5] += f; state[6] += g; state[7] += h
}

// Give it the fixed text once; the result hashes that text followed by any number.
export function hasher(text) {
  const fixed = new TextEncoder().encode(text), whole = fixed.length >> 6, ready = START.slice()
  for (let i = 0; i < whole; i++) round(ready, fixed, i * 64)
  const rest = fixed.subarray(whole * 64), out = new Uint32Array(8), tail = new Uint8Array(128)
  return (n) => {
    const digits = String(n)
    let len = rest.length
    tail.fill(0); tail.set(rest)
    for (let i = 0; i < digits.length; i++) tail[len++] = digits.charCodeAt(i)
    const bits = (whole * 64 + len) * 8, end = len < 56 ? 64 : 128
    tail[len] = 128
    tail[end - 4] = bits >>> 24; tail[end - 3] = bits >>> 16; tail[end - 2] = bits >>> 8; tail[end - 1] = bits
    out.set(ready)
    round(out, tail, 0)
    if (end === 128) round(out, tail, 64)
    return out
  }
}

export const hex = (words) => Array.from(words, (w) => w.toString(16).padStart(8, '0')).join('')
