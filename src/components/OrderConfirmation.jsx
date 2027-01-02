import { ArrowRight, Check } from 'lucide-react'

export function OrderConfirmation({ order, onDone }) {
  return <main className="commerce-page"><section className="order-confirmation"><span className="confirmation-mark"><Check size={28} /></span><p className="eyebrow">Demo checkout complete</p><h1>Thank you, {order?.fullName?.split(' ')[0] || 'there'}.</h1><p>Your simulated order reference is</p><strong className="order-reference">{order?.reference}</strong><p className="confirmation-note">This is a preview only. No real order has been submitted and no payment has been processed.</p><button className="button-dark" type="button" onClick={onDone}>Continue shopping <ArrowRight size={15} /></button></section></main>
}

