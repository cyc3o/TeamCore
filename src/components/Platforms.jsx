import { siApple, siLinux } from 'simple-icons'

const marks = {
  Windows: 'M2 4.2 11 3v8.5H2zM12 2.9 22 1.5v10H12zM2 12.5h9V21l-9-1.2zM12 12.5h10v10L12 21.1z',
  macOS: siApple.path,
  Linux: siLinux.path,
}

export const PlatformMark = ({ name, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" role="img" aria-label={name}><path d={marks[name]} /></svg>
)
