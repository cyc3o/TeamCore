import { ArrowRight, Check } from '../../icons.js'
import RoleEmblem from './RoleEmblem.jsx'

// The expectations as a list to tick. Every line that fits puts one more piece of the role's emblem in place.
export default function RoleFit({ role, picked, setPicked, mail }) {
  const all = [...role.bring, ...role.nice]
  const count = picked.length
  const flip = (t) => setPicked(picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t])
  const group = (title, items) => (
    <fieldset>
      <legend>{title}</legend>
      {items.map((t) => (
        <label key={t}><input type="checkbox" checked={picked.includes(t)} onChange={() => flip(t)} /><i aria-hidden="true"><Check size={15} weight="bold" /></i><span>{t}</span></label>
      ))}
    </fieldset>
  )
  return (
    <div className="ro-fit">
      <div className="ro-meter">
        <RoleEmblem slug={role.slug} on={all.map((t) => picked.includes(t))} />
        <p aria-live="polite"><b>{!count ? 'Does It Sound Like You?' : count < all.length ? `${count} of ${all.length} ${count === 1 ? 'Sounds' : 'Sound'} Like You` : 'This Sounds Like You'}</b></p>
        {count ? <a href={mail}>Apply by Email <ArrowRight size={16} /></a> : <span>Tick the lines that fit.</span>}
      </div>
      <div className="ro-lines">
        {group("What You'll Bring", role.bring)}
        {group('Nice to Have', role.nice)}
        <small>Your ticks stay on this page. If you apply, they are added to your email draft.</small>
      </div>
    </div>
  )
}
