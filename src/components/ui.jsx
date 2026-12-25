import { a } from '../data.js'
import { ArrowRight } from '../icons.js'
import EyebrowMark from './EyebrowMark.jsx'

// A small blue mark turns beside every section label.
export const Eyebrow = ({ children }) => {
  return (
    <p className="eyebrow">
      <EyebrowMark label={children} />
      {children}
    </p>
  )
}

export const Head = ({ eyebrow, title, children }) => (
  <div className="head">
    <div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2></div>
    {children && <p className="lead">{children}</p>}
  </div>
)

export const Button = ({ href = '/contact', variant = 'light', children }) => (
  <a className={`btn ${variant}`} href={href}>{children}<ArrowRight size={20} /></a>
)

// The mark stands beside the full name, or doubles as its R.
export const Logo = ({ blue }) => (
  <a className={blue ? 'logo blue' : 'logo'} href="/" aria-label="Ryvont home">
    <img src={a('logo-mark-blue.svg')} width="37" height="32" alt="" /><span>{blue ? 'Ryvont' : 'yvont'}</span>
  </a>
)
