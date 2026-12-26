import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Briefcase } from '../icons.js'
import { useSeen } from '../components/useSeen.js'
import Cta from '../components/Cta.jsx'
import ApplyForm from '../components/apply/ApplyForm.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { roles } from '../pagedata.js'
import NotFound from './NotFound.jsx'
import RoleHero from './role/RoleHero.jsx'
import RoleWork from './role/RoleWork.jsx'
import RoleFit from './role/RoleFit.jsx'
import RoleEmblem from './role/RoleEmblem.jsx'
import { focusLabel } from './role/focus.js'
import './role/role.css'

// The closing words ask each craft for something of its own.
const closing = {
  'blockchain-engineer': ['Tell Us About a Contract You Shipped', 'Send your résumé with one contract or wallet flow you worked on, and say which part of it was yours.'],
  'frontend-engineer': ['Show Us an Interface You Built', 'A link is a good start. Tell us which part was yours and what you would do differently now.'],
  'product-designer': ['Walk Us Through a Design Decision', 'Send your résumé with one piece of product work, and a few lines on why it ended up the way it did.'],
  'quality-engineer': ['Tell Us About a Problem You Caught', 'Send your résumé with one failure you found before release, and what you did so it stayed fixed.'],
  'backend-engineer': ['Tell Us About a Service You Ran', 'Pick one system you kept in production, and tell us what happened when a request failed halfway.'],
  'mobile-engineer': ['Show Us an App You Helped Ship', 'A store link says a lot. Tell us which screens were yours and what was hardest to get right on a real phone.'],
  'ai-engineer': ['Tell Us How You Checked an Answer', 'Choose one feature you built on a model, and explain how you knew its answers were good enough to release.'],
  'devops-engineer': ['Walk Us Through a Calm Release', 'Describe one road from commit to production that you improved, and the way back you built into it.'],
  'project-manager': ['Tell Us About a Risk You Raised Early', 'Send your résumé with one project you led to release, and the moment an early warning changed the plan.'],
}

function Role({ role: r, picked, setPicked, mail }) {
  const side = useRef(null)
  const sideSeen = useSeen(side, 0)
  return (
    <article className="paper block ro-page" data-role={r.slug}>
      <div className="wrap ro-cols">
        <div className="ro-text">
          <p className="ro-note"><Briefcase size={22} aria-hidden="true" /><span><b>We're Hiring for This Role.</b> Apply on this page with your résumé and a short note.</span></p>
          <section><h2>About the Role</h2><p className="ro-about">{r.about}</p></section>
          <section><h2>What You'll Do</h2><RoleWork role={r} /></section>
          <section id="fit"><h2>Is It for You?</h2><RoleFit role={r} picked={picked} setPicked={setPicked} /></section>
          {/* Phones have no room for a side box, so the way to apply travels along the bottom until the box itself arrives. */}
          <div className={sideSeen ? 'ro-bar away' : 'ro-bar'}><span><b>{r.title}</b><small>Now Hiring</small></span><a href="#apply">Apply Now</a></div>
        </div>
        <aside className="ro-side" ref={side}>
          <section><h3>How to Apply</h3><p>Include your résumé and a link to a project, portfolio or GitHub profile. A short note on your contribution is enough.</p>
            <a className="btn blue" href="#apply">Apply Now <ArrowRight size={18} /></a><a className="ro-other" href={mail}>Or Apply by Email</a></section>
          <section><h3>Questions About the Role?</h3><p>For questions about the role or application, reach the Ryvont team at:</p><a className="ro-mail" href="mailto:info@ryvont.com">info@ryvont.com</a></section>
        </aside>
      </div>
    </article>
  )
}

function Page({ role: r }) {
  const [picked, setPicked] = useState([])
  // In the order of the page, not of the ticking.
  const ticked = [...r.bring, ...r.nice].filter((t) => picked.includes(t))
  const note = ticked.length ? `&body=${encodeURIComponent(`What sounds like me:\r\n${ticked.map((t) => `- ${t}`).join('\r\n')}\r\n\r\n`)}` : ''
  const mail = `mailto:info@ryvont.com?subject=${encodeURIComponent(r.title)}${note}`
  const [title, text] = closing[r.slug] || ["Couldn't Find Your Role?", "Share what you're hoping to do, and we'll be in touch when a match comes up."]
  return (
    <>
      <RoleHero role={r} />
      <main>
        <Role role={r} picked={picked} setPicked={setPicked} mail={mail} />
        <section className="block ap" id="apply" data-role={r.slug} aria-labelledby="apply-title">
          <div className="wrap">
            <div className="ap-head"><h2 id="apply-title">Apply for This Role</h2><p>Prefer your own mail app? <a href={mail}>Apply by Email</a></p></div>
            <ApplyForm role={r} ticked={ticked} mail={mail} />
          </div>
        </section>
        <section className="lilac block ro-next" id="roles">
          <div className="wrap">
            <h2>Explore Other Roles</h2>
            <ul>
              {roles.filter((x) => x !== r).map((x) => (
                <li key={x.slug} data-role={x.slug}>
                  <a href={`/careers/${x.slug}`}><span className="ro-badge"><RoleEmblem slug={x.slug} /></span><div><h3>{x.title}</h3><small>{x.team} · {focusLabel(x.focus)}</small></div><ArrowUpRight size={20} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Cta title={title} text={text} action="Apply Now" href="#apply" second="Apply by Email" secondHref={mail} />
      </main>
      <Footer />
    </>
  )
}

export default function RoleDetail({ slug }) {
  const r = roles.find((x) => x.slug === slug)
  return r ? <Page key={slug} role={r} /> : <NotFound />
}
