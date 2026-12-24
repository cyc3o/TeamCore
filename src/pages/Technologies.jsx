import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Toolkit } from '../sections/Middle.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { techApproach, techGroups } from '../pagedata.js'
import { Cards, Lead, PlainCards } from './parts.jsx'

export default function Technologies() {
  return (
    <>
      <PageTop pic="technologies" crumb="Technologies" title="The Right Tools. Built for What's Next."
        lead="We work with modern technology and proven platforms to build secure, scalable, high-performing products. Every technology we choose serves a purpose." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="TECHNOLOGY THAT MAKES A DIFFERENCE" title="Innovation Starts With the Right Foundation.">
              <p>Great software begins with thoughtful technology choices. We bring together the frameworks, platforms and tools that create solutions which perform today and adapt tomorrow.</p>
              <p>From frontend experiences to complex backend systems, cloud infrastructure and AI-powered capabilities, our expertise supports every stage of your digital journey.</p>
            </Lead>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="OUR EXPERTISE" title="A Technology Stack for Every Challenge.">
              <p>Purposeful tools and platforms, selected to fit your product and business goals.</p>
            </Lead>
            <Cards className="tech-cards" items={techGroups} render={(g, i) => (
              <a key={g.slug} className="tech-card" href={`/technologies/${g.slug}`} style={{ '--i': i }}>
                <h3>{g.name}</h3>
                <p className="tech-title">{g.title}</p>
                <p>{g.text}</p>
                <ul>{g.items.map((name) => <li key={name}><i><TechIcon name={name} /></i>{name}</li>)}</ul>
                <span className="tech-go">Explore {g.name.toLowerCase()}</span>
              </a>
            )} />
          </div>
        </section>

        <Toolkit />

        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="OUR APPROACH" title="Technology Choices That Serve Your Goals.">
              <p>We don't choose technology because it is popular. We consider your product requirements, business objectives, scalability needs and long-term vision first.</p>
            </Lead>
            <PlainCards items={techApproach} className="plain-cards four" />
          </div>
        </section>

        <Cta title="Have a Technology Challenge to Solve?" action="Start a conversation" second="Contact our team" secondHref="/contact"
          text="Let's identify the right tools, architecture and expertise to bring your next idea to life." />
      </main>
      <Footer />
    </>
  )
}
