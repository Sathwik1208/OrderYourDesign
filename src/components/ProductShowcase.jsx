import { ArrowUpRight } from 'lucide-react'
import { products } from '../data/products.js'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <a href="#create" aria-label={`Customize ${product.name}`}>
        <div className="product-image">
          <img src={product.image} alt={product.alt} loading="lazy" />
          <span className="product-tag">{product.tag}</span>
        </div>
        <div className="product-info">
          <div><h3>{product.name}</h3><p>{product.detail}</p></div>
          <span className="product-price">{product.price}</span>
        </div>
      </a>
    </article>
  )
}

export function ProductShowcase() {
  return (
    <section className="products-section" id="shop">
      <div className="section-inner">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> The good stuff</div><h2>Make room for <em>you.</em></h2></div>
          <p>Everyday favorites, waiting for your point of view. Pick a piece and make it yours.</p>
        </div>
        <div className="product-grid">{products.map((product) => <ProductCard key={product.name} product={product} />)}</div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 34 }}><a className="text-link" href="#shop">See all products <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  )
}
