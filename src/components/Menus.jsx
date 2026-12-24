import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Box, Building2, ChevronRight, Code, Globe, GraduationCap, Heart, MessageCircle, ShoppingBag, Smartphone, Sparkles, UserPlus, Users } from 'lucide-react'
import TechIcon from './TechIcon.jsx'
import { slug } from '../data.js'

// Outsourcing is sold under the dedicated-team page.
const serviceHref = (title) => `/services/${title === 'Software Development Outsourcing' ? 'hire-software-developers' : slug(title)}`
const techSlugs = ['frontend', 'backend', 'mobile', 'ai', 'data', 'web3', 'cloud']

const services = [
  [Sparkles, 'AI-Powered Software Solutions', 'Machine learning, automation and LLM-powered products.'],
  [Code, 'Custom Software Development', 'Tailored systems built around your workflows.'],
  [Users, 'Software Development Outsourcing', 'Dedicated engineering capacity, on demand.'],
  [Globe, 'Web Application Development', 'Portals, dashboards and scalable web platforms.'],
  [UserPlus, 'Hire Software Developers', 'Add skilled engineers to your team.'],
  [Smartphone, 'Mobile App Development', 'iOS and Android apps people love to use.'],
  [Box, 'Blockchain & Web3 Development', 'Smart contracts, dApps and on-chain products.'],
]

// Frontend copy is from the design; descriptions for the other groups are written to match.
const tech = [
  ['Frontend Development', 'Fast, interactive interfaces for modern web products.', [['React', 'Component-driven web interfaces'], ['Next.js', 'Full-stack React framework'], ['Vue.js', 'Progressive UI framework'], ['Angular', 'Enterprise-grade web apps'], ['TypeScript', 'Typed JavaScript at scale']]],
  ['Backend Development', 'Reliable services and APIs behind your product.', [['Node.js', 'JavaScript on the server'], ['Python', 'Services, data and automation'], ['PHP', 'Server-side web apps'], ['Laravel', 'PHP application framework'], ['.NET', 'Enterprise services'], ['Java', 'Large-scale systems']]],
  ['Mobile Development', 'Apps for iOS and Android.', [['React Native', 'Cross-platform with React'], ['Flutter', 'One codebase, two stores'], ['Swift', 'Native iOS'], ['Kotlin', 'Native Android']]],
  ['AI & Machine Learning', 'Intelligent features built on your data.', [['Python', 'Modelling and pipelines'], ['TensorFlow', 'Training and serving models'], ['PyTorch', 'Deep learning'], ['OpenAI APIs', 'Language model features']]],
  ['Database & Storage', 'A sound foundation for your data.', [['PostgreSQL', 'Relational database'], ['MySQL', 'Relational database'], ['MongoDB', 'Document database'], ['Redis', 'Caching and queues'], ['Firebase', 'Hosted app backend']]],
  ['Blockchain & Web3', 'Decentralized products built for real use.', [['Ethereum', 'Smart contract platform'], ['Solidity', 'Contract language'], ['Polygon', 'Low-fee scaling'], ['Web3.js', 'Wallet and chain access'], ['Chainlink', 'Oracle networks'], ['IPFS', 'Distributed storage']]],
  ['Cloud & DevOps', 'Infrastructure ready to scale.', [['AWS', 'Cloud infrastructure'], ['Google Cloud', 'Cloud infrastructure'], ['Docker', 'Containers'], ['Kubernetes', 'Orchestration'], ['CI/CD', 'Automated delivery']]],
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
  const [title, text, items] = tech[active]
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
        <div className="m-tiles three">
          {items.map(([name, desc]) => (
            <a key={name} href={`/technologies/${techSlugs[active]}`}><i><TechIcon name={name} /></i><b>{name}</b><small>{desc}</small><ArrowUpRight className="go" size={16} /></a>
          ))}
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
