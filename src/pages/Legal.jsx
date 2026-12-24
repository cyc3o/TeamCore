import PageTop from '../components/PageTop.jsx'
import { Footer } from '../sections/Bottom.jsx'

// Plain descriptions of how this site behaves. Have them reviewed before launch.
const pages = {
  privacy: {
    crumb: 'Privacy Policy',
    title: 'What we do with what you send us.',
    lead: 'Short version: we only hold what you type into the contact form, and we use it to reply to you.',
    sections: [
      ['What we collect', 'The contact form asks for your name, email address, company, phone number and a description of your project. Nothing else about your visit is collected, and the site sets no advertising or analytics cookies.'],
      ['Why we hold it', 'We use those details to answer your enquiry and to continue the conversation if you want one. We do not sell them, and we do not pass them to anyone outside Ryvont for marketing.'],
      ['How long we keep it', 'We keep enquiries while they are live and for as long as our business records require. Ask us to delete yours and we will.'],
      ['Your choices', 'Write to info@ryvont.com to see what we hold about you, to correct it, or to have it removed.'],
      ['Changes', 'If this changes, the page changes with it.'],
    ],
  },
  terms: {
    crumb: 'Terms of Use',
    title: 'Using this website.',
    lead: 'These terms cover the website itself. Any work we do together is governed by the agreement we sign, not by this page.',
    sections: [
      ['The content here', 'The text, design, code and images on this site belong to Ryvont unless stated otherwise. You are welcome to read, link to and quote the site with attribution; please ask before republishing it.'],
      ['Our own products', 'Products we publish on GitHub are covered by the licence in their own repository, which takes precedence over this page.'],
      ['What the site is', 'The pages describe our services and our work. They are not an offer, a quote or professional advice. Figures and timelines are indicative until they are in a written agreement.'],
      ['Availability', 'We try to keep the site up and accurate, but we do not promise it will be free of errors or always reachable.'],
      ['Getting in touch', 'Questions about these terms go to info@ryvont.com.'],
    ],
  },
}

export default function Legal({ kind }) {
  const p = pages[kind]
  return (
    <>
      <PageTop crumb={p.crumb} title={p.title} lead={p.lead} />
      <main>
        <section className="paper block">
          <div className="wrap prose">
            {p.sections.map(([h, text]) => <section key={h}><h2>{h}</h2><p>{text}</p></section>)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
