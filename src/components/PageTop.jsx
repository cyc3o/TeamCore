import Nav from './Nav.jsx'

// Every page but home opens on this navy band: breadcrumb, title, one line of context.
export default function PageTop({ crumb, title, lead, children }) {
  return (
    <header className="page-top" id="top">
      <div className="drift" aria-hidden="true"><i /><i /><i /></div>
      <Nav />
      <div className="wrap page-head">
        <nav className="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><b>{crumb}</b></nav>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {children}
      </div>
    </header>
  )
}
