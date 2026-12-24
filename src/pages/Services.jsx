import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Services as ServiceGrid } from '../sections/Top.jsx'
import { Industries, Process } from '../sections/Middle.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { difference } from '../pagedata.js'
import { Lead, PlainCards } from './parts.jsx'

export default function Services() {
  return (
    <>
      <PageTop pic="services" crumb="Services" title="Technology That Moves Your Business Forward."
        lead="From the first idea to a fully developed digital product, we bring together strategy, design and engineering to create solutions that solve real challenges and open new opportunities." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="OUR EXPERTISE" title="The Right Expertise. For Every Stage of Growth.">
              <p>Every business has different challenges. That's why we take a flexible, thoughtful approach to technology, helping you find the right solutions for where you are today and where you want to go next.</p>
            </Lead>
          </div>
        </section>

        <section className="cream block">
          <div className="wrap">
            <Lead eyebrow="THE RYVONT DIFFERENCE" title="More Than Development. A Better Way to Build.">
              <p>We believe successful technology comes from understanding the problem, making thoughtful decisions and working closely with the people behind the business.</p>
            </Lead>
            <PlainCards items={difference} className="plain-cards four" />
          </div>
        </section>

        <ServiceGrid />
        <Web3 />
        <Process />
        <Industries />
        <Cta title="Let's Build Something That Works for You." action="Discuss your project" second="Contact our team" secondHref="/contact"
          text="Tell us about your business challenge or product idea. We'll help you explore the right approach and take the next step with confidence." />
      </main>
      <Footer />
    </>
  )
}
