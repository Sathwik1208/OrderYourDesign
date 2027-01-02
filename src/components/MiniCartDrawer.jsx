import { useEffect } from 'react'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/useCart.js'
import { CartThumbnail } from './CartThumbnail.jsx'

const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export function MiniCartDrawer({ navigate }) {
  const { cart, subtotal, drawerOpen, setDrawerOpen, removeItem, storageNotice } = useCart()
  useEffect(() => {
    if (!drawerOpen) return undefined
    function onKeyDown(event) { if (event.key === 'Escape') setDrawerOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen, setDrawerOpen])
  if (!drawerOpen) return null
  return (
    <div className="cart-drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDrawerOpen(false) }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="mini-cart-title">
        <header className="cart-drawer-header"><div><span className="eyebrow">OYD · Your bag</span><h2 id="mini-cart-title">Added to your cart</h2></div><button className="drawer-close" type="button" aria-label="Close cart" onClick={() => setDrawerOpen(false)}><X size={20} /></button></header>
        {storageNotice && <p className="cart-storage-notice" role="status">{storageNotice}</p>}<div className="mini-cart-items">
          {cart.slice().reverse().map((item) => <article className="mini-cart-item" key={item.id}><CartThumbnail item={item} /><div className="mini-cart-copy"><strong>{item.name}</strong><span>Size {item.size} / {item.colour}</span>{item.customization?.text && <span>Text: “{item.customization.text}”</span>}<span>Unit {money(item.unitPrice)} / Qty {item.quantity} / Subtotal {money(item.unitPrice * item.quantity)}</span></div><button className="icon-button" type="button" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.id)}><Trash2 size={15} /></button></article>)}
        </div>
        <div className="mini-cart-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping is free for now.</p><button className="button-dark drawer-primary" type="button" onClick={() => { setDrawerOpen(false); navigate('/cart') }}>View cart <ArrowRight size={15} /></button><button className="drawer-secondary" type="button" onClick={() => setDrawerOpen(false)}>Continue shopping</button><button className="drawer-checkout" type="button" onClick={() => { setDrawerOpen(false); navigate('/checkout') }}>Proceed to checkout</button></div>
      </aside>
      <span className="sr-only" role="status"><ShoppingBag size={1} /> Cart updated</span>
    </div>
  )
}






