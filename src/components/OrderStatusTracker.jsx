import { Check, Circle } from 'lucide-react'
import { ORDER_STATUSES } from '../services/simulatedOrderStore.js'

export function OrderStatusBadge({ status = 'Placed' }) {
  return <span className={`order-status-badge status-${status.toLowerCase()}`}>{status}</span>
}

export function OrderStatusTracker({ status = 'Placed' }) {
  if (status === 'Cancelled') return <div className="cancelled-order-state"><OrderStatusBadge status={status} /><p>This simulated order was cancelled.</p></div>
  const currentIndex = Math.max(0, ORDER_STATUSES.slice(0, 5).indexOf(status))
  return <ol className="order-status-tracker" aria-label={`Order status: ${status}`}>{ORDER_STATUSES.slice(0, 5).map((step, index) => <li className={index <= currentIndex ? 'complete' : ''} key={step}><span className="status-step-icon">{index < currentIndex ? <Check size={13} /> : <Circle size={9} />}</span><span>{step}</span></li>)}</ol>
}
