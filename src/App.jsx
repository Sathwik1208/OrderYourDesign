import { useEffect, useRef, useState } from 'react'
import { CartPage } from './components/CartPage.jsx'
import { CheckoutPage } from './components/CheckoutPage.jsx'
import { Footer } from './components/Footer.jsx'
import { CategoryShowcase } from './components/CategoryShowcase.jsx'
import { Hero } from './components/Hero.jsx'
import { Navbar } from './components/Navbar.jsx'
import { ProductShowcase } from './components/ProductShowcase.jsx'
import { PopularProducts } from './components/PopularProducts.jsx'
import { ProductDetails } from './components/ProductDetails.jsx'
import { OrderConfirmation } from './components/OrderConfirmation.jsx'
import { MiniCartDrawer } from './components/MiniCartDrawer.jsx'
import { MyOrdersPage } from './components/MyOrdersPage.jsx'
import { OrderDetailsPage } from './components/OrderDetailsPage.jsx'
import { AdminOrdersPage } from './components/AdminOrdersPage.jsx'
import { getOrder } from './services/simulatedOrderStore.js'
import { popularProducts } from './data/popularProducts.js'
import { useCart } from './context/useCart.js'
import { isValidSimulatedOrder, markSimulatedOrderCartCleared, readSimulatedOrder, saveSimulatedOrder } from './services/simulatedOrderStore.js'
import './App.css'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [pendingOrder, setPendingOrder] = useState(() => {
    const navigationOrder = window.history.state?.order
    const storedOrder = readSimulatedOrder()
    if (isValidSimulatedOrder(navigationOrder) && storedOrder?.reference === navigationOrder.reference) return storedOrder
    return isValidSimulatedOrder(navigationOrder) ? navigationOrder : storedOrder
  })
  const orderStarted = useRef(false)
  const [addressDraft, setAddressDraft] = useState({})
  const { cart, subtotal, addItem, clearCart, setDrawerOpen } = useCart()

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(nextPath, extraState = {}) {
    const safePath = nextPath === '/checkout' && !cart.length ? '/cart' : nextPath
    window.history.pushState({ from: path, ...extraState }, '', safePath)
    setPath(safePath)
    setDrawerOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function placeOrder(delivery) {
    if (!cart.length || delivery.payment !== 'cod' || orderStarted.current) return { ok: false, message: 'The simulated order could not be started. Please review your cart and try again.' }
    orderStarted.current = true
    const reference = `OYD-${window.crypto?.randomUUID?.().slice(0, 8).toUpperCase() || Math.random().toString(36).slice(2, 10).toUpperCase()}`
    const order = { ...delivery, reference, items: cart.map((item) => ({ ...item })), subtotal, shipping: 0, discount: 0, total: subtotal, createdAt: new Date().toISOString(), cartClearedAt: '' }
    try {
      saveSimulatedOrder(order)
      setPendingOrder(order)
      navigate('/order-confirmation', { order })
      return { ok: true }
    } catch (error) {
      orderStarted.current = false
      return { ok: false, message: error instanceof Error ? `Confirmation could not be saved: ${error.message}` : 'Confirmation could not be saved. Your cart is unchanged.' }
    }
  }

  function confirmOrder(reference) {
    if (!pendingOrder || pendingOrder.reference !== reference || pendingOrder.cartClearedAt) return
    try {
      const markedOrder = markSimulatedOrderCartCleared(pendingOrder)
      setPendingOrder(markedOrder)
      clearCart({ preserveCustomizationImages: true })
      orderStarted.current = false
    } catch { /* keep cart intact if confirmation state cannot be saved */ }
  }

  const productSlug = path.match(/^\/products\/([^/]+)\/?$/)?.[1]
  const orderId = path.match(/^\/my-orders\/([^/]+)\/?$/)?.[1]
  const product = popularProducts.find((item) => item.slug === productSlug && item.sizes && item.colours)
  const page = path.replace(/\/$/, '') || '/'
  let content

  if (product) content = <ProductDetails product={product} onBack={() => window.history.state?.from ? window.history.back() : navigate('/')} onAddToCart={addItem} />
  else if (productSlug) content = <main className="details-page"><div className="details-inner"><h1>Product customization is not available yet.</h1><button className="back-to-shop" type="button" onClick={() => navigate('/')}>Return to shop</button></div></main>
  else if (page === '/cart') content = <CartPage navigate={navigate} />
  else if (page === '/my-orders') content = <MyOrdersPage navigate={navigate} />
  else if (orderId) content = <OrderDetailsPage order={getOrder(decodeURIComponent(orderId))} navigate={navigate} />
  else if (page === '/admin/orders') content = <AdminOrdersPage navigate={navigate} />
  else if (page === '/checkout') content = cart.length ? <CheckoutPage navigate={navigate} onPlaceOrder={placeOrder} addressDraft={addressDraft} onAddressDraftChange={setAddressDraft} /> : <CartPage navigate={navigate} />
  else if (page === '/order-confirmation') {
    const order = isValidSimulatedOrder(pendingOrder) ? pendingOrder : readSimulatedOrder()
    content = order ? <OrderConfirmation order={order} onDone={() => navigate('/')} onConfirmed={confirmOrder} /> : <OrderConfirmation order={null} onDone={() => navigate('/')} />
  } else content = <main><Hero /><CategoryShowcase /><PopularProducts onCustomize={(item) => item.sizes && navigate(`/products/${item.slug}`)} /><ProductShowcase /></main>

  return <><Navbar navigate={navigate} />{content}<Footer /><MiniCartDrawer navigate={navigate} /></>
}
