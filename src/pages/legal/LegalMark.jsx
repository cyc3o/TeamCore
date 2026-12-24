// One drawing per clause, showing what the clause is about. It acts once, when its clause is being read.
// Class f is a solid blue part, s is a part filled like the tile so it covers what lies behind it.
const marks = {
  // the contact form, being filled in
  'What We Collect': ['form', <><rect x="9" y="5" width="30" height="38" rx="6" /><path className="a" d="M16 15h16" /><path className="b" d="M16 23h16" /><path className="c" d="M16 31h9" /></>],
  // your message, and the reply to it
  'Why We Hold It': ['reply', <><path d="M10 7h20a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H17l-7 6v-6a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5Z" /><path className="f a" d="M24 21h14a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5v5l-6-5h-8a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5Z" /></>],
  // time passing
  'How Long We Keep It': ['time', <><circle cx="24" cy="24" r="18" /><path d="M24 24l7 5" /><path className="a" d="M24 24V12" /></>],
  // switches that are yours to set
  'Your Choices': ['choice', <><rect x="6" y="8" width="36" height="14" rx="7" /><circle className="f a" cx="35" cy="15" r="4" /><rect x="6" y="27" width="36" height="14" rx="7" /><circle className="f b" cx="13" cy="34" r="4" /></>],
  // a new page laid over the old one
  Changes: ['change', <><rect x="7" y="5" width="25" height="32" rx="5" /><g className="a"><rect className="s" x="16" y="11" width="25" height="32" rx="5" /><path d="M23 21h11M23 28h11M23 35h6" /></g></>],
  // words, quoted
  'The Content Here': ['quote', <><path d="M7 38h34" /><path className="f a" d="M9 27V18c0-5 3-8 8-9v4c-2 1-3 2-3 5h4v9Z" /><path className="f b" d="M27 27V18c0-5 3-8 8-9v4c-2 1-3 2-3 5h4v9Z" /></>],
  // a repository, with the licence marking its place
  'Our Own Products': ['book', <><path d="M13 5h26v30H13a5 5 0 0 0-5 5V10a5 5 0 0 1 5-5Z" /><path d="M39 35v8H13a4 4 0 0 1 0-8" /><path className="f a" d="M20 5h9v15l-4.5-4-4.5 4Z" /></>],
  // a page in a browser window, only there to be read
  'What the Site Is': ['site', <><rect x="5" y="8" width="38" height="32" rx="6" /><path d="M5 17h38" /><g className="a"><rect className="f" x="11" y="23" width="10" height="11" rx="2" /><path d="M27 25h10M27 32h7" /></g></>],
  // a screen, and the pulse that says it is up
  Availability: ['pulse', <><rect x="5" y="7" width="38" height="27" rx="6" /><path d="M17 42h14" /><path className="a" pathLength="1" d="M10 21h7l4-7 6 13 4-6h7" /></>],
  // a letter going into its envelope
  'Getting in Touch': ['letter', <><path d="M6 20 24 6l18 14" /><g className="a"><rect className="s" x="12" y="13" width="24" height="24" rx="3" /><path d="M18 20h12" /></g><path className="s" d="M6 20v17a5 5 0 0 0 5 5h26a5 5 0 0 0 5-5V20L24 33Z" /></>],
}

export default function LegalMark({ name }) {
  const [kind, art] = marks[name]
  return <span className={`lg-mark lg-m-${kind}`} aria-hidden="true"><svg viewBox="0 0 48 48">{art}</svg></span>
}
