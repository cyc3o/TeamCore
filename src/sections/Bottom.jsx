import { useState } from 'react'
import { ArrowRight, Building2, Mail, PenLine, Phone, User } from 'lucide-react'
import { siInstagram, siX } from 'simple-icons'
import { a, footer, slug } from '../data.js'

// Where each footer link goes. Anything not listed is a section of the services page.
const footerHref = (label) => ({
  'About Us': '/about', Services: '/services', Technologies: '/technologies', Industries: '/industries',
  'Case Studies': '/products', Insights: '/blog', Career: '/careers',
}[label] || `/services/${slug(label.replace('Digital Product Engineering', 'Custom Software Development').replace('AI Product Development', 'AI-Powered Software Solutions').replace('Platform Modernization', 'Custom Software Development').replace('Dedicated Product Teams', 'Hire Software Developers'))}`)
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

export const Promises = () => (
  <section className="lilac block center">
    <div className="wrap"><Eyebrow>Our promise</Eyebrow><h2>What you can count on</h2></div>
    <QuoteArc />
  </section>
)

export function Contact() {
  const [status, setStatus] = useState({ text: '', kind: '' })
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ text: 'Sending…', kind: 'busy' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      form.reset()
      setStatus({ text: 'Thanks — we’ve got it. We’ll reply within one business day.', kind: 'ok' })
    } catch (err) {
      setStatus({ text: err.message || 'Could not send. Please try again.', kind: 'err' })
    }
  }
  const busy = status.kind === 'busy'
  return (
    <section className="cream block" id="contact">
      <div className="wrap contact">
        <form onSubmit={submit}>
          <h3>Have a big idea? Let’s make it real.</h3>
          <p>Tell us what you’re working on. A senior engineer reads every message and replies within one business day.</p>
          <div className="row">
            <label>Full name<span className="field"><User size={18} /><input name="name" required autoComplete="name" placeholder="Your name" /></span></label>
            <label>Email<span className="field"><Mail size={18} /><input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></span></label>
          </div>
          <div className="row">
            <label>Company<span className="field"><Building2 size={18} /><input name="company" autoComplete="organization" placeholder="Company name" /></span></label>
            <label>Phone number<span className="field"><Phone size={18} /><input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" /></span></label>
          </div>
          <label>Tell us about your project<span className="field area"><PenLine size={18} /><textarea name="details" required rows="4" placeholder="What are you building, and where are you now?" /></span></label>
          <div className="form-end">
            <output className={status.kind} aria-live="polite">{status.text}</output>
            <button className="btn blue send" disabled={busy}>{busy ? 'Sending…' : <>Send inquiry <ArrowRight size={18} /></>}</button>
          </div>
        </form>
        <img src={a('contact.webp')} alt="" loading="lazy" />
      </div>
    </section>
  )
}

// [name, path, viewBox]; Facebook and LinkedIn are the shapes from the Figma footer.
const social = [
  ['X', siX.path, '-2 -2 28 28'],
  ['Facebook', 'M6.1 5.5L6.1 4.1C6.1 3.4 6.6 3.2 7 3.2L9 3.2L9 0L6.2 0C3.1 0 2.4 2.3 2.4 3.8L2.4 5.5L0 5.5L0 9L2.4 9L2.4 18.6L6.1 18.6L6.1 9L8.8 9L9.2 5.5L6.1 5.5Z', '-6 -0.7 20 20'],
  ['Instagram', siInstagram.path, '-2 -2 28 28'],
  ['LinkedIn', 'M0.3 5.8L3.9 5.8L3.9 17.4L0.3 17.4L0.3 5.8ZM2.1 0C2.376 0 2.649 0.054 2.904 0.16C3.158 0.265 3.39 0.42 3.585 0.615C3.78 0.81 3.935 1.042 4.04 1.296C4.146 1.551 4.2 1.824 4.2 2.1C4.2 2.376 4.146 2.649 4.04 2.904C3.935 3.158 3.78 3.39 3.585 3.585C3.39 3.78 3.158 3.935 2.904 4.04C2.649 4.146 2.376 4.2 2.1 4.2C1.543 4.2 1.009 3.979 0.615 3.585C0.221 3.191 0 2.657 0 2.1C0 1.543 0.221 1.009 0.615 0.615C1.009 0.221 1.543 0 2.1 0ZM6.3 5.8L9.7 5.8L9.7 7.4L9.8 7.4C10.3 6.5 11.5 5.4 13.3 5.4C17 5.4 17.7 7.9 17.7 11L17.7 17.4L14.1 17.4L14.1 11.7C14.1 10.3 14.1 8.6 12.2 8.6C10.3 8.6 10 10.1 10 11.6L10 17.4L6.3 17.4L6.3 5.8Z', '-1.7 -0.6 20 20'],
]

export const Footer = () => (
  <footer className="night">
    <div className="wrap">
      <div className="cols">
        <div><Logo blue /><p>Building smarter digital solutions for a connected world.</p>
          <div className="social">{social.map(([name, path, box]) => <a key={name} href="#top" aria-label={name}><svg width="20" height="20" viewBox={box} fill="currentColor"><path d={path} /></svg></a>)}</div></div>
        {Object.entries(footer).map(([title, items]) => (
          <div key={title}><h4>{title}</h4>{items.map((i) => <a key={i} href={footerHref(i)}>{i}</a>)}</div>
        ))}
        <div><h4>Contact</h4><a href="mailto:info@ryvont.com">info@ryvont.com</a><a href="tel:+15125550186">+1 512-555-0186</a></div>
      </div>
      <div className="legal"><span>© 2026 Copyright Ryvont. All rights reserved.</span><span><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Use</a></span></div>
    </div>
  </footer>
)
