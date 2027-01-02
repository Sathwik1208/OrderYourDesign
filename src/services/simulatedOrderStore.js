export const LAST_ORDER_KEY = 'oyd_last_simulated_order'

export function isValidSimulatedOrder(order) {
  if (!order || typeof order !== 'object') return false
  if (typeof order.reference !== 'string' || !/^OYD-[A-Z0-9-]{6,24}$/.test(order.reference)) return false
  if (!Array.isArray(order.items) || order.items.length === 0) return false
  if (![order.subtotal, order.shipping, order.discount, order.total].every((value) => Number.isFinite(value) && value >= 0)) return false
  if (typeof order.createdAt !== 'string' || Number.isNaN(Date.parse(order.createdAt))) return false
  if (order.items.some((item) => !item || typeof item.name !== 'string' || !Number.isFinite(item.unitPrice) || item.unitPrice < 0 || !Number.isInteger(item.quantity) || item.quantity < 1)) return false
  const expectedTotal = order.subtotal + order.shipping - order.discount
  if (Math.abs(expectedTotal - order.total) > 0.01) return false
  return true
}

export function readSimulatedOrder() {
  try {
    const order = JSON.parse(window.sessionStorage.getItem(LAST_ORDER_KEY) || 'null')
    return isValidSimulatedOrder(order) ? order : null
  } catch { return null }
}

export function saveSimulatedOrder(order) {
  if (!isValidSimulatedOrder(order)) throw new Error('Order details are incomplete and could not be saved. Your cart is unchanged.')
  window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order))
}

export function markSimulatedOrderCartCleared(order) {
  const updated = { ...order, cartClearedAt: new Date().toISOString() }
  saveSimulatedOrder(updated)
  return updated
}

export function clearSimulatedOrder() {
  window.sessionStorage.removeItem(LAST_ORDER_KEY)
}
