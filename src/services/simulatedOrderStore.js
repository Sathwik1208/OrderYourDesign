export const LAST_ORDER_KEY = 'oyd_last_simulated_order'
export const ORDERS_KEY = 'oyd_orders'
export const ORDER_STATUSES = ['Placed', 'Confirmed', 'Printing', 'Shipped', 'Delivered', 'Cancelled']

const TRANSITIONS = {
  Placed: ['Confirmed', 'Cancelled'],
  Confirmed: ['Printing', 'Cancelled'],
  Printing: ['Shipped', 'Cancelled'],
  Shipped: ['Delivered'],
  Delivered: [],
  Cancelled: [],
}

export function isValidSimulatedOrder(order) {
  if (!order || typeof order !== 'object') return false
  if (typeof order.reference !== 'string' || !/^OYD-[A-Z0-9-]{6,24}$/.test(order.reference)) return false
  if (!Array.isArray(order.items) || order.items.length === 0) return false
  if (![order.subtotal, order.shipping, order.discount, order.total].every((value) => Number.isFinite(value) && value >= 0)) return false
  if (typeof order.createdAt !== 'string' || Number.isNaN(Date.parse(order.createdAt))) return false
  if (order.items.some((item) => !item || typeof item.name !== 'string' || !Number.isFinite(item.unitPrice) || item.unitPrice < 0 || !Number.isInteger(item.quantity) || item.quantity < 1)) return false
  return Math.abs(order.subtotal + order.shipping - order.discount - order.total) <= 0.01
}

function withoutInlineImages(order) {
  return {
    ...order,
    items: order.items.map((item) => {
      const customization = item.customization || {}
      const { image: _inlineImage, ...savedCustomization } = customization
      return { ...item, customization: savedCustomization }
    }),
  }
}

export function readSimulatedOrder() {
  try {
    const order = JSON.parse(window.sessionStorage.getItem(LAST_ORDER_KEY) || 'null')
    return isValidSimulatedOrder(order) ? order : null
  } catch { return null }
}

export function readOrders() {
  try {
    const orders = JSON.parse(window.localStorage.getItem(ORDERS_KEY) || '[]')
    if (!Array.isArray(orders)) return []
    return orders.filter(isValidSimulatedOrder).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  } catch { return [] }
}

export function getOrder(orderId) {
  return readOrders().find((order) => order.reference === orderId) || null
}

export function saveSimulatedOrder(order) {
  if (!isValidSimulatedOrder(order)) throw new Error('Order details are incomplete and could not be saved. Your cart is unchanged.')
  const cleanOrder = withoutInlineImages(order)
  const orders = readOrders()
  const existing = orders.find((item) => item.reference === cleanOrder.reference)
  const record = existing
    ? { ...existing, ...cleanOrder, status: existing.status || 'Placed', statusHistory: existing.statusHistory || [{ status: 'Placed', changedAt: existing.createdAt }] }
    : { ...cleanOrder, status: 'Placed', statusHistory: [{ status: 'Placed', changedAt: cleanOrder.createdAt }] }
  const nextOrders = existing ? orders.map((item) => item.reference === record.reference ? record : item) : [record, ...orders]

  const previousOrders = window.localStorage.getItem(ORDERS_KEY)
  const previousConfirmation = window.sessionStorage.getItem(LAST_ORDER_KEY)
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(nextOrders))
    window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(record))
  } catch {
    try {
      if (previousOrders === null) window.localStorage.removeItem(ORDERS_KEY)
      else window.localStorage.setItem(ORDERS_KEY, previousOrders)
      if (previousConfirmation === null) window.sessionStorage.removeItem(LAST_ORDER_KEY)
      else window.sessionStorage.setItem(LAST_ORDER_KEY, previousConfirmation)
    } catch { /* surface original storage failure */ }
    throw new Error('Order details could not be saved in this browser. Your cart was left unchanged.')
  }
  return record
}

export function markSimulatedOrderCartCleared(order) {
  return saveSimulatedOrder({ ...order, cartClearedAt: new Date().toISOString() })
}

export function canTransitionOrder(current, next) {
  return Boolean(TRANSITIONS[current]?.includes(next))
}

export function updateOrderStatus(orderId, nextStatus) {
  const orders = readOrders()
  const order = orders.find((item) => item.reference === orderId)
  if (!order) return { ok: false, message: 'Order not found.' }
  if (!ORDER_STATUSES.includes(nextStatus) || !canTransitionOrder(order.status || 'Placed', nextStatus)) return { ok: false, message: 'That order status transition is not allowed.' }
  const changedAt = new Date().toISOString()
  const updated = { ...order, status: nextStatus, statusHistory: [...(order.statusHistory || [{ status: 'Placed', changedAt: order.createdAt }]), { status: nextStatus, changedAt }] }
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.map((item) => item.reference === orderId ? updated : item)))
    return { ok: true, order: updated }
  } catch { return { ok: false, message: 'The status could not be saved in this browser.' } }
}

export function clearSimulatedOrder() {
  window.sessionStorage.removeItem(LAST_ORDER_KEY)
}
