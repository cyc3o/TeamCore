import { Button, Eyebrow, Head } from '../components/ui.jsx'
import Honeycomb from '../components/Honeycomb.jsx'
import PostSlider from '../components/PostSlider.jsx'
import StatTiles from '../components/StatTiles.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import IndustryStage from '../components/IndustryStage.jsx'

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
        <Button href="/blog" variant="outline" icon="why-arrow.svg">Explore All Insights</Button>
      </div>
    </div>
    <PostSlider />
  </section>
)

export const Stats = () => (
  <section className="night block center stats-section">
    <div className="wrap">
      <h2>We build lasting partnerships with<br />our clients</h2>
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
