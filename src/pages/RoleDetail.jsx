import { ArrowRight } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { roles } from '../pagedata.js'
import NotFound from './NotFound.jsx'

const List = ({ title, items }) => <section><h2>{title}</h2><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></section>

export default function RoleDetail({ slug }) {
  const r = roles.find((x) => x.slug === slug)
  if (!r) return <NotFound />
  return (
    <>
      <PageTop pic="contact" className="low-start" trail={[['Careers', '/careers']]} crumb={r.title} title={r.title} lead={r.text} />
      <main>
        <article className="paper block">
          <div className="wrap role-cols">
            <div className="role-text">
              <section><h2>About the role</h2><p>{r.about}</p></section>
              <List title="What you'll do" items={r.doing} />
              <List title="What you'll bring" items={r.bring} />
              <List title="Nice to have" items={r.nice} />
              <section><h2>How we work</h2><p>We bring design and engineering together early, test ideas against real workflows and make time to review what worked after launch.</p></section>
            </div>
            <aside className="role-side">
              <section><h3>Role at a glance</h3><dl><div><dt>Team</dt><dd>{r.team}</dd></div><div><dt>Focus</dt><dd>{r.focus}</dd></div></dl></section>
              <section><h3>How to apply</h3><p>Include your résumé and a link to a project, portfolio or GitHub profile. A short note on your contribution is enough.</p>
                <a className="btn blue" href={`mailto:info@ryvont.com?subject=${encodeURIComponent(r.title)}`}>Apply by email <ArrowRight size={18} /></a></section>
              <section><h3>Questions about the role?</h3><p>For questions about the role or application, reach the Ryvont team at:</p><a href="mailto:info@ryvont.com"><b>info@ryvont.com</b></a></section>
            </aside>
          </div>
        </article>
        <Cta title="Couldn't Find Your Role?" action="Send us your résumé" second=""
          text="Can't find the role you're looking for? Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
