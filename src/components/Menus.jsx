import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Box, Building2, ChevronRight, Code, Globe, GraduationCap, Heart, MessageCircle, ShoppingBag, Smartphone, Sparkles, UserPlus, Users } from '../icons.js'
import TechIcon from './TechIcon.jsx'
import TechStage from './TechStage.jsx'
import { slug } from '../data.js'
import { tech, toolHref } from '../techs.js'

// Outsourcing is sold under the dedicated-team page.
const serviceHref = (title) => `/services/${title === 'Software Development Outsourcing' ? 'hire-software-developers' : slug(title)}`

const services = [
  [Sparkles, 'AI-Powered Software Solutions', 'Machine learning, automation and LLM-powered products.'],
  [Code, 'Custom Software Development', 'Tailored systems built around your workflows.'],
  [Users, 'Software Development Outsourcing', 'Dedicated engineering capacity, on demand.'],
  [Globe, 'Web Application Development', 'Portals, dashboards and scalable web platforms.'],
  [UserPlus, 'Hire Software Developers', 'Add skilled engineers to your team.'],
  [Smartphone, 'Mobile App Development', 'iOS and Android apps people love to use.'],
  [Box, 'Blockchain & Web3 Development', 'Smart contracts, dApps and on-chain products.'],
]

const industries = [
  [Heart, 'Healthcare', 'Patient portals, telehealth and health data platforms.'],
  [GraduationCap, 'Education', 'Learning platforms, LMS and student experiences.'],
  [ShoppingBag, 'Retail', 'E-commerce, POS and omnichannel commerce.'],
  [Building2, 'Real Estate', 'Listing portals, CRM and property management.'],
]

const Side = ({ label, title, children }) => (
  <div className="side">
    <p className="side-label">{label}</p>
    <h3>{title}</h3>
    {children}
  </div>
)

const Services = () => (
  <>
    <Side label="SERVICES" title="Software built around your business.">
      <p>Explore our complete digital expertise.</p>
      <a className="side-btn" href="/services">View all services <ArrowRight size={16} /></a>
    </Side>
    <div className="m-services">
      {services.map(([Icon, title, text]) => (
        <a key={title} href={serviceHref(title)}><i><Icon size={19} /></i><span><b>{title}</b><small>{text}</small></span><ArrowUpRight className="go" size={16} /></a>
      ))}
      <a className="ask" href="/contact"><i><MessageCircle size={19} /></i><span><b>Not sure where to start?</b><small>Book a free consultation.</small></span></a>
    </div>
  </>
)

function Technologies() {
  const [active, setActive] = useState(0)
  const [title, text, items, group] = tech[active]
  // The card under the mouse shows its technology alive, on one stage that moves from card to card.
  const [live, setLive] = useState(null)
  const used = useRef(false)
  const show = (e, name) => { if (e.pointerType !== 'mouse') return; used.current = true; const c = e.currentTarget; setLive({ name, left: c.offsetLeft + c.offsetWidth, top: c.offsetTop }) }
  return (
    <>
      <Side label="TECHNOLOGIES" title="The stack behind your product.">
        <ul>
          {tech.map(([name], i) => (
            <li key={name}>
              <button className={i === active ? 'on' : ''} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                {name}{i === active && <ChevronRight size={16} />}
              </button>
            </li>
          ))}
        </ul>
      </Side>
      <div className="m-main">
        <header><div><h4>{title}</h4><p>{text}</p></div><span>{items.length} technologies</span></header>
        <div className="m-tiles three" onPointerLeave={() => setLive(null)}>
          {items.map(([name, desc]) => (
            <a key={name} href={toolHref(group, name)} onPointerEnter={(e) => show(e, name)}><i><TechIcon name={name} /></i><b>{name}</b><small>{desc}</small><ArrowUpRight className="go" size={16} /></a>
          ))}
          {used.current && <div className={live ? 'm-live on' : 'm-live'} style={live ? { left: live.left, top: live.top } : undefined}><TechStage name={live?.name} small /></div>}
        </div>
        <footer><span>Looking for something else? We work across the full modern stack.</span><a href="/technologies">View all technologies <ArrowRight size={16} /></a></footer>
      </div>
    </>
  )
}

const Industries = () => (
  <>
    <Side label="INDUSTRIES" title={<>Deep expertise.<br />Fresh perspective.</>}>
      <p>See every industry we support.</p>
      <a className="side-btn bottom" href="/industries">View all industries <ArrowRight size={16} /></a>
    </Side>
    <div className="m-main">
      <div className="m-tiles two">
        {industries.map(([Icon, name, desc]) => (
          <a key={name} href={`/industries/${slug(name)}`}><i><Icon size={20} /></i><b>{name}</b><small>{desc}</small><ArrowUpRight className="go" size={16} /></a>
        ))}
      </div>
      <footer><span>Not listed? We build for any industry with a real problem to solve.</span><a href="/contact">Talk to us <ArrowRight size={16} /></a></footer>
    </div>
  </>
)

export const menus = { Services, Technologies, Industries }
