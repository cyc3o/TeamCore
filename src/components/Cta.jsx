import { Button } from './ui.jsx'

// The closing invitation: navy, words on the left, the Ryvont mark inside its rings on the right.
export default function Cta({
  title = 'Have an Idea Worth Building?',
  text = "Let's turn your next big idea into something meaningful. Tell us what you're working on, and let's explore what's possible together.",
  action = 'Start a conversation',
  href = '/contact',
  second = 'Explore our services',
  secondHref = '/services',
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="cta-art" aria-hidden="true"><i /><i /><img src="/assets/pages/mark.svg" alt="" /></div>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions">
          <Button href={href}>{action}</Button>
          {second && <Button href={secondHref} variant="text" icon="arrow-light.svg">{second}</Button>}
        </div>
      </div>
    </section>
  )
}
