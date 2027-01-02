import { useMemo, useState } from 'react'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { canTransitionOrder, ORDER_STATUSES, readOrders, updateOrderStatus } from '../services/simulatedOrderStore.js'
import { OrderStatusBadge } from './OrderStatusTracker.jsx'

const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
const date = (value) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(value))
const filters = ['All orders', ...ORDER_STATUSES]

export function AdminOrdersPage({ navigate }) {
  const [orders, setOrders] = useState(readOrders)
  const [filter, setFilter] = useState('All orders')
  const [message, setMessage] = useState('')
  const visibleOrders = useMemo(() => filter === 'All orders' ? orders : orders.filter((order) => (order.status || 'Placed') === filter), [orders, filter])
  const stats = [
    ['Total orders', orders.length],
    ['New orders', orders.filter((order) => (order.status || 'Placed') === 'Placed').length],
    ['In production', orders.filter((order) => ['Confirmed', 'Printing'].includes(order.status)).length],
    ['Shipped', orders.filter((order) => order.status === 'Shipped').length],
    ['Delivered', orders.filter((order) => order.status === 'Delivered').length],
  ]

  function changeStatus(order, nextStatus) {
    if (nextStatus === 'Cancelled' && !window.confirm(`Cancel order ${order.reference}? This status cannot be reversed.`)) return
    const result = updateOrderStatus(order.reference, nextStatus)
    if (!result.ok) { setMessage(result.message); return }
    setOrders((current) => current.map((item) => item.reference === result.order.reference ? result.order : item))
    setMessage(`${order.reference} updated to ${nextStatus}.`)
  }

  function refreshOrders() { setOrders(readOrders()); setMessage('Orders refreshed from this browser storage.') }

  return <main className="commerce-page"><div className="commerce-inner"><div className="admin-demo-banner"><strong>Demo admin area</strong><span>This dashboard is not protected by authentication. Status changes are saved only in this browser.</span></div><div className="commerce-heading admin-heading"><div><p className="eyebrow">OYD / Operations</p><h1>Order management</h1></div><button className="admin-refresh" type="button" onClick={refreshOrders}><RefreshCw size={14} /> Refresh</button></div><div className="admin-stats">{stats.map(([label, value]) => <article className="admin-stat" key={label}><span>{label}</span><strong>{value}</strong></article>)}</div><div className="admin-list-heading"><div><h2>Orders</h2><p>Review simulated orders and move them through production.</p></div><label>Filter<select value={filter} onChange={(event) => setFilter(event.target.value)}>{filters.map((status) => <option key={status}>{status}</option>)}</select></label></div>{visibleOrders.length ? <div className="admin-table-wrap"><table className="admin-orders-table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Product</th><th>Total</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead><tbody>{visibleOrders.map((order) => { const status = order.status || 'Placed'; const allowed = ORDER_STATUSES.filter((next) => canTransitionOrder(status, next)); return <tr key={order.reference}><td data-label="Order"><strong>{order.reference}</strong></td><td data-label="Customer">{order.fullName}</td><td data-label="Date">{date(order.createdAt)}</td><td data-label="Product">{order.items[0]?.name}{order.items.length > 1 ? ` +${order.items.length - 1} more` : ''}</td><td data-label="Total">{money(order.total)}</td><td data-label="Payment">{order.payment === 'cod' ? 'COD' : 'Online'}</td><td data-label="Status"><OrderStatusBadge status={status} /></td><td data-label="Actions"><div className="admin-actions"><button type="button" className="admin-view" onClick={() => navigate(`/my-orders/${order.reference}`)}>Details <ArrowRight size={12} /></button>{allowed.length > 0 && <select aria-label={`Update ${order.reference} status`} value="" onChange={(event) => changeStatus(order, event.target.value)}><option value="" disabled>Update status</option>{allowed.map((next) => <option key={next} value={next}>{next}</option>)}</select>}</div></td></tr> })}</tbody></table></div> : <section className="orders-empty"><p className="eyebrow">No matching orders</p><h2>{orders.length ? 'Try another status filter.' : 'Orders will appear here.'}</h2></section>}{message && <p className="admin-feedback" role="status">{message}</p>}</div></main>
}
