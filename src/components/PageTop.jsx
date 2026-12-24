import Nav from './Nav.jsx'

// Every page opens the way the design does: a photo 600px tall, carried into
// navy from the left and the bottom so the words sit on solid colour.
export default function PageTop({ crumb, title, lead, pic = 'about', children }) {
  return (
    <header className="page-top" id="top" style={{ '--pic': `url(/assets/pages/hero-${pic}.webp)` }}>
      <Nav />
      <div className="wrap page-head">
        <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true" /><b>{crumb}</b></nav>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {children}
      </div>
    </header>
  )
}
