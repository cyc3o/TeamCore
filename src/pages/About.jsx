import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { Partners } from '../sections/Top.jsx'
import { Stats } from '../sections/Middle.jsx'
import { about } from '../pagedata.js'
import { Lead, NumberCards, PlainCards } from './parts.jsx'

export default function About() {
  return (
    <>
      <PageTop crumb="About Us" title="We build software that earns its place."
        lead="Ryvont is a software studio that brings strategy, design and engineering under one roof — for our partners, and for a few products of our own." />
      <main>
        <Partners />

        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow={about.story.eyebrow} title={about.story.title}>
              {about.story.body.map((p) => <p key={p}>{p}</p>)}
            </Lead>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="WHY PARTNER WITH US" title="Built on Trust. Driven by What Matters.">
              <p>Great partnerships aren't built on promises alone. They're built through consistent communication, thoughtful decisions and a shared commitment to getting things right.</p>
            </Lead>
            <PlainCards items={about.trust} className="plain-cards four" />
          </div>
        </section>

        <section className="dark glow block">
          <div className="wrap">
            <Lead eyebrow="OUR EVOLUTION" title="Every Milestone Moves Us Forward.">
              <p>A studio built by people who kept choosing the harder, more useful version of the problem.</p>
            </Lead>
            <NumberCards items={about.milestones} />
          </div>
        </section>

        <Stats />

        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="WHAT DRIVES US" title="A Clear Purpose. A Bigger Vision." center />
            <div className="purpose">
              {about.purpose.map(([title, text]) => (
                <article key={title}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
            <div className="values">
              <h3>Our values</h3>
              <p className="values-lead">The principles that guide how we think, collaborate and build.</p>
              <ul>
                {about.values.map(([name, text], i) => (
                  <li key={name} style={{ '--i': i }}><b>{name}</b><span>{text}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Web3 />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
