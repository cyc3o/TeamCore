// The parts of the payment screen every role works on.
import { Check, X } from '../../icons.js'

export const Bars = ({ w }) => <span className="cr-bars">{w.map((n, i) => <i key={i} style={{ width: `${n}em` }} />)}</span>
export const To = () => <div className="cr-row cr-to"><i className="cr-who" /><Bars w={[7, 4.6]} /></div>
export const Amount = () => <div className="cr-row cr-amount"><i className="cr-coin" /><Bars w={[8]} /></div>
export const Fee = () => <div className="cr-row cr-fee"><em>Fee</em><Bars w={[4]} /></div>
export const Go = ({ children }) => <div className="cr-row cr-send"><em>{children}</em></div>
export const Mark = ({ bad }) => <span className={bad ? 'cr-mark cr-bad' : 'cr-mark'}>{bad ? <X weight="bold" /> : <Check weight="bold" />}</span>
