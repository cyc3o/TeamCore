import Hero from './sections/Hero.jsx'
import { Partners, Services, Work, Why } from './sections/Top.jsx'
import { Toolkit, Journal, Stats, Process, Industries } from './sections/Middle.jsx'
import { Faq, Web3, Testimonials, Contact, Footer } from './sections/Bottom.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Partners /><Services /><Work /><Why /><Toolkit /><Journal /><Stats />
        <Process /><Industries /><Faq /><Web3 /><Testimonials /><Contact />
      </main>
      <Footer />
    </>
  )
}
