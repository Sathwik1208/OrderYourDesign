import { useEffect, useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { CartThumbnail } from './CartThumbnail.jsx'

const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export function OrderConfirmation({ order, onDone, onConfirmed }) {
  const announced = useRef(false)
  useEffect(() => {
    if (order?.reference && onConfirmed && !announced.current) {
      announced.current = true
      onConfirmed(order.reference)
    }
  }, [order?.reference, onConfirmed])

  if (!order) return <main className="commerce-page"><section className="order-confirmation"><p className="eyebrow">Confirmation unavailable</p><h1>Your demo order details expired.</h1><p className="confirmation-note">No valid simulated order was found in this browser session.</p><button className="button-dark" type="button" onClick={onDone}>Continue shopping <ArrowRight size={15} /></button></section></main>

  const address = [order.house, order.street, order.landmark, `${order.city}, ${order.state} ${order.pinCode}`].filter(Boolean).join(', ')
  return <main className="commerce-page"><section className="order-confirmation"><span className="confirmation-mark"><Check size={28} /></span><p className="eyebrow">Simulated order confirmation</p><h1>Thank you for your order!</h1><p className="confirmation-note">This is a frontend simulation. No real order was submitted and no payment was processed.</p><div className="order-reference-block"><span>Temporary order reference</span><strong className="order-reference">{order.reference}</strong></div><div className="confirmation-details"><div><span>Customer</span><strong>{order.fullName}<br />{order.mobile} / {order.email}</strong></div><div><span>Delivery address ({order.addressType})</span><strong>{address}</strong></div><div><span>Payment method</span><strong>{order.payment === 'cod' ? 'Cash on Delivery (simulated)' : 'Online Payment (coming soon)'}</strong></div></div><section className="confirmation-products"><h2>Order summary</h2>{order.items.map((item) => <article className="confirmation-item" key={item.id}><CartThumbnail item={item} /><div><strong>{item.name}</strong><span>Size {item.size} / {item.colour} / Qty {item.quantity}</span>{item.customization?.text && <span>Custom text: “{item.customization.text}”</span>}{item.customization?.imageId && <span>Uploaded design included</span>}</div><b>{money(item.unitPrice * item.quantity)}</b></article>)}<div className="confirmation-total"><span>Total / Free shipping</span><strong>{money(order.total)}</strong></div></section><button className="button-dark" type="button" onClick={onDone}>Continue shopping <ArrowRight size={15} /></button></section></main>
}
