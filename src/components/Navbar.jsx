import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Order Your Design home">
        <span className="brand-mark">oy</span><span>order your design</span>
      </a>
      <nav className={`nav-links${open ? ' is-open' : ''}`} aria-label="Main navigation">
        <a href="#shop" onClick={() => setOpen(false)}>Shop</a>
        <a href="#how-it-works" onClick={() => setOpen(false)}>How it works</a>
        <a href="#about" onClick={() => setOpen(false)}>Our story</a>
        <a className="nav-cta" href="#shop" onClick={() => setOpen(false)}>Start creating <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  )
}
