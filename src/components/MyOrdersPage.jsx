import { useState } from 'react'
import { ArrowLeft, ArrowRight, PackageOpen } from 'lucide-react'
import { readOrders } from '../services/simulatedOrderStore.js'
import { CartThumbnail } from './CartThumbnail.jsx'
import { OrderStatusBadge } from './OrderStatusTracker.jsx'

const money = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
const date = (value) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))

export function MyOrdersPage({ navigate }) {
  const [orders] = useState(readOrders)
  return <main className="commerce-page"><div className="commerce-inner"><button className="back-to-shop" type="button" onClick={() => navigate('/')}><ArrowLeft size={15} /> Continue shopping</button><div className="commerce-heading"><div><p className="eyebrow">Your OYD account</p><h1>My orders</h1></div><span>{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span></div>{orders.length ? <div className="my-orders-list">{orders.map((order) => <article className="my-order-card" key={order.reference}><div className="my-order-top"><div><span className="order-ref-label">Order reference</span><strong>{order.reference}</strong></div><OrderStatusBadge status={order.status} /></div><p className="my-order-date">Placed {date(order.createdAt)}</p><div className="my-order-products">{order.items.map((item) => <div className="my-order-product" key={item.id}><CartThumbnail item={item} /><div><strong>{item.name}</strong><span>Qty {item.quantity}</span></div></div>)}</div><div className="my-order-bottom"><span>{order.items.length} product{order.items.length === 1 ? '' : 's'} · {order.payment === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</span><strong>{money(order.total)}</strong><button className="text-link" type="button" onClick={() => navigate(`/my-orders/${order.reference}`)}>View details <ArrowRight size={14} /></button></div></article>)}</div> : <section className="orders-empty"><span className="empty-cart-icon"><PackageOpen size={24} /></span><p className="eyebrow">A fresh start</p><h2>No orders yet</h2><p>Your simulated orders will appear here after checkout.</p><button className="button-dark" type="button" onClick={() => navigate('/')}>Start shopping <ArrowRight size={15} /></button></section>}</div></main>
}
