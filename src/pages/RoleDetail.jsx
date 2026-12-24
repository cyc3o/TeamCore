import { Check } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { roles } from '../pagedata.js'
import NotFound from './NotFound.jsx'

const List = ({ title, items }) => (
  <section>
    <h2>{title}</h2>
    <ul>{items.map((i) => <li key={i}><i><Check size={15} /></i>{i}</li>)}</ul>
  </section>
)

export default function RoleDetail({ slug }) {
  const r = roles.find((x) => x.slug === slug)
  if (!r) return <NotFound />
  return (
    <>
      <PageTop pic="careers" crumb="Careers" title={r.title} lead={r.text}>
        <p className="page-tag">{r.team} · {r.focus}</p>
      </PageTop>
      <main>
        <article className="paper block">
          <div className="wrap post">
            <aside>
              <h4>Team</h4><p><b>{r.team}</b></p>
              <p className="small">{r.focus}</p>
              <a className="btn blue" href="/contact">Apply for this role</a>
            </aside>
            <div className="post-body role-body">
              <section><h2>About the role</h2><p>{r.about}</p></section>
              <List title="What you'll do" items={r.doing} />
              <List title="What you'll bring" items={r.bring} />
              <List title="Nice to have" items={r.nice} />
            </div>
          </div>
        </article>
        <Cta title="Couldn't find your role?" action="Send us your résumé" second="All roles" secondHref="/careers"
          text="Share what you're hoping to do, and we'll be in touch when a match comes up." />
      </main>
      <Footer />
    </>
  )
}
