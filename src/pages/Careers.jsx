import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { roles } from '../pagedata.js'
import { Segments } from './parts.jsx'

const teams = ['All teams', ...new Set(roles.map((r) => r.team))]

export default function Careers() {
  const [pick, setPick] = useState(teams[0])
  const shown = pick === teams[0] ? roles : roles.filter((r) => r.team === pick)
  return (
    <>
      <PageTop pic="careers" crumb="Careers" title={<>Build software that<br />matters.</>}
        lead="Join a software studio where strategy, design and engineering work together to solve meaningful problems." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <div className="roles-head">
              <Eyebrow>EXPLORE BY TEAM</Eyebrow><h2>Find work that fits.</h2>
              <p>These sample role profiles describe the work we do. They aren't confirmed openings; contact us to ask about availability.</p>
            </div>
            <Segments items={teams} value={pick} onPick={setPick} label="Teams" />
            <div className="roles">
              {shown.map((r) => (
                <a key={r.slug} href={`/careers/${r.slug}`}>
                  <div><small>{r.team} · {r.focus}</small><h3>{r.title}</h3><p>{r.text}</p></div><ArrowUpRight size={22} />
                </a>
              ))}
            </div>
          </div>
        </section>
        <Cta title="Couldn't Find Your Role?" action="Send us your résumé" second=""
          text="Can't find the role you're looking for? Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
