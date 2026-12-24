import { a } from '../data.js'
import { Button } from '../components/ui.jsx'
import Nav from '../components/Nav.jsx'
import Globe from '../components/Globe.jsx'
import Mark3D from '../components/Mark3D.jsx'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <Globe />
      <Nav />
      <div className="wrap hero-body">
        <div className="hero-copy">
          <h1>We Build Software<br />That Earns Its Place.</h1>
          <p><b className="brand">Ryvont</b> turns ambitious ideas into useful digital products—combining product strategy, AI and serious engineering.</p>
          <div className="actions">
            <Button>Get Started</Button>
            <Button href="#why" variant="text" icon="arrow-light.svg">Who we are</Button>
          </div>
          <div className="rating">
            <div className="faces">{[1, 2, 3].map((n) => <img key={n} src={a(`avatar-${n}.webp`)} alt="" />)}</div>
            <p><b>4.9 / 5</b><span>from 30+ partners</span></p>
          </div>
        </div>
        <Mark3D />
      </div>
    </header>
  )
}
