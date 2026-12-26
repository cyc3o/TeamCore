import { useEffect } from 'react'
import { Article, Briefcase, Building2, ChevronRight, Cpu, Download, FileText, House, Info, LayoutGrid, LifeBuoy, Mail, Telescope, Users } from '../icons.js'
import './crumb.css'

const icons = { 'About Us': Info, Products: LayoutGrid, Services: Briefcase, Technologies: Cpu, Industries: Building2, Downloads: Download, Blog: Article, Careers: Users, FAQ: LifeBuoy, 'Contact Us': Mail, 'Privacy Policy': FileText, 'Terms of Use': FileText, 'Not Found': Telescope }

// Where the visitor is: a glass key home, the section's own app icon, then the page. trail holds [label, address] pairs.
export default function Crumb({ trail, here }) {
  // The browser's tab says which page this is.
  useEffect(() => { document.title = `${[here, ...trail.slice(1).map(([label]) => label).reverse()].join(' · ')} — Ryvont` }, [here])
  const steps = [...trail, [here]], Icon = icons[steps[0][0]]
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <ol key={here}>
        <li><a className="crumb-home" href="/" aria-label="Home"><House size={22} weight="fill" /></a></li>
        {steps.map(([label, href], i) => {
          const face = <>{i === 0 && Icon && <i className="crumb-app"><Icon size={22} weight="fill" /></i>}<span>{label}</span></>
          return <li key={label} style={{ '--i': i + 1 }}><ChevronRight className="crumb-next" size={15} weight="bold" aria-hidden="true" />{href ? <a href={href}>{face}</a> : <b aria-current="page">{face}</b>}</li>
        })}
      </ol>
    </nav>
  )
}
