// Fills: 1 the service's colour, 2 white, 3 the shade between.
export const R = ({ at: [x, y, width, height, rx = 4], f = 2, m, d }) => <rect {...{ x, y, width, height, rx }} className={`sd-f${f} ${m ? `sd-m sd-m-${m}` : ''}`} style={d === undefined ? undefined : { '--d': `${d}s` }} />
