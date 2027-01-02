import { ShoppingBag } from 'lucide-react'

export function AddToCart({ onAdd, errors, notice }) {
  return (
    <div className="cart-actions">
      {errors.general && <p className="field-error" role="alert">{errors.general}</p>}
      <button className="add-cart-button" type="button" onClick={onAdd}><ShoppingBag size={17} /> Add to cart</button>
      <p className="cart-notice" role="status" aria-live="polite">{notice}</p>
    </div>
  )
}
