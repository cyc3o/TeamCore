// The application as a paper folder. Only what is really there lies in it: a card with the ticked lines, the résumé, the note.
// sent (0 to 1) is the part of the upload that has left; the papers sink into the folder by exactly that much.
const Rows = ({ n }) => Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }} />)

export default function Folder({ name, role, ticked, resume, note, sent, open, shut }) {
  return (
    <div className={`ap-folder${open ? ' open' : ''}${shut ? ' shut' : ''}`} style={{ '--sent': sent }} aria-hidden="true">
      <div className="ap-lie" />
      <div className="ap-back" />
      <div className={resume ? 'ap-hole gone' : 'ap-hole'} />
      <div className={ticked ? 'ap-paper ap-ticks in' : 'ap-paper ap-ticks'}><div><Rows n={ticked} /></div></div>
      <div className={note ? 'ap-paper ap-note in' : 'ap-paper ap-note'}><div><Rows n={5} /></div></div>
      <div className={resume ? 'ap-paper ap-cv in' : 'ap-paper ap-cv'}><div><b>{name || 'Résumé'}</b><Rows n={5} /><em>PDF</em></div></div>
      <div className="ap-front"><p><b>{name || 'Your Name'}</b><span>{role}</span></p></div>
      <div className="ap-strap" />
      <svg className="ap-seal" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" /><path pathLength="1" d="M15 24.500l6.500 6.500 12-13.500" /></svg>
    </div>
  )
}
