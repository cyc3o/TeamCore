import { useEffect, useRef } from 'react'
// Every section label carries its own small drawing of what that section is about.
const marks = {
  // two sides leaning towards each other
  'Your technology partner': ['partner', <><circle className="a" cx="6.6" cy="9" r="3.7" /><circle className="b" cx="11.4" cy="9" r="3.7" /></>],
  'Our Clients': ['partner', <><circle className="a" cx="6.6" cy="9" r="3.7" /><circle className="b" cx="11.4" cy="9" r="3.7" /></>],
  // work going up and down, like a meter
  'WHAT WE DO': ['do', <><rect className="a" x="3.2" y="4" width="2.6" height="10" rx="1.3" /><rect className="b" x="7.7" y="4" width="2.6" height="10" rx="1.3" /><rect className="c" x="12.2" y="4" width="2.6" height="10" rx="1.3" /></>],
  // a spark on the piece that was picked
  'SELECTED WORK': ['work', <path d="M9 2.4 10.7 7.3 15.6 9 10.7 10.7 9 15.6 7.3 10.7 2.4 9 7.3 7.3Z" />],
  // one point sending a signal out
  'Why Ryvont': ['why', <><circle className="core" cx="9" cy="9" r="2.6" /><circle className="wave" cx="9" cy="9" r="5" /></>],
  // a set of tools, lighting one after another
  'OUR TOOLKIT': ['kit', <><rect className="a" x="2.4" y="2.4" width="5.8" height="5.8" rx="1.7" /><rect className="b" x="9.8" y="2.4" width="5.8" height="5.8" rx="1.7" /><rect className="c" x="9.8" y="9.8" width="5.8" height="5.8" rx="1.7" /><rect className="d" x="2.4" y="9.8" width="5.8" height="5.8" rx="1.7" /></>],
  // a line of writing filling in
  'THE JOURNAL': ['journal', <><path d="M3 5.5h12" /><path d="M3 9h12" /><path className="last" d="M3 12.5h7" /></>],
  // the loop the work runs in
  'HOW WE WORK': ['process', <g><path d="M15 9a6 6 0 1 1-1.9-4.4" /><path d="M15.3 2.4v3.2h-3.2" /></g>],
  // sectors turning around one centre
  'Our Industries': ['fields', <g><circle cx="9" cy="3.4" r="1.9" /><circle cx="13.9" cy="11.8" r="1.9" /><circle cx="4.1" cy="11.8" r="1.9" /></g>],
  // a question waiting for its answer
  FAQ: ['faq', <><path d="M15.2 8.5c0 2.9-2.8 5.2-6.2 5.2-.8 0-1.6-.1-2.3-.4l-3.4 1.2 1.1-2.7C3.5 10.9 3 9.8 3 8.5 3 5.6 5.7 3.3 9 3.3s6.2 2.3 6.2 5.2Z" /><circle className="dot" cx="9" cy="8.5" r="1.1" /></>],
  // two links holding on to each other
  'WEB3 & BLOCKCHAIN': ['web3', <><rect className="a" x="2.2" y="6" width="8.2" height="6" rx="3" /><rect className="b" x="7.6" y="6" width="8.2" height="6" rx="3" /></>],
  // a word that gets kept
  'Our promise': ['promise', <><circle cx="9" cy="9" r="6.4" /><path className="tick" d="M5.9 9.2 8 11.3l4.1-4.4" /></>],
}

const fallback = ['orbit', <><circle className="core" cx="9" cy="9" r="3" /><circle className="orbit" cx="9" cy="9" r="7" /></>]

// Each mark moves only while it is on screen: a browser works out every moving piece of a drawing on every frame, seen or not.
let view
const watch = (el) => {
  view ||= new IntersectionObserver((entries) => { for (const e of entries) e.target.classList.toggle('go', e.isIntersecting) })
  view.observe(el)
  return () => view.unobserve(el)
}

export default function EyebrowMark({ label }) {
  const [kind, art] = marks[label] ?? fallback, mark = useRef(null)
  useEffect(() => watch(mark.current), [])
  return <svg ref={mark} className={`eb-mark m-${kind}`} viewBox="0 0 18 18" aria-hidden="true">{art}</svg>
}
