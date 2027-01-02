import { useEffect, useState } from 'react'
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
import { popularProducts } from './data/popularProducts.js'
import { useCart } from './context/useCart.js'
import './App.css'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [pendingOrder, setPendingOrder] = useState(null)
  const { addItem, clearCart, setDrawerOpen } = useCart()

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(nextPath) {
    window.history.pushState({ from: path }, '', nextPath)
    setPath(nextPath)
    setDrawerOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function placeOrder(delivery) {
    const reference = `OYD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    setPendingOrder({ ...delivery, reference })
    clearCart()
    navigate('/order-confirmation')
  }

  const productSlug = path.match(/^\/products\/([^/]+)\/?$/)?.[1]
  const product = popularProducts.find((item) => item.slug === productSlug && item.sizes && item.colours)
  const page = path.replace(/\/$/, '') || '/'
  let content

  if (product) content = <ProductDetails product={product} onBack={() => window.history.state?.from ? window.history.back() : navigate('/')} onAddToCart={addItem} />
  else if (productSlug) content = <main className="details-page"><div className="details-inner"><h1>Product customization is not available yet.</h1><button className="back-to-shop" type="button" onClick={() => navigate('/')}>Return to shop</button></div></main>
  else if (page === '/cart') content = <CartPage navigate={navigate} />
  else if (page === '/checkout') content = <CheckoutPage navigate={navigate} onPlaceOrder={placeOrder} />
  else if (page === '/order-confirmation') content = pendingOrder ? <OrderConfirmation order={pendingOrder} onDone={() => navigate('/')} /> : <CartPage navigate={navigate} />
  else content = <main><Hero /><CategoryShowcase /><PopularProducts onCustomize={(item) => item.sizes && navigate(`/products/${item.slug}`)} /><ProductShowcase /></main>

  return <><Navbar navigate={navigate} /><>{content}</><Footer /><MiniCartDrawer navigate={navigate} /></>
}

