import { Clock, Globe2, Mail } from 'lucide-react'
import PageTop from '../components/PageTop.jsx'
import { Contact as ContactForm, Footer } from '../sections/Bottom.jsx'

export default function Contact() {
  return (
    <>
      <PageTop pic="contact" crumb="Contact us" title="Let's Build Something Meaningful."
        lead="From the first idea to a fully developed product, we bring together strategy, design and engineering to solve real challenges.">
        <div className="page-facts">
          <p><i><Mail size={18} /></i><span><b>Email us</b><a href="mailto:info@ryvont.com">info@ryvont.com</a></span></p>
          <p><i><Clock size={18} /></i><span><b>Response time</b>Within 24 hours</span></p>
          <p><i><Globe2 size={18} /></i><span><b>Where we work</b>USA & worldwide</span></p>
        </div>
      </PageTop>
      <main>
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
