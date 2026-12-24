import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { Partners } from '../sections/Top.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import { about } from '../pagedata.js'
import { Lead } from './parts.jsx'

export default function About() {
  return (
    <>
      <PageTop crumb="About Us" title="We build software that earns its place."
        lead="Ryvont is a software studio that brings strategy, design and engineering under one roof — for our partners, and for a few products of our own." />
      <main>
        <section className="block story-band">
          <div className="wrap">
            <div className="story">
              <div className="story-head">
                <Eyebrow>{about.story.eyebrow}</Eyebrow>
                <h2>{about.story.title}</h2>
              </div>
              <div className="story-body">
                <div className="story-two">
                  <p>{about.story.body[0]}</p>
                  <p>{about.story.body[2]}</p>
                </div>
                <p>{about.story.body[1]}</p>
              </div>
            </div>
            <figure className="story-shot">
              <img src="/assets/pages/about-story.webp" alt="The Ryvont team at work" loading="lazy" width="1400" height="826" />
            </figure>
          </div>
        </section>

        <section className="block trust-band">
          <div className="wrap">
            <div className="split-head">
              <div>
                <Eyebrow>WHY PARTNER WITH US</Eyebrow>
                <h2>Built on Trust. Driven by What Matters.</h2>
              </div>
              <p>Great partnerships aren't built on promises alone. They're built through consistent communication, thoughtful decisions and a shared commitment to getting things right.</p>
            </div>
            <div className="trust-grid">
              {about.trust.map(([title, text]) => (
                <article key={title}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <div className="split-head">
              <div>
                <Eyebrow>OUR EVOLUTION</Eyebrow>
                <h2>Every Milestone Moves Us Forward.</h2>
              </div>
              <p>What began as a handful of people who liked building things properly is now a studio with a practice of its own.</p>
            </div>
            <ol className="evo">
              {about.milestones.map(([mark, title, text]) => (
                <li key={mark}><b>{mark}</b><div><h3>{title}</h3><p>{text}</p></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="WHAT DRIVES US" title="A Clear Purpose. A Bigger Vision." />
            <div className="purpose">
              {about.purpose.map(([title, text]) => (
                <article key={title}><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
            <div className="values">
              <div className="values-head">
                <h3>Our Values</h3>
                <p>The principles that guide how we think, collaborate and build.</p>
              </div>
              <ul>
                {about.values.map(([name, text]) => (
                  <li key={name}><b>{name}</b><span>{text}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Web3 />

        <section className="people-band">
          <div className="wrap">
            <div className="people-copy">
              <Eyebrow>THE PEOPLE BEHIND RYVONT</Eyebrow>
              <h2>Visionary Minds. Significant Influence.</h2>
              <p className="people-lead">Behind every great solution is a team of people who care about getting it right.</p>
              <p>Our people bring together different perspectives, specialised expertise and a shared appetite for building meaningful digital work. The best of it happens when talented people collaborate, challenge each other's ideas, and grow together.</p>
              <Button href="/careers">Meet the team</Button>
            </div>
            <figure>
              <img src="/assets/pages/about-team.webp" alt="Ryvont team members sharing ideas together" loading="lazy" width="800" height="915" />
            </figure>
          </div>
        </section>

        <Partners />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
