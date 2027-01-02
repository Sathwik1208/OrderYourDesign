import { useEffect, useState } from 'react'
import { CartContext } from './cartStore.js'

const STORAGE_KEY = 'oyd-cart'

function readCart() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value.map((item) => ({ ...item, id: item.id || `oyd-${Date.now()}-${Math.random().toString(16).slice(2)}`, quantity: Math.max(1, Number(item.quantity) || 1) })) : []
  } catch { return [] }
}

function configurationKey(item) {
  return JSON.stringify([item.productId, item.size, item.colour, item.customization || {}])
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart)
  const [drawerOpen, setDrawerOpen] = useState(false)
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)) } catch { /* addItem reports storage failures */ }
  }, [cart])

  function addItem(item) {
    const current = readCart()
    const existing = current.find((entry) => configurationKey(entry) === configurationKey(item))
    const next = existing
      ? current.map((entry) => entry.id === existing.id ? { ...entry, quantity: entry.quantity + item.quantity } : entry)
      : [...current, { ...item, id: window.crypto?.randomUUID?.() || `oyd-${Date.now()}-${Math.random().toString(16).slice(2)}` }]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setCart(next)
      setDrawerOpen(true)
      return { ok: true }
    } catch { return { ok: false, message: 'Your cart could not be saved. Try removing the uploaded design or using a smaller image.' } }
  }

  function updateQuantity(id, quantity) { setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(99, Number(quantity) || 1)) } : item)) }
  function removeItem(id) { setCart((current) => current.filter((item) => item.id !== id)) }
  function clearCart() { setCart([]) }

  const value = { cart, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), subtotal: cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), drawerOpen, setDrawerOpen, addItem, updateQuantity, removeItem, clearCart }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
