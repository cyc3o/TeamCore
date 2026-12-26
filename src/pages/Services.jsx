import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import Foundations from '../components/Foundations.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { difference } from '../pagedata.js'
import { SplitHead } from './parts.jsx'
import GrowthSteps from './services/GrowthSteps.jsx'
import ServiceShelf from './services/ServiceShelf.jsx'
import BuildBoard from './services/BuildBoard.jsx'
import './services/services.css'

export default function Services() {
  return (
    <>
      <PageTop pic="services" crumb="Services" title="Technology That Moves Your Business Forward."
        lead="From the first idea to a fully developed digital product, we bring together strategy, design and engineering to create solutions that solve real challenges and open new opportunities." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <GrowthSteps eyebrow="OUR EXPERTISE" title="The Right Expertise. For Every Stage of Growth.">
              <p>Every business has different challenges. That's why we take a flexible, thoughtful approach to technology, helping you find the right solutions for where you are today and where you want to go next.</p>
            </GrowthSteps>
          </div>
        </section>

        <section className="cream block" id="services">
          <div className="wrap">
            <SplitHead eyebrow="OUR SERVICES" title="What We Bring to the Table.">
              <p>End-to-end digital expertise, brought together around your goals.</p>
            </SplitHead>
            <div className="bk-wrap"><ServiceShelf /></div>
          </div>
        </section>

        <section className="dark block sv-difference">
          <div className="wrap">
            <SplitHead eyebrow="THE RYVONT DIFFERENCE" title="More Than Development. A Better Way to Build.">
              <p>We believe successful technology comes from understanding the problem, making thoughtful decisions and working closely with the people behind the business.</p>
            </SplitHead>
            <BuildBoard items={difference} />
          </div>
        </section>

        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="UNDER EVERY SERVICE" title="The Foundations Behind Software That Lasts.">
              <p>Technology choices matter, but the principles behind the build are what keep your product secure, adaptable and valuable over time.</p>
            </SplitHead>
            <Foundations />
          </div>
        </section>

        <Cta title="Let's Find the Right Way Forward." action="Start a conversation" second="Contact our team" secondHref="/contact"
          text="Whether you have a product idea, a complex challenge or a team that needs additional expertise, we're ready to help." />
      </main>
      <Footer />
    </>
  )
}
