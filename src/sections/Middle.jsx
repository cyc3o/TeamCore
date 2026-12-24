import { useRef } from 'react'
import { Button, Eyebrow, Head } from '../components/ui.jsx'
import Honeycomb from '../components/Honeycomb.jsx'
import PostSlider from '../components/PostSlider.jsx'
import StatTiles from '../components/StatTiles.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import IndustryStage from '../components/IndustryStage.jsx'
import { useSeen } from '../components/useSeen.js'

export const Toolkit = () => (
  <section className="dark glow block">
    <div className="wrap">
      <Head eyebrow="OUR TOOLKIT" title={<>Built with the best.<br />Chosen for you.</>}>
        We stay stack-agnostic and select the right tools for your product—not the other way around.
      </Head>
      <Honeycomb />
    </div>
  </section>
)

export const Journal = () => (
  <section className="cream block" id="journal">
    <div className="wrap">
      <div className="head">
        <div><Eyebrow>THE JOURNAL</Eyebrow><h2>Ideas worth sharing.</h2></div>
        <Button href="/blog" variant="outline">Explore All Insights</Button>
      </div>
    </div>
    <PostSlider />
  </section>
)

// The big word arrives as two halves from either side and locks together, which is what the line says.
function Lockup() {
  const box = useRef(null)
  const seen = useSeen(box, 0.6, true)
  return (
    <div className={seen ? 'lockup locked' : 'lockup'} ref={box}>
      <Eyebrow>Our Clients</Eyebrow>
      <h2 aria-label="We Build Lasting Partnerships With Our Clients">
        <span className="lockup-small">We Build Lasting</span>
        <span className="lockup-word"><b>Partner</b><b>ships</b></span>
        <span className="lockup-small">With Our Clients</span>
      </h2>
    </div>
  )
}

export const Stats = () => (
  <section className="night block center stats-section">
    <div className="wrap">
      <Lockup />
      <StatTiles />
    </div>
  </section>
)

export const Process = () => (
  <section className="cream block">
    <div className="wrap">
      <Head eyebrow="HOW WE WORK" title={<>Clear process.<br />Better outcomes.</>}>
        Transparent, collaborative, and designed to keep everyone focused on what matters.
      </Head>
      <ProcessSteps />
    </div>
  </section>
)

export const Industries = ({ children }) => (
  <section className="dark glow block" id="industries">
    <div className="wrap">
      <Head eyebrow="Our Industries" title={<>Deep expertise.<br />Fresh perspective.</>} />
      <IndustryStage />
      {children}
    </div>
  </section>
)
