import { WebGLRenderer } from 'three'

// What draws the 3D pictures: the graphics card where the browser offers one, and otherwise soft.js, which needs nothing but the processor.
// An old driver, little memory, a remote desktop or a switched-off setting all take the card away, and the picture must move all the same.
// Every 3D picture is drawn finer than the screen, on every computer: 1.5 dots for each of its own, up to 4K across.
export const sharp = (w) => Math.min(Math.max(1.5, devicePixelRatio || 1), 2, 3840 / w)

export default async function graphics(soft) {
  if (!soft) {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, depth: true, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true })
    if (context) return new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  }
  const { default: Soft } = await import('./soft.js')
  return new Soft()
}
