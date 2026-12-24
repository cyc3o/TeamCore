import { Button } from './ui.jsx'

// The closing invitation. Every page ends on one, so the next step is never far away.
export default function Cta({
  title = 'Have an idea worth building?',
  text = "Let's turn your next big idea into something meaningful. Tell us what you're working on, and let's explore what's possible together.",
  action = 'Start a conversation',
  href = '/contact',
  second = 'Explore our services',
  secondHref = '/services',
}) {
  return (
    <section className="dark glow block center cta-band">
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
