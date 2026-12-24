import { useEffect, useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { faqPage } from '../pagedata.js'
import { Questions } from './parts.jsx'

export default function Faq() {
  const [at, setAt] = useState(0)
  // The list on the left follows the group being read.
  useEffect(() => {
    const view = new IntersectionObserver((seen) => {
      for (const e of seen) if (e.isIntersecting) setAt(Number(e.target.id.slice(4)))
    }, { rootMargin: '-20% 0px -70% 0px' })
    document.querySelectorAll('.faq-group').forEach((g) => view.observe(g))
    return () => view.disconnect()
  }, [])
  return (
    <>
      <PageTop pic="faq" className="wide" crumb="FAQ" title="Everything You Need to Know Before We Build Together."
        lead="Have questions about working with Ryvont? We've answered some of the most common ones to help you understand our services, process and what to expect when partnering with us." />
      <main>
        <section className="paper block faq-block">
          <div className="wrap faq-page">
            <nav aria-label="Question categories">
              <h2>Find your answer</h2>
              <ol>{faqPage.categories.map(([name], c) => <li key={name}><a href={`#faq-${c}`} className={c === at ? 'on' : ''}><span>{String(c + 1).padStart(2, '0')}</span>{name}</a></li>)}</ol>
            </nav>
            <div>
              {faqPage.categories.map(([name, items], c) => (
                <section key={name} id={`faq-${c}`} className="faq-group"><h2>{name}</h2><Questions items={items} open={c ? -1 : 0} /></section>
              ))}
            </div>
          </div>
        </section>
        <Cta title="Still Have Questions? Let's Talk." action="Contact our team" second=""
          text="Every project starts with a conversation. Tell us what you're planning, and we'll help you figure out the right next step." />
      </main>
      <Footer />
    </>
  )
}
