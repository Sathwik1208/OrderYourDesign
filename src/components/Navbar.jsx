import { useState } from 'react'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/useCart.js'

export function Navbar({ navigate }) {
  const [open, setOpen] = useState(false)
  const { cartCount, setDrawerOpen } = useCart()
  function go(event, path) { event.preventDefault(); setOpen(false); navigate(path) }
  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={(event) => go(event, '/')} aria-label="Order Your Design home"><span className="brand-mark">oy</span><span>order your design</span></a>
      <nav className={`nav-links${open ? ' is-open' : ''}`} aria-label="Main navigation">
        <a href="/#shop" onClick={() => setOpen(false)}>Shop</a><a href="/#categories" onClick={() => setOpen(false)}>Categories</a><a href="/#about" onClick={() => setOpen(false)}>Our story</a>
        <a href="/my-orders" onClick={(event) => go(event, '/my-orders')}>My orders</a><a className="admin-nav-link" href="/admin/orders" onClick={(event) => go(event, '/admin/orders')}>Admin demo</a>
        <button className="nav-cart" type="button" aria-label={`Open cart, ${cartCount} items`} onClick={() => { setDrawerOpen(true); setOpen(false) }}><ShoppingBag size={18} /><span>Cart</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
        <a className="nav-cta" href="/#shop" onClick={() => setOpen(false)}>Start creating <ArrowUpRight size={15} /></a>
      </nav>
      <div className="mobile-header-actions"><button className="mobile-cart" type="button" aria-label={`Open cart, ${cartCount} items`} onClick={() => setDrawerOpen(true)}><ShoppingBag size={19} />{cartCount > 0 && <b>{cartCount}</b>}</button><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button></div>
    </header>
  )
}
