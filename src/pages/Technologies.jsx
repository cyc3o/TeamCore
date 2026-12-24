import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Work } from '../sections/Top.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { techApproach, techGroups } from '../pagedata.js'
import { Cells, Intro, SplitHead } from './parts.jsx'

export default function Technologies() {
  return (
    <>
      <PageTop pic="technologies" crumb="Technologies" title="The Right Tools. Built for What's Next."
        lead="We work with modern technologies and proven platforms to build secure, scalable, high-performing digital solutions. Every technology we choose serves a purpose: helping your business move forward." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Intro eyebrow="TECHNOLOGY THAT MAKES A DIFFERENCE" title="Innovation Starts With the Right Foundation." lead="Great software begins with thoughtful technology choices.">
              <p>We bring together the right frameworks, platforms and tools to create solutions that perform today and adapt to tomorrow.</p>
              <p>From frontend experiences to complex backend systems, cloud infrastructure and AI-powered capabilities, our expertise supports every stage of your digital journey.</p>
            </Intro>
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <SplitHead eyebrow="OUR EXPERTISE" title="A Technology Stack for Every Challenge.">
              <p>Purposeful tools and platforms, selected to fit your product and business goals.</p>
            </SplitHead>
            <div className="stack-rows">
              {techGroups.map((g) => (
                <article key={g.slug}>
                  <h3>{g.name}</h3>
                  <div><h4>{g.title}</h4><p>{g.text}</p><a className="read-on" href={`/technologies/${g.slug}`}>Explore {g.name}</a></div>
                  <ul>{g.items.map((name) => <li key={name}><TechIcon name={name} />{name}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <SplitHead small eyebrow="OUR APPROACH" title="Technology Choices That Serve Your Goals.">
              <p>We don't choose technologies simply because they're popular. We consider your product requirements, business objectives, scalability needs and long-term vision before selecting the right tools.</p>
            </SplitHead>
            <Cells numbered tall items={techApproach} />
          </div>
        </section>

        <Work />
        <Cta title="Have a Technology Challenge to Solve?" action="Start a conversation" second="Contact our team" secondHref="/contact"
          text="Let's identify the right tools, architecture and expertise to bring your next idea to life." />
      </main>
      <Footer />
    </>
  )
}
