import EnquiryForm from '../components/enquiry/EnquiryForm.jsx'
import { Mail } from '../icons.js'
import { siInstagram, siTelegram, siX } from 'simple-icons'
import { a, footer, slug } from '../data.js'

// Where each footer link goes. Anything not listed is a section of the services page.
const footerHref = (label) => ({
  'About Us': '/about', Services: '/services', Technologies: '/technologies', Industries: '/industries',
  'Case Studies': '/products', Insights: '/blog', FAQ: '/faq', Career: '/careers', Downloads: '/downloads',
}[label] || `/services/${slug(label.replace('Digital Product Engineering', 'Custom Software Development').replace('AI Product Development', 'AI-Powered Software Solutions').replace('Platform Modernization', 'Custom Software Development').replace('Dedicated Product Teams', 'Hire Software Developers'))}`)
import { Button, Eyebrow, Logo } from '../components/ui.jsx'
import FaqChat from '../components/FaqChat.jsx'
import QuoteArc from '../components/QuoteArc.jsx'
import HashChain from '../components/HashChain.jsx'

export const Faq = () => <section className="cream block"><FaqChat /></section>

export const Web3 = () => (
  <section className="night block web3-section">
    <div className="wrap web3">
      <div className="web3-head">
        <div>
          <Eyebrow>WEB3 & BLOCKCHAIN</Eyebrow>
          <h2>Build the Next Generation of Digital Products.</h2>
        </div>
        <div>
          <p>From smart contracts and decentralized applications to wallet integrations and blockchain infrastructure, our Web3 developers help teams move from an ambitious idea to secure, useful software.</p>
          <div className="actions">
            <Button>Hire blockchain developers</Button>
            <Button variant="text">Discuss a Web3 project</Button>
          </div>
        </div>
      </div>
      <HashChain />
    </div>
  </section>
)

export const Promises = () => (
  <section className="lilac block center">
    <div className="wrap"><Eyebrow>Our promise</Eyebrow><h2>What You Can Count On</h2></div>
    <QuoteArc />
  </section>
)

export function Contact() {
  return (
    <section className="cream block" id="contact">
      <div className="wrap contact">
        <EnquiryForm />
        <img src={a('contact.webp')} alt="" loading="lazy" />
      </div>
    </section>
  )
}

// [name, path, viewBox, address]. Facebook is the shape from the Figma footer.
const social = [
  ['X', siX.path, '-2 -2 28 28', 'https://x.com/TeamRyvont'],
  ['Facebook', 'M6.1 5.5L6.1 4.1C6.1 3.4 6.6 3.2 7 3.2L9 3.2L9 0L6.2 0C3.1 0 2.4 2.3 2.4 3.8L2.4 5.5L0 5.5L0 9L2.4 9L2.4 18.6L6.1 18.6L6.1 9L8.8 9L9.2 5.5L6.1 5.5Z', '-6 -0.7 20 20', 'https://www.facebook.com/profile.php?id=61598044580724'],
  ['Instagram', siInstagram.path, '-2 -2 28 28', 'https://www.instagram.com/ryvont/'],
  ['Telegram', siTelegram.path, '-2 -2 28 28', 'https://t.me/TeamRyvont'],
]

export const Footer = () => (
  <footer className="night">
    <div className="wrap">
      <div className="cols">
        <div><Logo blue /><p>Building smarter digital solutions for a connected world.</p>
          <div className="social">{social.map(([name, path, box, to]) => <a key={name} href={to} target="_blank" rel="noreferrer" aria-label={name}><svg width="20" height="20" viewBox={box} fill="currentColor"><path d={path} /></svg></a>)}</div></div>
        {Object.entries(footer).map(([title, items]) => (
          <div key={title}><h4>{title}</h4>{items.map((i) => <a key={i} href={footerHref(i)}>{i}</a>)}</div>
        ))}
        <div><h4>Contact</h4><a className="with-icon" href="mailto:info@ryvont.com"><Mail size={18} />info@ryvont.com</a></div>
      </div>
      <div className="legal"><span>© 2026 Copyright Ryvont. All rights reserved.</span><span><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Use</a></span></div>
    </div>
  </footer>
)
