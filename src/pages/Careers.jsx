import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { roles } from '../pagedata.js'
import { Cards, Lead } from './parts.jsx'

const teams = ['All teams', ...new Set(roles.map((r) => r.team))]

export default function Careers() {
  const [pick, setPick] = useState(teams[0])
  const shown = pick === teams[0] ? roles : roles.filter((r) => r.team === pick)
  return (
    <>
      <PageTop pic="careers" crumb="Careers" title="Build software that matters."
        lead="Join a software studio where strategy, design and engineering work together to solve meaningful problems." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <Lead eyebrow="EXPLORE BY TEAM" title="Find work that fits.">
              <p>These role profiles describe the work we do. They aren't confirmed openings — write to us to ask about availability.</p>
            </Lead>
            <div className="chips" role="tablist" aria-label="Filter roles by team">
              {teams.map((t) => (
                <button key={t} role="tab" aria-selected={t === pick} className={t === pick ? 'on' : ''} onClick={() => setPick(t)}>{t}</button>
              ))}
            </div>
            <Cards className="role-list" items={shown} render={(r, i) => (
              <a key={r.slug} className="role" href={`/careers/${r.slug}`} style={{ '--i': i }}>
                <p className="meta">{r.team} · {r.focus}</p>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <span className="tech-go">See the role</span>
              </a>
            )} />
          </div>
        </section>
        <Cta title="Couldn't find your role?" action="Send us your résumé" second=""
          text="Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
