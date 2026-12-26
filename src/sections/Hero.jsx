import { Button } from '../components/ui.jsx'
import Nav from '../components/Nav.jsx'
import Globe from '../components/Globe.jsx'
import Mark3D from '../components/Mark3D.jsx'
import Pulse from '../components/Pulse.jsx'
import Rating from '../components/Rating.jsx'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <Globe />
      <Nav />
      <div className="wrap hero-body">
        <div className="hero-copy">
          <h1>We Build Software<br />That Earns Its&nbsp;Place.</h1>
          <p><b className="brand">Ryvont</b> turns ambitious ideas into useful digital products—combining product strategy, AI and serious engineering.</p>
          <div className="actions">
            <Button>Get Started</Button>
            <Button href="#why" variant="text">Who we are</Button>
          </div>
          <div className="trust"><Rating /><Pulse /></div>
        </div>
        <Mark3D />
      </div>
    </header>
  )
}
