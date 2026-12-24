import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import CareersRoles from './careers/CareersRoles.jsx'
import CareersTogether from './careers/CareersTogether.jsx'
import './careers/careers.css'

export default function Careers() {
  return (
    <>
      <PageTop pic="careers" crumb="Careers" title={<>Build Software<br />That Matters.</>}
        lead="Join a software studio where strategy, design and engineering work together to solve meaningful problems." />
      <main>
        <CareersRoles />
        <CareersTogether />
        <Cta title="Couldn't Find Your Role?" action="Send us your résumé" second=""
          text="Can't find the role you're looking for? Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
