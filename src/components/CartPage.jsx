import { ArrowLeft, ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/useCart.js'
import { CartThumbnail } from './CartThumbnail.jsx'

const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

function CartLine({ item, updateQuantity, removeItem }) {
  return <article className="cart-line"><CartThumbnail item={item} /><div className="cart-line-info"><h2>{item.name}</h2><p>Size {item.size} <span>·</span> {item.colour}</p><p>{item.customization?.text ? `Custom text: “${item.customization.text}”` : 'Personalized design'}</p>{item.customization?.image && <p>Uploaded artwork included</p>}<button className="cart-remove" type="button" onClick={() => removeItem(item.id)}><Trash2 size={14} /> Remove</button></div><div className="cart-line-price"><span>{money(item.unitPrice)} each</span><strong>{money(item.unitPrice * item.quantity)}</strong><div className="quantity-control"><button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button></div></div></article>
}

export function CartPage({ navigate }) {
  const { cart, cartCount, subtotal, updateQuantity, removeItem, clearCart, storageNotice } = useCart()
  if (!cart.length) return <main className="commerce-page"><div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={25} /></span><p className="eyebrow">Nothing here just yet</p><h1>Your cart is waiting.</h1><p>Find a favourite and make it yours.</p><button className="button-dark" type="button" onClick={() => navigate('/')}>Start shopping <ArrowRight size={15} /></button></div></main>
  return <main className="commerce-page"><div className="commerce-inner"><button className="back-to-shop" type="button" onClick={() => navigate('/')}><ArrowLeft size={15} /> Continue shopping</button><div className="commerce-heading"><div><p className="eyebrow">OYD · Your bag</p><h1>Shopping cart</h1></div><span>{cartCount} {cartCount === 1 ? 'item' : 'items'}</span></div><div className="cart-layout"><section className="cart-lines" aria-label="Cart items">{storageNotice && <p className="cart-storage-notice" role="status">{storageNotice}</p>}{cart.map((item) => <CartLine key={item.id} item={item} updateQuantity={updateQuantity} removeItem={removeItem} />)}<button className="clear-cart" type="button" onClick={clearCart}>Clear cart</button></section><OrderSummary subtotal={subtotal} navigate={navigate} /></div></div></main>
}

export function OrderSummary({ subtotal, navigate, checkoutLabel = 'Proceed to checkout', showCheckoutButton = true }) {
  return <aside className="order-summary"><p className="eyebrow">The details</p><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-row"><span>Shipping</span><span className="free-label">Free</span></div><div className="summary-row"><span>Discount</span><span>{money(0)}</span></div><div className="summary-row summary-total"><strong>Total</strong><strong>{money(subtotal)}</strong></div>{showCheckoutButton && <button className="button-dark summary-button" type="button" onClick={() => navigate('/checkout')}>{checkoutLabel} <ArrowRight size={15} /></button>}<p className="summary-note">Shipping is free for now.</p></aside>
}





