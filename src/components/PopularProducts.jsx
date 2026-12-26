import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { popularProducts } from '../data/popularProducts.js'

function PopularProductCard({ product, onCustomize }) {
  return (
    <article className="popular-card">
      <div className="popular-image-wrap">
        <img className="popular-image" src={product.image} alt={product.alt} loading="lazy" />
        {product.badge && <span className="popular-badge">{product.badge}</span>}
      </div>
      <div className="popular-card-details">
        <div className="popular-card-heading">
          <h3>{product.name}</h3>
          <p>Starting at <strong>{product.price}</strong></p>
        </div>
        <button className="popular-customize" type="button" onClick={() => onCustomize(product.name)}>
          Customize <ArrowUpRight size={15} />
        </button>
      </div>
    </article>
  )
}

export function PopularProducts() {
  const [selectedProduct, setSelectedProduct] = useState('')

  return (
    <section className="popular-section" id="popular" aria-labelledby="popular-title">
      <div className="section-inner">
        <div className="section-heading popular-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Loved by the OYD community</div>
            <h2 id="popular-title">Popular <em>right now.</em></h2>
          </div>
          <p>Good things, made even better with your own design. Pick a favorite to make it yours.</p>
        </div>
        <div className="popular-grid">
          {popularProducts.map((product) => (
            <PopularProductCard key={product.name} product={product} onCustomize={setSelectedProduct} />
          ))}
        </div>
        <p className="customize-feedback" role="status" aria-live="polite">
          {selectedProduct ? `Customization for ${selectedProduct} is coming soon.` : ''}
        </p>
      </div>
    </section>
  )
}
