import { ArrowRight, Clock, Globe, Mail, Phone } from '../icons.js'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Eyebrow } from '../components/ui.jsx'
import { useEnquiry } from '../components/useEnquiry.js'
import { Footer } from '../sections/Bottom.jsx'
import { services } from '../data.js'

export default function Contact() {
  const { status, submit, busy } = useEnquiry()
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
        <section className="paper block">
          <div className="wrap talk">
            <div>
              <Eyebrow>START A CONVERSATION</Eyebrow><h2>Tell Us What You're Thinking.</h2>
              <p>Share a few details about your idea or challenge. The more context you provide, the better we can prepare for our first conversation.</p>
              <dl>
                <div><dt>Response time</dt><dd>Within one business day</dd></div>
                <div><dt>Project location</dt><dd>USA & worldwide</dd></div>
              </dl>
            </div>
            <form onSubmit={submit}>
              <label>Full Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
              <label>Company<input name="company" autoComplete="organization" placeholder="Company name" /></label>
              <label>I'm interested in<select name="interest" defaultValue=""><option value="">Choose a service</option>{services.map(([, name]) => <option key={name}>{name}</option>)}</select></label>
              <label className="full">Tell us about your project<textarea name="details" required rows="8" placeholder="Type project details" /></label>
              <p>By submitting this form, you agree that we may contact you about your inquiry.</p>
              <button className="btn blue" disabled={busy}>{busy ? 'Sending…' : <>Send inquiry <ArrowRight size={18} /></>}</button>
              <output className={`full ${status.kind}`} aria-live="polite">{status.text}</output>
            </form>
          </div>
        </section>
        <Cta />
      </main>
      <Footer />
    </>
  )
}
