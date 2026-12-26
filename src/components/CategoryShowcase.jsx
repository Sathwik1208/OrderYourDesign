import { ArrowUpRight } from 'lucide-react'
import { categories } from '../data/categories.js'

function CategoryCard({ category }) {
  return (
    <a className="category-card" href="#shop" aria-label={`Explore ${category.name}`}>
      <div className="category-image">
        <img src={category.image} alt={category.alt} loading="lazy" />
        <span className="category-explore">Explore <ArrowUpRight size={14} /></span>
      </div>
      <div className="category-copy">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
      </div>
    </a>
  )
}

export function CategoryShowcase() {
  return (
    <section className="categories-section" id="categories" aria-labelledby="categories-title">
      <div className="section-inner">
        <div className="section-heading category-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Find your thing</div>
            <h2 id="categories-title">A little more <em>you.</em></h2>
          </div>
          <p>Start with something you love. Add your design, your photo, or your own kind of magic.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => <CategoryCard key={category.name} category={category} />)}
        </div>
      </div>
    </section>
  )
}
