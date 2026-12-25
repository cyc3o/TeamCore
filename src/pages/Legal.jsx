import { useState, useRef } from 'react'
import PageTop from '../components/PageTop.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { useSeen } from '../components/useSeen.js'
import { ArrowRight } from '../icons.js'
import { slug } from '../data.js'
import LegalContents from './legal/LegalContents.jsx'
import LegalMark from './legal/LegalMark.jsx'
import './legal/legal.css'

// Plain descriptions of how this site behaves. Have them reviewed before launch.
const pages = {
  privacy: {
    crumb: 'Privacy Policy',
    title: 'What We Do With What You Send Us.',
    lead: 'Short version: we only hold what you send us through the contact form or the chat assistant, and we use it to reply to you.',
    sections: [
      ['What We Collect', 'The contact form asks for your name, email address, company, phone number and a description of your project. The chat assistant works inside your browser and sends nothing unless you ask it to pass on your name, email address and idea. Nothing else about your visit is collected, and the site sets no advertising or analytics cookies.'],
      ['Why We Hold It', 'We use those details to answer your enquiry and to continue the conversation if you want one. We do not sell them, and we do not pass them to anyone outside Ryvont for marketing.'],
      ['How Long We Keep It', 'We keep enquiries while they are live and for as long as our business records require. Ask us to delete yours and we will.'],
      ['Your Choices', 'Write to info@ryvont.com to see what we hold about you, to correct it, or to have it removed.'],
      ['Changes', 'If this changes, the page changes with it.'],
    ],
  },
  terms: {
    crumb: 'Terms of Use',
    title: 'Using This Website.',
    lead: 'These terms cover the website itself. Any work we do together is governed by the agreement we sign, not by this page.',
    sections: [
      ['The Content Here', 'The text, design, code and images on this site belong to Ryvont unless stated otherwise. You are welcome to read, link to and quote the site with attribution; please ask before republishing it.'],
      ['Our Own Products', 'Products we publish on GitHub are covered by the licence in their own repository, which takes precedence over this page.'],
      ['What the Site Is', 'The pages describe our services and our work. They are not an offer, a quote or professional advice. Figures and timelines are indicative until they are in a written agreement.'],
      ['Availability', 'We try to keep the site up and accurate, but we do not promise it will be free of errors or always reachable.'],
      ['Getting in Touch', 'Questions about these terms go to info@ryvont.com.'],
    ],
  },
}

const mail = 'info@ryvont.com'
// The wording is untouched; an address inside it can simply be pressed.
const linked = (text) => text.split(mail).flatMap((part, i) => (i ? [<a key={i} href={`mailto:${mail}`}>{mail}</a>, part] : [part]))

function Clauses({ kind }) {
  const { crumb, sections } = pages[kind]
  const other = kind === 'privacy' ? 'terms' : 'privacy'
  const [active, setActive] = useState(0)
  const list = useRef(null)
  const seen = useSeen(list, 0.1, true)
  return (
    <div className="wrap lg-page">
      <LegalContents label={crumb} titles={sections.map(([h]) => h)} list={list} active={active} setActive={setActive} />
      <div>
        <ol className="lg-clauses" ref={list}>
          {sections.map(([h, text], i) => (
            <li key={h} id={slug(h)} className={seen && i === active ? 'lg-on' : ''}>
              <LegalMark name={h} />
              <div>
                <h2><span>{i + 1}</span>{h}</h2>
                <p>{linked(text)}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="lg-other" href={`/${other}`}>{pages[other].crumb}<ArrowRight size={22} /></a>
      </div>
    </div>
  )
}

export default function Legal({ kind }) {
  const p = pages[kind]
  return (
    <>
      <PageTop crumb={p.crumb} title={p.title} lead={p.lead} />
      <main>
        <section className="paper block lg-block"><Clauses key={kind} kind={kind} /></section>
      </main>
      <Footer />
    </>
  )
}
