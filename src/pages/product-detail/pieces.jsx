// The small parts every capability scene is built from. A scene is 480 by 280.
// Each moving part plays once, at the second given in `at`; the scene then fades and starts over.
export const at = (s, more) => ({ '--at': `${s}s`, ...more })

export const Pop = ({ t, className = '', children, ...rest }) => <g className={`pd-pop ${className}`} style={at(t)} {...rest}>{children}</g>

// A line of writing, shown as a bar. With t it is written from left to right.
export const Bar = ({ x, y, w, h = 8, t, fill = 'var(--pd-l)', ...rest }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} className={t === undefined ? undefined : 'pd-write'} style={t === undefined ? undefined : at(t)} {...rest} />
)

export const Panel = ({ x, y, w, h, r = 14, fill = 'var(--pd-w)', children, ...rest }) => (
  <g {...rest}><rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />{children}</g>
)

export const Label = ({ x, y, size = 18, fill = 'var(--pd-t)', anchor, weight = 600, children, ...rest }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight} {...rest}>{children}</text>
)

// Words that roll past a window like a picker, one stop at a time.
export const Roll = ({ words, x, y, step, size, className, fill }) => (
  <g className={className} style={{ '--step': `${-step}px` }}>
    {words.map((w, i) => <Label key={w} x={x} y={y + i * step} size={size} fill={fill} anchor="middle">{w}</Label>)}
  </g>
)

export const points = (list) => list.map((p) => p.join(',')).join(' ')

// A box seen from its corner, each face cut into 3 by 3. cell(face, column, row) gives the colour.
export function IsoCube({ x, y, w, h, cell, className, cellProps = () => ({}) }) {
  const a = w / 3, b = w / 6, c = h / 3
  const faces = {
    top: (i, j) => [x + (i - j) * a, y + (i + j) * b, [[0, 0], [a, b], [0, 2 * b], [-a, b]]],
    left: (i, j) => [x - w + i * a, y + w / 2 + i * b + j * c, [[0, 0], [a, b], [a, b + c], [0, c]]],
    right: (i, j) => [x + i * a, y + w - i * b + j * c, [[0, 0], [a, -b], [a, c - b], [0, c]]],
  }
  return (
    <g className={className}>
      {Object.entries(faces).map(([face, spot]) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => {
        const fill = cell(face, i, j)
        if (!fill) return null
        const [px, py, shape] = spot(i, j)
        return <polygon key={face + i + j} points={points(shape.map(([dx, dy]) => [px + dx, py + dy]))} fill={fill} stroke={fill} strokeWidth=".6" {...cellProps(face, i, j)} />
      })))}
    </g>
  )
}
