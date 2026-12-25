import HeroScene, { heroPicture } from './HeroScene.jsx'
import Nav from './Nav.jsx'

// Every page opens on the design's picture, set in motion, 600 tall, with the words over it.
// trail is the breadcrumb between Home and this page: [label, address] pairs.
// stage, where given, takes the picture's place.
export default function PageTop({ crumb, trail = [], title, lead, pic = 'about', stage, className = '', children }) {
  return (
    <header className={`page-top ${className}`} id="top" data-pic={stage ? undefined : pic} style={{ '--pic': stage ? 'none' : `url(${heroPicture(pic)})` }}>
      {stage || <HeroScene pic={pic} nearer={className.includes('nearer')} />}
      <Nav />
      <div className="wrap page-head">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {trail.map(([label, href]) => <span key={href}><a href={href}>{label}</a></span>)}
          <span><b>{crumb}</b></span>
        </nav>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {children}
      </div>
    </header>
  )
}
