import { useEffect, useState } from 'react'
import { Footer } from './components/Footer.jsx'
import { CategoryShowcase } from './components/CategoryShowcase.jsx'
import { Hero } from './components/Hero.jsx'
import { Navbar } from './components/Navbar.jsx'
import { ProductShowcase } from './components/ProductShowcase.jsx'
import { PopularProducts } from './components/PopularProducts.jsx'
import { ProductDetails } from './components/ProductDetails.jsx'
import { popularProducts } from './data/popularProducts.js'
import './App.css'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(nextPath) {
    window.history.pushState({ from: path }, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function addToCart(item) {
    try {
      const cart = JSON.parse(window.localStorage.getItem('oyd-cart') || '[]')
      window.localStorage.setItem('oyd-cart', JSON.stringify([...cart, item]))
      return { ok: true }
    } catch {
      return { ok: false, message: 'Your cart could not be saved. The image may be too large; remove it and try again.' }
    }
  }

  const productSlug = path.match(/^\/products\/([^/]+)\/?$/)?.[1]
  const product = popularProducts.find((item) => item.slug === productSlug && item.sizes && item.colours)

  if (productSlug && !product) {
    return (
      <>
        <Navbar />
        <main className="details-page"><div className="details-inner"><h1>Product customization is not available yet.</h1><button className="back-to-shop" type="button" onClick={() => navigate('/')}>Return to shop</button></div></main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        {product ? (
          <ProductDetails product={product} onBack={() => window.history.state?.from ? window.history.back() : navigate('/')} onAddToCart={addToCart} />
        ) : (
          <>
            <Hero />
            <CategoryShowcase />
            <PopularProducts onCustomize={(item) => item.sizes && navigate(`/products/${item.slug}`)} />
            <ProductShowcase />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
