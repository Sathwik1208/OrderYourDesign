import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AddToCart } from './AddToCart.jsx'
import { CustomizationEditor } from './CustomizationEditor.jsx'
import { ProductOptions } from './ProductOptions.jsx'
import { ProductPreview } from './ProductPreview.jsx'

export function ProductDetails({ product, onBack, onAddToCart }) {
  const [size, setSize] = useState('')
  const [colour, setColour] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [image, setImage] = useState('')
  const [text, setText] = useState('')
  const [fontSize, setFontSize] = useState(18)
  const [textColor, setTextColor] = useState('#20211f')
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  function addItem() {
    const nextErrors = {}
    if (!size) nextErrors.size = 'Please select a size.'
    if (!colour) nextErrors.colour = 'Please select a colour.'
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setNotice('')
      return
    }
    const item = { productId: product.slug, name: product.name, unitPrice: product.price, size, colour, quantity, customization: { image, text, fontSize, textColor }, addedAt: new Date().toISOString() }
    const result = onAddToCart(item)
    setErrors(result.ok ? {} : { general: result.message })
    setNotice(result.ok ? `${product.name} added to your cart.` : '')
  }

  return (
    <section className="details-page" aria-labelledby="product-title">
      <div className="details-inner">
        <button className="back-to-shop" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to shop</button>
        <div className="details-layout">
          <ProductPreview product={product} image={image} text={text} fontSize={fontSize} textColor={textColor} />
          <div className="details-panel">
            <div className="eyebrow"><span className="eyebrow-dot" /> Made for your design</div>
            <h1 id="product-title">{product.name}</h1>
            <p className="details-price">Starting at <strong>₹{product.price}</strong></p>
            <p className="details-description">{product.description}</p>
            <ProductOptions product={product} size={size} colour={colour} quantity={quantity} onSizeChange={(value) => { setSize(value); setErrors((current) => ({ ...current, size: '' })) }} onColourChange={(value) => { setColour(value); setErrors((current) => ({ ...current, colour: '' })) }} onQuantityChange={setQuantity} errors={errors} />
            <CustomizationEditor image={image} onImageChange={setImage} text={text} onTextChange={setText} fontSize={fontSize} onFontSizeChange={setFontSize} textColor={textColor} onTextColorChange={setTextColor} />
            <AddToCart onAdd={addItem} errors={errors} notice={notice} />
          </div>
        </div>
      </div>
    </section>
  )
}
