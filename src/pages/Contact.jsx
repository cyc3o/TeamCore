import { Mail, Phone } from '../icons.js'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { SplitHead } from './parts.jsx'
import Message from './contact/Message.jsx'
import Next from './contact/Next.jsx'
import './contact/contact.css'

export default function Contact() {
  return (
    <>
      <PageTop pic="contact" className="with-facts" crumb="Contact Us" title={<>Let's Build<br />Something Meaningful.</>}
        lead="From the first idea to a fully developed digital product, we bring together strategy, design and engineering to create solutions that solve real challenges and open new opportunities.">
        <dl className="reach">
          <div><dt><Mail size={22} />Email us</dt><dd><a href="mailto:info@ryvont.com">info@ryvont.com</a></dd></div>
          <div><dt><Phone size={22} />Call us</dt><dd><a href="tel:+15125550186">+1 512-555-0186</a></dd></div>
        </dl>
      </PageTop>
      <main>
        <section className="paper block" id="message">
          <div className="wrap">
            <SplitHead eyebrow="START A CONVERSATION" title="Tell Us What You're Thinking.">
              <p>Share a few details about your idea or challenge. The more context you provide, the better we can prepare for our first conversation.</p>
            </SplitHead>
            <Message />
          </div>
        </section>
        <Next />
        <Cta href="#message" />
      </main>
      <Footer />
    </>
  )
}
