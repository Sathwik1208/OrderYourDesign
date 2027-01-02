export function ProductOptions({ product, size, colour, quantity, onSizeChange, onColourChange, onQuantityChange, errors }) {
  return (
    <div className="product-options">
      <fieldset className="option-group">
        <legend>Size <span>{size ? `· ${size}` : ''}</span></legend>
        <div className="size-options">
          {product.sizes.map((option) => (
            <button key={option} type="button" className={`size-option${size === option ? ' selected' : ''}`} aria-pressed={size === option} onClick={() => onSizeChange(option)}>{option}</button>
          ))}
        </div>
        {errors.size && <p className="field-error">{errors.size}</p>}
      </fieldset>
      <fieldset className="option-group">
        <legend>Colour <span>{colour || ''}</span></legend>
        <div className="colour-options">
          {product.colours.map((option) => (
            <button key={option.name} type="button" className={`colour-option${colour === option.name ? ' selected' : ''}`} aria-label={option.name} aria-pressed={colour === option.name} onClick={() => onColourChange(option.name)}>
              <span style={{ backgroundColor: option.hex }} />
            </button>
          ))}
        </div>
        {errors.colour && <p className="field-error">{errors.colour}</p>}
      </fieldset>
      <div className="quantity-row">
        <label htmlFor="product-quantity">Quantity</label>
        <div className="quantity-control">
          <button type="button" aria-label="Decrease quantity" onClick={() => onQuantityChange(Math.max(1, quantity - 1))}>−</button>
          <input id="product-quantity" type="number" min="1" max="99" value={quantity} onChange={(event) => onQuantityChange(Math.min(99, Math.max(1, Number(event.target.value) || 1)))} />
          <button type="button" aria-label="Increase quantity" onClick={() => onQuantityChange(Math.min(99, quantity + 1))}>+</button>
        </div>
      </div>
    </div>
  )
}
