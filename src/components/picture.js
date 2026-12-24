// The artwork comes in three widths, so a phone never downloads the 4K file and a large sharp screen still gets it.
// sizes says how wide the picture is shown.
const at = (name, w) => `/assets/art/${name}-${w}.webp`
export const art = (name, sizes) => ({ src: at(name, 1920), srcSet: [960, 1920, 3840].map((w) => `${at(name, w)} ${w}w`).join(', '), sizes })
