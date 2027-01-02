import { CartThumbnail } from './CartThumbnail.jsx'

const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export function CheckoutReview({ cart, subtotal }) {
  return <section className="checkout-card review-card"><p className="eyebrow">03 / Your order</p><h2>Order summary</h2><div className="review-items">{cart.map((item) => <article className="review-item" key={item.id}><CartThumbnail item={item} /><div className="review-item-copy"><strong>{item.name}</strong><span>Size {item.size} / {item.colour}</span>{item.customization?.imageId && <span>Uploaded design attached</span>}{item.customization?.text && <span>Text: “{item.customization.text}”</span>}<span>Qty {item.quantity} · {money(item.unitPrice)} each</span><b>Item total {money(item.unitPrice * item.quantity)}</b></div></article>)}</div><div className="checkout-totals"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div><span>Shipping</span><strong className="free-label">Free</strong></div><div><span>Discount</span><strong>{money(0)}</strong></div><div className="checkout-grand-total"><span>Total</span><strong>{money(subtotal)}</strong></div></div></section>
}
