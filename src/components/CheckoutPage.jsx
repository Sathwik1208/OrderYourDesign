import { useState } from 'react'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import { useCart } from '../context/useCart.js'
import { CartThumbnail } from './CartThumbnail.jsx'
import { OrderSummary } from './CartPage.jsx'

const fields = [
  ['fullName', 'Full name', true], ['mobile', 'Mobile number', true], ['email', 'Email address', true],
  ['address1', 'Address line 1', true], ['address2', 'Address line 2', false], ['city', 'City', true],
  ['state', 'State', true], ['pinCode', 'PIN code', true],
]
const initial = Object.fromEntries(fields.map(([key]) => [key, '']))

export function CheckoutPage({ navigate, onPlaceOrder }) {
  const { cart, subtotal, storageNotice } = useCart()
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [payment, setPayment] = useState('cod')

  function submit(event) {
    event.preventDefault()
    const next = {}
    for (const [key, label, required] of fields) if (required && !form[key].trim()) next[key] = `${label} is required.`
    if (form.mobile && !/^[6-9]\d{9}$/.test(form.mobile.trim())) next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.pinCode && !/^\d{6}$/.test(form.pinCode.trim())) next.pinCode = 'Enter a valid 6-digit PIN code.'
    setErrors(next)
    if (!Object.keys(next).length) onPlaceOrder({ ...form, payment })
  }

  if (!cart.length) return <main className="commerce-page"><div className="empty-cart"><h1>Your cart is empty.</h1><button className="button-dark" type="button" onClick={() => navigate('/')}>Continue shopping <ArrowRight size={15} /></button></div></main>
  return <main className="commerce-page"><div className="commerce-inner"><button className="back-to-shop" type="button" onClick={() => navigate('/cart')}><ArrowLeft size={15} /> Back to cart</button><div className="commerce-heading"><div><p className="eyebrow">Almost yours</p><h1>Checkout</h1></div><span>Secure details</span></div><div className="checkout-layout"><form className="checkout-form" onSubmit={submit} noValidate><section className="checkout-card"><p className="eyebrow">01 · Delivery</p><h2>Where should we send it?</h2><div className="delivery-grid">{fields.map(([key, label, required]) => <label className={`delivery-field${key.startsWith('address') ? ' delivery-wide' : ''}`} key={key}>{label}{required && <span> *</span>}<input type={key === 'email' ? 'email' : 'text'} inputMode={key === 'mobile' || key === 'pinCode' ? 'numeric' : undefined} autoComplete={key === 'address1' ? 'address-line1' : key === 'address2' ? 'address-line2' : key === 'pinCode' ? 'postal-code' : key} value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} aria-invalid={Boolean(errors[key])} />{errors[key] && <small role="alert">{errors[key]}</small>}</label>)}</div></section><section className="checkout-card payment-card"><p className="eyebrow">02 · Payment</p><h2>Choose a payment option</h2><label className="payment-choice"><input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} /> Cash on Delivery <span>Coming soon</span></label><label className="payment-choice"><input type="radio" name="payment" checked={payment === 'online'} onChange={() => setPayment('online')} /> Online payment <span>Coming soon</span></label><p className="payment-placeholder"><ShieldCheck size={15} /> Payment integration will be added later. No payment details are collected.</p></section><button className="button-dark place-order" type="submit">Place order <ArrowRight size={15} /></button></form><aside className="checkout-review"><OrderSummary subtotal={subtotal} navigate={navigate} showCheckoutButton={false} /><section className="review-items">{storageNotice && <p className="cart-storage-notice" role="status">{storageNotice}</p>}<h2>In your order</h2>{cart.map((item) => <div className="review-item" key={item.id}><CartThumbnail item={item} /><div><strong>{item.name}</strong><span>Size {item.size} / {item.colour} / Qty {item.quantity}</span><span>Unit {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(item.unitPrice)} / Subtotal {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(item.unitPrice * item.quantity)}</span>{item.customization?.text && <span>Text: “{item.customization.text}”</span>}</div></div>)}</section></aside></div></div></main>
}







