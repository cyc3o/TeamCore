// One payment screen in four pairs of hands. Every drawing is 64 by 44 em and rests on a finished picture.
import { Check, X } from '../../icons.js'

const Bars = ({ w }) => <span className="cr-bars">{w.map((n, i) => <i key={i} style={{ width: `${n}em` }} />)}</span>
const To = () => <div className="cr-row cr-to"><i className="cr-who" /><Bars w={[7, 4.6]} /></div>
const Amount = () => <div className="cr-row cr-amount"><i className="cr-coin" /><Bars w={[8]} /></div>
const Fee = () => <div className="cr-row cr-fee"><em>Fee</em><Bars w={[4]} /></div>
const Go = ({ children }) => <div className="cr-row cr-send"><em>{children}</em></div>
const Mark = ({ bad }) => <span className={bad ? 'cr-mark cr-bad' : 'cr-mark'}>{bad ? <X weight="bold" /> : <Check weight="bold" />}</span>

const scenes = {
  // The camera walks the flow from the first screen to the last, then steps back.
  'product-designer': (
    <div className="cr-walk">
      <i className="cr-join" style={{ left: '21em' }} /><i className="cr-join" style={{ left: '40em' }} />
      <div className="cr-board" style={{ left: '4em' }}><b>Amount</b><div><To /><Amount /><div className="cr-keys">{Array.from({ length: 9 }, (_, k) => <i key={k} />)}</div><Go>Next</Go></div></div>
      <div className="cr-board" style={{ left: '23.5em' }}><b>Review</b><div><To /><Amount /><div className="cr-late"><Fee /></div><Bars w={[13, 9]} /><Go>Send</Go></div></div>
      <div className="cr-board" style={{ left: '43em' }}><b>Sent</b><div><span className="cr-sent"><Mark /></span><Bars w={[11, 7]} /><Go>Done</Go></div></div>
    </div>
  ),
  // The same four parts, on a laptop and on a phone.
  'frontend-engineer': (
    <div className="cr-fit">
      <div className="cr-laptop"><i /></div><div className="cr-phone" />
      <div className="cr-part cr-a"><To /></div><div className="cr-part cr-b"><Amount /></div><div className="cr-part cr-c"><Fee /></div><div className="cr-part cr-d"><Go>Send</Go></div>
    </div>
  ),
  // One payment meets every rule and goes through. The next one does not, and is turned back.
  'blockchain-engineer': (
    <div className="cr-rules">
      <span className="cr-dock cr-in"><em>Request</em></span><span className="cr-dock cr-out"><em>Settled</em></span>
      <div className="cr-slip cr-good"><i className="cr-coin" /><Bars w={[6, 4]} /></div>
      <div className="cr-slip cr-poor"><i className="cr-coin" /><Bars w={[6, 4]} /><Mark bad /></div>
      <div className="cr-contract"><b>Contract</b>
        {['Right Address', 'Enough Balance', 'Owner Signed'].map((t, i) => <p key={t} className={`cr-rule cr-r${i}`}><span className="cr-check"><Mark />{i === 1 && <Mark bad />}</span><em>{t}</em></p>)}
      </div>
    </div>
  ),
  // Four ways a payment can go wrong, tried one after another.
  'quality-engineer': (
    <div className="cr-trial">
      <div className="cr-phone cr-tested"><To /><Amount /><Fee /><Go>Send</Go>
        <span className="cr-say1 cr-warn" style={{ '--i': 0 }}><em>Enter Amount</em></span>
        <span className="cr-say2 cr-warn" style={{ '--i': 1 }}><em>Check Address</em></span>
        <span className="cr-say3 cr-warn" style={{ '--i': 2 }}><em>You're Offline</em></span>
        <span className="cr-say4 cr-warn" style={{ '--i': 3 }}><em>Sent Once</em></span>
      </div>
      <ul>{['Empty Amount', 'Wrong Address', 'Lost Connection', 'Double Tap'].map((t, i) => <li key={t} style={{ '--i': i }}><span className="cr-check"><Mark /></span><em>{t}</em></li>)}</ul>
    </div>
  ),
}

export default scenes
