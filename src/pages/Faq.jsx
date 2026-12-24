import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { faqPage } from '../pagedata.js'

export default function Faq() {
  const [open, setOpen] = useState('0-0')
  return (
    <>
      <PageTop pic="faq" crumb="FAQ" title="Everything You Need to Know Before We Build Together."
        lead="Have questions about working with Ryvont? We've answered the most common ones, so you know what to expect when partnering with us." />
      <main>
        <section className="paper block">
          <div className="wrap faq-page">
            <nav aria-label="Question categories">
              <p className="eyebrow-plain">Find your answer</p>
              <ul>
                {faqPage.categories.map(([name], c) => (
                  <li key={name}><a href={`#faq-${c}`}>{name}</a></li>
                ))}
              </ul>
            </nav>
            <div>
              {faqPage.categories.map(([name, items], c) => (
                <section key={name} id={`faq-${c}`} className="faq-group">
                  <h2>{name}</h2>
                  {items.map(([q, answer], i) => {
                    const id = `${c}-${i}`
                    const on = open === id
                    return (
                      <article key={q} className={on ? 'on' : ''}>
                        <h3>
                          <button aria-expanded={on} onClick={() => setOpen(on ? '' : id)}>
                            <span>{q}</span><i>{on ? <Minus size={18} /> : <Plus size={18} />}</i>
                          </button>
                        </h3>
                        <div className="answer" hidden={!on}><p>{answer}</p></div>
                      </article>
                    )
                  })}
                </section>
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
