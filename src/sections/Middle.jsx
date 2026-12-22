import { useState } from 'react'
import { a, steps } from '../data.js'
import { Button, Head } from '../components/ui.jsx'
import Honeycomb from '../components/Honeycomb.jsx'
import PostSlider from '../components/PostSlider.jsx'
import StatTiles from '../components/StatTiles.jsx'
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
        <div><p className="eyebrow">THE JOURNAL</p><h2>Ideas worth sharing.</h2></div>
        <Button variant="outline" icon="why-arrow.svg">Explore All Insights</Button>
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

export function Process() {
  const [step, setStep] = useState(0)
  return (
  <section className="cream block">
    <div className="wrap">
      <Head eyebrow="HOW WE WORK" title={<>Clear process.<br />Better outcomes.</>}>
        Transparent, collaborative, and designed to keep everyone focused on what matters.
      </Head>
      <div className="process">
        <img src={a(`step-${step + 1}.webp`)} alt="" loading="lazy" />
        <ol>
          {steps.map(([title, text], i) => (
            <li key={title} tabIndex={0} onMouseEnter={() => setStep(i)} onFocus={() => setStep(i)} onClick={() => setStep(i)}><header><h3>{title}</h3><span>0{i + 1}</span></header><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </div>
  </section>
  )
}

export const Industries = () => (
  <section className="dark glow block" id="industries">
    <div className="wrap">
      <Head eyebrow="Our Industries" title={<>Deep expertise.<br />Fresh perspective.</>} />
      <IndustryStage />
    </div>
  </section>
)
