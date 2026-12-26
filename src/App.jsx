import { Footer } from './components/Footer.jsx'
import { CategoryShowcase } from './components/CategoryShowcase.jsx'
import { Hero } from './components/Hero.jsx'
import { Navbar } from './components/Navbar.jsx'
import { ProductShowcase } from './components/ProductShowcase.jsx'
import { PopularProducts } from './components/PopularProducts.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CategoryShowcase />
        <PopularProducts />
        <ProductShowcase />
      </main>
      <Footer />
    </>
  )
}



