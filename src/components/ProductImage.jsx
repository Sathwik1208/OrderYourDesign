export function ProductImage({ product, className = '' }) {
  return <img className={className} src={product.image} alt={product.alt} />
}
