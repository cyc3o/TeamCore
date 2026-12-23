import { a } from '../data.js'

export const Eyebrow = ({ children }) => <p className="eyebrow">{children}</p>

export const Head = ({ eyebrow, title, children }) => (
  <div className="head">
    <div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2></div>
    {children && <p className="lead">{children}</p>}
  </div>
)

export const Button = ({ href = '#contact', variant = 'light', icon = 'arrow-dark.svg', children }) => (
  <a className={`btn ${variant}`} href={href}>{children}<img src={a(icon)} width="20" height="20" alt="" /></a>
)

// The blue mark stands beside the full name; the white mark doubles as its R.
export const Logo = ({ blue }) => (
  <a className={blue ? 'logo blue' : 'logo'} href="#top" aria-label="Ryvont home">
    <img src={a(blue ? 'logo-mark-blue.svg' : 'logo-mark.svg')} width="37" height="32" alt="" /><span>{blue ? 'Ryvont' : 'yvont'}</span>
  </a>
)
