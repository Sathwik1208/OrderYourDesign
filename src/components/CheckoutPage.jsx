import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCart } from '../context/useCart.js'
import { DeliveryAddressForm } from './DeliveryAddressForm.jsx'
import { PaymentOptions } from './PaymentOptions.jsx'
import { CheckoutReview } from './CheckoutReview.jsx'

const initialAddress = { fullName: '', mobile: '', email: '', pinCode: '', state: '', city: '', house: '', street: '', landmark: '', addressType: 'Home' }

function validate(values) {
  const errors = {}
  for (const field of ['fullName', 'mobile', 'email', 'pinCode', 'state', 'city', 'house', 'street']) {
    if (!values[field]?.trim()) errors[field] = 'This field is required.'
  }
  if (values.mobile?.trim() && !/^[6-9]\d{9}$/.test(values.mobile.trim())) errors.mobile = 'Enter a valid 10-digit Indian mobile number.'
  if (values.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.pinCode?.trim() && !/^\d{6}$/.test(values.pinCode.trim())) errors.pinCode = 'Enter a valid 6-digit PIN code.'
  return errors
}

export function CheckoutPage({ navigate, onPlaceOrder, addressDraft, onAddressDraftChange }) {
  const { cart, subtotal } = useCart()
  const [values, setValues] = useState(() => ({ ...initialAddress, ...addressDraft }))
  const [errors, setErrors] = useState({})
  const [payment, setPayment] = useState('cod')
  const [busy, setBusy] = useState(false)

  function updateField(name, value) {
    const next = { ...values, [name]: value }
    setValues(next)
    onAddressDraftChange(next)
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    if (busy) return
    if (!cart.length) { navigate('/cart'); return }
    const nextErrors = validate(values)
    if (payment !== 'cod') nextErrors.payment = 'Online payment is coming soon. Select Cash on Delivery to continue.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setBusy(true)
    const result = onPlaceOrder({ ...values, payment })
    if (!result?.ok) {
      setBusy(false)
      setErrors((current) => ({ ...current, order: result?.message || 'The simulated order could not be saved. Please try again.' }))
    }
  }

  if (!cart.length) return <main className="commerce-page"><div className="empty-cart"><h1>Your cart is empty.</h1><button className="button-dark" type="button" onClick={() => navigate('/')}>Continue shopping <ArrowRight size={15} /></button></div></main>

  return <main className="commerce-page"><div className="commerce-inner"><button className="back-to-shop" type="button" onClick={() => navigate('/cart')}><ArrowLeft size={15} /> Back to cart</button><div className="commerce-heading"><div><p className="eyebrow">Almost yours</p><h1>Checkout</h1></div><span>Frontend demo / no payment collected</span></div><form className="checkout-columns" onSubmit={submit} noValidate><div className="checkout-left"><DeliveryAddressForm values={values} errors={errors} onChange={updateField} /><PaymentOptions value={payment} onChange={(value) => { setPayment(value); setErrors((current) => ({ ...current, payment: "" })) }} error={errors.payment} /></div><aside className="checkout-right"><CheckoutReview cart={cart} subtotal={subtotal} /><button className="button-dark place-order" type="submit" disabled={busy}>{busy ? 'Preparing confirmation...' : 'Place simulated order'} <ArrowRight size={15} /></button>{errors.order && <p className="field-error" role="alert">{errors.order}</p>}<p className="checkout-disclaimer">This is a frontend simulation. No real order or payment will be processed.</p></aside></form></div></main>
}


