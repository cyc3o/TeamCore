import { useState } from 'react'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { still } from '../components/useSeen.js'
import { roles } from '../pagedata.js'
import CareersHero from './careers/CareersHero.jsx'
import CareersRoles from './careers/CareersRoles.jsx'
import CareersTogether from './careers/CareersTogether.jsx'
import './role/role.css'
import './careers/careers.css'

export default function Careers() {
  const [picked, setPicked] = useState(roles[0].slug)
  // A chair in the picture at the top leads to its position in the list.
  const choose = (slug) => {
    setPicked(slug)
    document.getElementById(`position-${slug}`).scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' })
  }
  return (
    <>
      <CareersHero onChoose={choose} />
      <main>
        <CareersRoles picked={picked} setPicked={setPicked} />
        <CareersTogether />
        <Cta title="Couldn't Find Your Role?" action="Send us your résumé" second=""
          text="Can't find the role you're looking for? Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
