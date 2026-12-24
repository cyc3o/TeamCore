import { ArrowRight } from '../../icons.js'

// The ways out. Each drawing acts when its row is pointed at.
const ways = [
  ['/', 'Home', 'Start Again From the Front.', 'home', <><path d="M7 22 24 7l17 15" /><path d="M11 19v18a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4V19" /><path className="f a" d="M20 41V29h8v12Z" /></>],
  ['/products', 'Products', 'Five Tools. One Focus.', 'apps', <><rect className="f a" x="7" y="7" width="15" height="15" rx="4.5" /><rect className="b" x="26" y="7" width="15" height="15" rx="4.5" /><rect className="b" x="7" y="26" width="15" height="15" rx="4.5" /><rect className="a f" x="26" y="26" width="15" height="15" rx="4.5" /></>],
  ['/services', 'Services', 'The Right Expertise for Every Stage.', 'code', <><path className="a" d="M15 14 5 24l10 10" /><path className="b" d="M33 14l10 10-10 10" /><path className="blue" d="M27 9l-6 30" /></>],
  ['/contact', 'Contact Us', 'Tell Us What You Were Looking For.', 'talk', <><path d="M12 8h24a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H22l-9 8v-8h-1a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6Z" /><path className="blue a" d="M15 18h18" /><path className="blue b" d="M15 25h11" /></>],
]

export default function NotFoundWays() {
  return (
    <nav className="nf-ways" aria-label="Ways out">
      {ways.map(([href, title, text, kind, art]) => (
        <a key={href} href={href} className={`nf-way nf-w-${kind}`}>
          <i aria-hidden="true"><svg viewBox="0 0 48 48">{art}</svg></i>
          <span><b>{title}</b><small>{text}</small></span>
          <ArrowRight className="nf-go" size={22} />
        </a>
      ))}
    </nav>
  )
}
