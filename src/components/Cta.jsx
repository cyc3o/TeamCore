import { Button } from './ui.jsx'

// The closing invitation, as the design has it: navy, 600 tall, words on the left.
export default function Cta({
  title = 'Have an idea worth building?',
  text = "Let's turn your next big idea into something meaningful. Tell us what you're working on, and let's explore what's possible together.",
  action = 'Start a conversation',
  href = '/contact',
  second = 'Explore our services',
  secondHref = '/services',
}) {
  return (
    <section className="cta-band">
      <span className="cta-art" aria-hidden="true"><i /><i /><i /></span>
      <div className="wrap">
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
