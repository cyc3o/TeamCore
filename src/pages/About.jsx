import { Goal, HandHeart, Telescope } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import { a } from '../data.js'
import { about } from '../pagedata.js'
import { Cards, SplitHead } from './parts.jsx'

const logos = ['agency', 'company', 'startup', 'venture', 'enterprise']

export default function About() {
  const [mission, vision] = about.purpose
  return (
    <>
      <PageTop crumb="About Us" title="We build software that earns its place."
        lead="Ryvont is a software studio that brings strategy, design and engineering under one roof — for our partners, and for a few products of our own." />
      <main>
        <section className="paper block story-band">
          <div className="wrap">
            <div className="story">
              <div><Eyebrow>{about.story.eyebrow}</Eyebrow><h2>{about.story.title}</h2></div>
              <div className="story-body">
                <p>{about.story.body[0]}</p>
                <p>{about.story.body[2]}</p>
                <p>{about.story.body[1]}</p>
              </div>
            </div>
            <img className="wide-photo" src="/assets/pages/about-story.webp" alt="" loading="lazy" width="1400" height="826" />
          </div>
        </section>

        <section className="dark block trust-band">
          <div className="wrap">
            <SplitHead eyebrow="WHY PARTNER WITH US" title="Built on Trust. Driven by What Matters.">
              <p>Great partnerships aren't built on promises alone. They're built through consistent communication, thoughtful decisions and a shared commitment to getting things right.</p>
            </SplitHead>
            <Cards className="trust-grid" items={about.trust} render={([title, text], i) => (
              <article key={title} style={{ '--i': i }}><h3>{title}</h3><p>{text}</p></article>
            )} />
          </div>
        </section>

        <section className="dark block evo-band">
          <div className="wrap">
            <SplitHead eyebrow="OUR EVOLUTION" title="Every Milestone Moves Us Forward.">
              <p>A studio shaped by a shared passion for technology, creativity and meaningful problem-solving.</p>
            </SplitHead>
            <div className="evo">
              <img src="/assets/pages/about-evolution.webp" alt="" loading="lazy" />
              <ol>
                {about.milestones.map(([mark, title, text]) => (
                  <li key={mark}><b>{mark}</b><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <SplitHead eyebrow="WHAT DRIVES US" title="A Clear Purpose. A Bigger Vision." />
            <div className="drive">
              <article><Goal strokeWidth={1.1} /><h3>{mission[0]}</h3><p>{mission[1]}</p></article>
              <article><Telescope strokeWidth={1.1} /><h3>{vision[0]}</h3><p>{vision[1]}</p></article>
              <article className="drive-values">
                <div>
                  <HandHeart strokeWidth={1.1} />
                  <h3>Our Values</h3>
                  <p>The principles that guide how we think, collaborate and build.</p>
                  <img src="/assets/pages/about-values.webp" alt="" loading="lazy" />
                </div>
                <ul>{about.values.map(([name, text]) => <li key={name}><h4>{name}</h4><p>{text}</p></li>)}</ul>
              </article>
            </div>
          </div>
        </section>

        <Web3 />

        <section className="people-band">
          <div className="people-copy">
            <Eyebrow>THE PEOPLE BEHIND RYVONT</Eyebrow>
            <h2>Visionary Minds. Significant Influence.</h2>
            <p className="people-lead">Behind every great solution is a team of people who care about getting it right.</p>
            <p className="people-text">Our people bring together diverse perspectives, specialised expertise and a shared passion for building meaningful digital experiences. The best work happens when talented people collaborate, challenge ideas and grow together.</p>
            <Button href="/careers" variant="blue" icon="arrow-light.svg">Meet the team</Button>
          </div>
          <img src="/assets/pages/about-team.webp" alt="" loading="lazy" />
        </section>

        <section className="paper logo-strip">
          <div className="wrap">
            <h2>Your Trusted Software Development Partner</h2>
            <ul>{logos.map((n) => <li key={n}><img src={a(`${n}-icon.svg`)} alt="" /><img src={a(`${n}-word.svg`)} alt={n} /></li>)}</ul>
          </div>
        </section>
        <Cta />
      </main>
      <Footer />
    </>
  )
}
