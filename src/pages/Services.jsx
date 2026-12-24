import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Services as ServiceGrid } from '../sections/Top.jsx'
import { Industries, Journal, Process } from '../sections/Middle.jsx'
import { Footer, Web3 } from '../sections/Bottom.jsx'
import { difference } from '../pagedata.js'
import { PhotoIntro, PhotoList, SplitHead } from './parts.jsx'

export default function Services() {
  return (
    <>
      <PageTop pic="services" crumb="Services" title="Technology That Moves Your Business Forward."
        lead="From the first idea to a fully developed digital product, we bring together strategy, design and engineering to create solutions that solve real challenges and open new opportunities." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <PhotoIntro eyebrow="OUR EXPERTISE" title="The Right Expertise. For Every Stage of Growth." photo="services-expertise">
              <p>Every business has different challenges. That's why we take a flexible, thoughtful approach to technology, helping you find the right solutions for where you are today and where you want to go next.</p>
            </PhotoIntro>
          </div>
        </section>

        <section className="dark block">
          <div className="wrap">
            <SplitHead eyebrow="THE RYVONT DIFFERENCE" title="More Than Development. A Better Way to Build.">
              <p>We believe successful technology comes from understanding the problem, making thoughtful decisions and working closely with the people behind the business.</p>
            </SplitHead>
            <PhotoList photo="/assets/pages/services-difference.webp" className="square">
              <ul className="ruled">{difference.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
            </PhotoList>
          </div>
        </section>

        <ServiceGrid eyebrow="OUR SERVICES" title={<>What We Bring to<br />the Table.</>}>End-to-end digital expertise, brought together around your goals.</ServiceGrid>
        <Web3 />
        <Process />
        <Industries />
        <Journal />
        <Cta title="Let's Find the Right Way Forward." action="Start a conversation" second="Contact our team" secondHref="/contact"
          text="Whether you have a product idea, a complex challenge or a team that needs additional expertise, we're ready to help." />
      </main>
      <Footer />
    </>
  )
}
