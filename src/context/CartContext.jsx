import { useEffect, useRef, useState } from 'react'
import { CartContext } from './cartStore.js'
import { deleteCustomizationImage, saveCustomizationImage } from '../services/customizationImageStore.js'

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

function imageIds(items) {
  return new Set(items.map((item) => item.customization?.imageId).filter(Boolean))
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [storageNotice, setStorageNotice] = useState('')
  const migrationPromise = useRef(null)

  useEffect(() => {
    let active = true
    if (!migrationPromise.current) {
      migrationPromise.current = (async () => {
        const current = readCart()
        let changed = false
        const migrated = []
        for (const item of current) {
          const legacyImage = item.customization?.image
          if (!legacyImage?.startsWith('data:image/')) { migrated.push(item); continue }
          try {
            const imageId = await saveCustomizationImage(legacyImage, item.customization.imageId)
            const { image: _oldImage, ...rest } = item.customization
            migrated.push({ ...item, customization: { ...rest, imageId } })
            changed = true
          } catch { migrated.push(item) }
        }
        if (changed) {
          try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated)) }
          catch { throw new Error('An older design was saved, but cart details could not be updated. Your original cart data was kept.') }
        }
        return migrated
      })()
    }
    migrationPromise.current.then((migrated) => {
      if (!active) return
      setCart(migrated)
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated)) }
      catch { setStorageNotice('Cart details could not be saved in this browser. Your current cart is still available until you leave this page.') }
    }).catch((error) => {
      if (active) setStorageNotice(error instanceof Error ? error.message : 'An older design could not be migrated. Its original cart data was kept.')
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)) }
    catch { setStorageNotice('Cart details could not be saved in this browser. Your current cart is still available until you leave this page.') }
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
      setStorageNotice('')
      setDrawerOpen(true)
      return { ok: true }
    } catch { return { ok: false, message: 'Cart details could not be saved in this browser. Your existing cart was left unchanged.' } }
  }

  function updateQuantity(id, quantity) {
    const next = cart.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(99, Number(quantity) || 1)) } : item)
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setCart(next) }
    catch { setStorageNotice('Quantity could not be saved. Please try again.') }
  }

  function removeItem(id) {
    const removed = cart.find((item) => item.id === id)
    const next = cart.filter((item) => item.id !== id)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setCart(next)
      const imageId = removed?.customization?.imageId
      if (imageId && !imageIds(next).has(imageId)) deleteCustomizationImage(imageId).catch(() => setStorageNotice('The cart item was removed, but its unused design image could not be cleaned up.'))
    } catch { setStorageNotice('The item could not be removed from saved cart data. Please try again.') }
  }

  function clearCart({ preserveCustomizationImages = false } = {}) {
    const ids = imageIds(cart)
    try {
      window.localStorage.setItem(STORAGE_KEY, '[]')
      setCart([])
      if (!preserveCustomizationImages) ids.forEach((imageId) => deleteCustomizationImage(imageId).catch(() => setStorageNotice('Cart cleared, but an unused design image could not be cleaned up.')))
    } catch { setStorageNotice('The cart could not be cleared in this browser. Please try again.') }
  }
  const value = { cart, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), subtotal: cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), drawerOpen, setDrawerOpen, storageNotice, addItem, updateQuantity, removeItem, clearCart }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

