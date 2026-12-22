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

export const Logo = () => (
  <a className="logo" href="#top" aria-label="Ryvont home">
    <img src={a('logo-mark.svg')} width="37" height="32" alt="" /><span>yvont</span>
  </a>
)
