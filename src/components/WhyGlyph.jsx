// A small drawing for each promise, kept moving so a closed card says something without a word of text.
const marks = [
  // Senior by default: a straight line from you to the team, with nobody in between.
  <><circle cx="9" cy="24" r="5" /><circle cx="39" cy="24" r="5" /><path d="M15 24h18" /><circle className="runner" cx="15" cy="24" r="2.6" /></>,
  // Built for momentum: the work keeps going round a tight loop.
  <><circle cx="24" cy="24" r="13" /><g className="orbit"><circle cx="24" cy="11" r="3.2" /></g></>,
  // Business-minded: every step climbs towards one outcome.
  <><path d="M8 36l8-7 6 4 9-11" /><circle cx="34" cy="19" r="4" /><circle className="ping" cx="34" cy="19" r="4" /></>,
  // Partners, not vendors: two sides that keep moving towards the same goal.
  <><circle className="near l" cx="19" cy="24" r="10.5" /><circle className="near r" cx="29" cy="24" r="10.5" /></>,
]

export default function WhyGlyph({ n }) {
  return <span className="glyph" aria-hidden="true"><svg viewBox="0 0 48 48">{marks[n]}</svg></span>
}
