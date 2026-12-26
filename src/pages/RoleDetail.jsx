import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Info } from '../icons.js'
import { useSeen } from '../components/useSeen.js'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { roles } from '../pagedata.js'
import NotFound from './NotFound.jsx'
import RoleHero from './role/RoleHero.jsx'
import RoleWork from './role/RoleWork.jsx'
import RoleFit from './role/RoleFit.jsx'
import RoleEmblem from './role/RoleEmblem.jsx'
import './role/role.css'

// The closing words ask each craft for something of its own.
const closing = {
  'blockchain-engineer': ['Tell Us About a Contract You Shipped', 'Send your résumé with one contract or wallet flow you worked on, and say which part of it was yours.'],
  'frontend-engineer': ['Show Us an Interface You Built', 'A link is a good start. Tell us which part was yours and what you would do differently now.'],
  'product-designer': ['Walk Us Through a Design Decision', 'Send your résumé with one piece of product work, and a few lines on why it ended up the way it did.'],
  'quality-engineer': ['Tell Us About a Problem You Caught', 'Send your résumé with one failure you found before release, and what you did so it stayed fixed.'],
}

function Role({ role: r, picked, setPicked, mail }) {
  const side = useRef(null)
  const sideSeen = useSeen(side, 0)
  return (
    <article className="paper block ro-page" data-role={r.slug}>
      <div className="wrap ro-cols">
        <div className="ro-text">
          <p className="ro-note"><Info size={22} /><span><b>Sample Role Profile.</b> It describes the work we do and isn't a confirmed opening; contact us to ask about availability.</span></p>
          <section><h2>About the Role</h2><p className="ro-about">{r.about}</p></section>
          <section><h2>What You'll Do</h2><RoleWork role={r} /></section>
          <section id="fit"><h2>Is It for You?</h2><RoleFit role={r} picked={picked} setPicked={setPicked} mail={mail} /></section>
          {/* Phones have no room for a side box, so the way to apply travels along the bottom until the box itself arrives. */}
          <div className={sideSeen ? 'ro-bar away' : 'ro-bar'}><span><b>{r.title}</b><small>Sample Profile</small></span><a href={mail}>Apply by Email</a></div>
        </div>
        <aside className="ro-side" ref={side}>
          <section><h3>How to Apply</h3><p>Include your résumé and a link to a project, portfolio or GitHub profile. A short note on your contribution is enough.</p>
            <a className="btn blue" href={mail}>Apply by email <ArrowRight size={18} /></a></section>
          <section><h3>Questions About the Role?</h3><p>For questions about the role or application, reach the Ryvont team at:</p><a className="ro-mail" href="mailto:info@ryvont.com">info@ryvont.com</a></section>
        </aside>
      </div>
    </article>
  )
}

function Page({ role: r }) {
  const [picked, setPicked] = useState([])
  const note = picked.length ? `&body=${encodeURIComponent(`What sounds like me:\r\n${picked.map((t) => `- ${t}`).join('\r\n')}\r\n\r\n`)}` : ''
  const mail = `mailto:info@ryvont.com?subject=${encodeURIComponent(r.title)}${note}`
  const [title, text] = closing[r.slug] || ["Couldn't Find Your Role?", "Share what you're hoping to do, and we'll be in touch when a match comes up."]
  return (
    <>
      <RoleHero role={r} mail={mail} />
      <main>
        <Role role={r} picked={picked} setPicked={setPicked} mail={mail} />
        <section className="lilac block ro-next">
          <div className="wrap">
            <h2>Explore Other Roles</h2>
            <ul>
              {roles.filter((x) => x !== r).map((x) => (
                <li key={x.slug} data-role={x.slug}>
                  <a href={`/careers/${x.slug}`}><span className="ro-badge"><RoleEmblem slug={x.slug} /></span><div><small>{x.team} · {x.focus}</small><h3>{x.title}</h3><p>{x.text}</p></div><ArrowUpRight size={22} /></a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Cta title={title} text={text} action="Apply by email" href={mail} second="" />
      </main>
      <Footer />
    </>
  )
}

export default function RoleDetail({ slug }) {
  const r = roles.find((x) => x.slug === slug)
  return r ? <Page key={slug} role={r} /> : <NotFound />
}
