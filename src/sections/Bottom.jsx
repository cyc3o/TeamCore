import { useState } from 'react'
import { siFacebook, siInstagram, siX } from 'simple-icons'
import { a, footer } from '../data.js'
import { Button, Eyebrow, Logo } from '../components/ui.jsx'
import FaqChat from '../components/FaqChat.jsx'
import QuoteArc from '../components/QuoteArc.jsx'
import HashChain from '../components/HashChain.jsx'

export const Faq = () => <section className="cream block"><FaqChat /></section>

export const Web3 = () => (
  <section className="night block web3-section">
    <div className="wrap split web3">
      <div>
        <Eyebrow>WEB3 & BLOCKCHAIN</Eyebrow>
        <h2>Build the Next Generation of Digital Products.</h2>
        <p>From smart contracts and decentralized applications to wallet integrations and blockchain infrastructure, our Web3 developers help teams move from an ambitious idea to secure, useful software.</p>
        <div className="actions">
          <Button>Hire blockchain developers</Button>
          <Button variant="text" icon="arrow-light.svg">Discuss a Web3 project</Button>
        </div>
      </div>
      <HashChain />
    </div>
  </section>
)

export const Testimonials = () => (
  <section className="lilac block center">
    <div className="wrap"><Eyebrow>Testimonials</Eyebrow><h2>Words From our customers</h2></div>
    <QuoteArc />
  </section>
)

export function Contact() {
  const [status, setStatus] = useState({ text: '', busy: false })
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ text: 'Sending…', busy: true })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      form.reset()
      setStatus({ text: 'Thanks, we got your message.', busy: false })
    } catch (err) {
      setStatus({ text: err.message || 'Could not send. Please try again.', busy: false })
    }
  }
  return (
    <section className="cream block" id="contact">
      <div className="wrap contact">
        <form onSubmit={submit}>
          <h3>Have a big idea? Let's make it real.</h3>
          <p>Tell us what you're working on. We'll get back to you within one business day.</p>
          <label>Full name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
          <label>Company<input name="company" autoComplete="organization" placeholder="Company name" /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" /></label>
          <label className="full">Tell us about your project<textarea name="details" required rows="5" placeholder="Type project details" /></label>
          <output>{status.text}</output>
          <button className="btn blue" disabled={status.busy}>Send inquiry →</button>
        </form>
        <img src={a('contact.webp')} alt="" loading="lazy" />
      </div>
    </section>
  )
}

export const Footer = () => (
  <footer className="night">
    <div className="wrap">
      <div className="cols">
        <div><Logo /><p>Building smarter digital solutions for a connected world.</p>
          <div className="social">{[siX, siFacebook, siInstagram].map((s) => <a key={s.slug} href="#top" aria-label={s.title}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg></a>)}</div></div>
        {Object.entries(footer).map(([title, items]) => (
          <div key={title}><h4>{title}</h4>{items.map((i) => <a key={i} href="#top">{i}</a>)}</div>
        ))}
        <div><h4>Contact</h4><a href="mailto:info@ryvont.com">info@ryvont.com</a><a href="tel:+15125550186">+1 512-555-0186</a></div>
      </div>
      <div className="legal"><span>© 2026 Copyright Ryvont. All rights reserved.</span><span><a href="#top">Privacy Policy</a><a href="#top">Terms of Use</a></span></div>
    </div>
  </footer>
)
