import { ShoppingBag } from 'lucide-react'

export function AddToCart({ onAdd, errors, notice, saving = false }) {
  return <div className="cart-actions">{errors.general && <p className="field-error" role="alert">{errors.general}</p>}<button className="add-cart-button" type="button" onClick={onAdd} disabled={saving}><ShoppingBag size={17} /> {saving ? 'Saving design...' : 'Add to cart'}</button><p className="cart-notice" role="status" aria-live="polite">{notice}</p></div>
}
