import Band from './softBand.js'

const band = new Band()
onmessage = ({ data }) => {
  const t = performance.now(), part = band.draw(data)
  postMessage({ part, ms: performance.now() - t }, part ? [part.out.buffer] : [])
}
