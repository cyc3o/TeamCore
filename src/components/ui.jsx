import { useId } from 'react'
import { a } from '../data.js'

// Two soft lights in the brand blue drift behind the label, slowly and out of the way of the words.
export const Eyebrow = ({ children }) => {
  const id = 'eb' + useId().replace(/[^a-z0-9]/gi, '')
  return (
    <p className="eyebrow">
      <svg className="eb" viewBox="0 0 160 36" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id={id}>
            <stop offset="0" stopColor="#4971ff" stopOpacity=".5" />
            <stop offset="1" stopColor="#4971ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="a" cx="42" cy="18" rx="44" ry="16" fill={`url(#${id})`} />
        <ellipse className="b" cx="112" cy="18" rx="36" ry="13" fill={`url(#${id})`} />
      </svg>
      <svg className="eb-mark" viewBox="0 0 18 18" aria-hidden="true"><circle className="core" cx="9" cy="9" r="3" /><circle className="orbit" cx="9" cy="9" r="7" /></svg>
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

export const Button = ({ href = '#contact', variant = 'light', icon = 'arrow-dark.svg', children }) => (
  <a className={`btn ${variant}`} href={href}>{children}<img src={a(icon)} width="20" height="20" alt="" /></a>
)

// The blue mark stands beside the full name; the white mark doubles as its R.
export const Logo = ({ blue }) => (
  <a className={blue ? 'logo blue' : 'logo'} href="#top" aria-label="Ryvont home">
    <img src={a(blue ? 'logo-mark-blue.svg' : 'logo-mark.svg')} width="37" height="32" alt="" /><span>{blue ? 'Ryvont' : 'yvont'}</span>
  </a>
)
