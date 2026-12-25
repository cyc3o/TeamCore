import { useState } from 'react'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], full = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const say = (n) => (Number.isInteger(n) ? n : n.toFixed(1))

// A small planner: pull a day longer or shorter and the week is worked out again.
export default function Week() {
  const [hours, setHours] = useState([7, 8.5, 6, 9, 5.5])
  const total = hours.reduce((a, b) => a + b), off = total - 40, top = Math.max(...hours), most = hours.filter((h) => h === top).length > 1 ? 'Shared' : days[hours.indexOf(top)]
  return (
    <div className="lab-week">
      <p><strong>{say(total)}</strong> Hours<span className={off > 0 ? 'over' : ''}>{off ? `${say(Math.abs(off))} ${off > 0 ? 'Over' : 'Under'} 40` : 'Exactly 40'}</span></p>
      {days.map((d, i) => (
        <label key={d}><span>{d}</span>
          <input type="range" min="0" max="12" step="0.5" value={hours[i]} aria-label={`${full[i]} hours`} style={{ '--v': hours[i] / 12 }} onChange={(e) => setHours(hours.map((h, k) => (k === i ? +e.target.value : h)))} />
          <b>{say(hours[i])}</b></label>
      ))}
      <dl><div><dt>Average Day</dt><dd>{(total / 5).toFixed(1)} h</dd></div><div><dt>Busiest Day</dt><dd>{total ? most : '–'}</dd></div></dl>
    </div>
  )
}
