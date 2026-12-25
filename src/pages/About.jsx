import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import { about } from '../pagedata.js'
import { SplitHead } from './parts.jsx'
import Arch from './about/Arch.jsx'
import Milestones from './about/Milestones.jsx'
import Partners from './about/Partners.jsx'
import Purpose from './about/Purpose.jsx'
import './about/about.css'

export default function About() {
  return (
    <>
      <PageTop crumb="About Us" title="We Build Software That Earns Its Place."
        lead="Ryvont is a software studio that brings strategy, design and engineering under one roof — for our partners, and for a few products of our own." />
      <main>
        <section className="paper block story-band">
          <div className="wrap">
            <div className="story">
              <div><Eyebrow>{about.story.eyebrow}</Eyebrow><h2>{about.story.title.split(/(?<=\.) /).map((s) => [<span className="sentence" key={s}>{s}</span>, ' '])}</h2></div>
              <div className="story-body">
                <p>{about.story.body[0]}</p>
                <p>{about.story.body[2]}</p>
                <p>{about.story.body[1]}</p>
              </div>
            </div>
            <img className="wide-photo ab-wide" src="/assets/pages/about-story.webp" alt="" loading="lazy" width="1400" height="826" />
          </div>
        </section>

        <section className="dark glow block">
          <div className="wrap">
            <SplitHead eyebrow="WHY PARTNER WITH US" title="Built on Trust. Driven by What Matters.">
              <p>Great partnerships aren't built on promises alone. They're built through consistent communication, thoughtful decisions and a shared commitment to getting things right.</p>
            </SplitHead>
            <Arch />
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="OUR EVOLUTION" title="Every Milestone Moves Us Forward.">
              <p>A studio shaped by a shared passion for technology, creativity and meaningful problem-solving.</p>
            </SplitHead>
            <Milestones />
          </div>
        </section>

        <section className="block ab-drives">
          <div className="wrap ab-oneline">
            <SplitHead eyebrow="WHAT DRIVES US" title="A Clear Purpose. A Bigger Vision." />
            <Purpose />
          </div>
        </section>

        <Web3 />

        <section className="people-band">
          <div className="people-copy">
            <Eyebrow>THE PEOPLE BEHIND RYVONT</Eyebrow>
            <h2>Visionary Minds. Significant Influence.</h2>
            <p className="people-lead">Behind every great solution is a team of people who care about getting it right.</p>
            <p className="people-text">Our people bring together diverse perspectives, specialised expertise and a shared passion for building meaningful digital experiences. The best work happens when talented people collaborate, challenge ideas and grow together.</p>
            <Button href="/careers" variant="light">Meet The Team</Button>
          </div>
          <img src="/assets/pages/about-team.webp" alt="" loading="lazy" />
        </section>

        <section className="ab-partners">
          <div className="wrap">
            <h2>Your Trusted Software Development Partner</h2>
            <Partners />
          </div>
        </section>
        <Cta />
      </main>
      <Footer />
    </>
  )
}
