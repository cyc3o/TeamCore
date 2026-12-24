import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Info } from '../icons.js'
import PageTop from '../components/PageTop.jsx'
import { useSeen } from '../components/useSeen.js'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { roles } from '../pagedata.js'
import NotFound from './NotFound.jsx'
import RoleWork from './role/RoleWork.jsx'
import RoleFit from './role/RoleFit.jsx'
import RoleEmblem from './role/RoleEmblem.jsx'
import RoleTogether from './role/RoleTogether.jsx'
import './role/role.css'

function Role({ role: r }) {
  const [picked, setPicked] = useState([])
  const side = useRef(null)
  const sideSeen = useSeen(side, 0)
  const note = picked.length ? `&body=${encodeURIComponent(`What sounds like me:\r\n${picked.map((t) => `- ${t}`).join('\r\n')}\r\n\r\n`)}` : ''
  const mail = `mailto:info@ryvont.com?subject=${encodeURIComponent(r.title)}${note}`
  return (
    <article className="paper block ro-page" data-role={r.slug}>
      <div className="wrap ro-cols">
        <div className="ro-text">
          <p className="ro-note"><Info size={22} /><span><b>Sample Role Profile.</b> It describes the work we do and isn't a confirmed opening; contact us to ask about availability.</span></p>
          <section><h2>About the Role</h2><p className="ro-about">{r.about}</p></section>
          <section><h2>What You'll Do</h2><RoleWork role={r} /></section>
          <section><h2>Is It for You?</h2><RoleFit role={r} picked={picked} setPicked={setPicked} mail={mail} /></section>
          <section><RoleTogether /></section>
          {/* Phones have no room for a side box, so the way to apply travels along the bottom until the box itself arrives. */}
          <div className={sideSeen ? 'ro-bar away' : 'ro-bar'}><span><b>{r.title}</b><small>Sample Profile</small></span><a href={mail}>Apply by Email</a></div>
        </div>
        <aside className="ro-side" ref={side}>
          <section><h3>Role at a Glance</h3><dl><div><dt>Team</dt><dd>{r.team}</dd></div><div><dt>Focus</dt><dd>{r.focus}</dd></div></dl></section>
          <section><h3>How to Apply</h3><p>Include your résumé and a link to a project, portfolio or GitHub profile. A short note on your contribution is enough.</p>
            <a className="btn blue" href={mail}>Apply by email <ArrowRight size={18} /></a></section>
          <section><h3>Questions About the Role?</h3><p>For questions about the role or application, reach the Ryvont team at:</p><a className="ro-mail" href="mailto:info@ryvont.com">info@ryvont.com</a></section>
        </aside>
      </div>
    </article>
  )
}

export default function RoleDetail({ slug }) {
  const r = roles.find((x) => x.slug === slug)
  if (!r) return <NotFound />
  return (
    <>
      <PageTop pic="contact" className="low-start" trail={[['Careers', '/careers']]} crumb={r.title} title={r.title} lead={r.text} />
      <main>
        <Role key={slug} role={r} />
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
        <Cta title="Couldn't Find Your Role?" action="Send us your résumé" second=""
          text="Can't find the role you're looking for? Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
