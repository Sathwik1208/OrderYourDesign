import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AddToCart } from './AddToCart.jsx'
import { CustomizationEditor } from './CustomizationEditor.jsx'
import { ProductOptions } from './ProductOptions.jsx'
import { ProductPreview } from './ProductPreview.jsx'
import { saveCustomizationImage } from '../services/customizationImageStore.js'

const defaultPosition = { x: 50, y: 47 }
const defaultTextPosition = { x: 50, y: 61 }

export function ProductDetails({ product, onBack, onAddToCart }) {
  const [size, setSize] = useState('')
  const [colour, setColour] = useState('White')
  const [quantity, setQuantity] = useState(1)
  const [image, setImage] = useState('')
  const [storedImageId, setStoredImageId] = useState('')
  const [saving, setSaving] = useState(false)
  const [imagePosition, setImagePosition] = useState(defaultPosition)
  const [imageScale, setImageScale] = useState(34)
  const [text, setText] = useState('')
  const [textPosition, setTextPosition] = useState(defaultTextPosition)
  const [fontSize, setFontSize] = useState(18)
  const [textColor, setTextColor] = useState('#20211f')
  const [fontFamily, setFontFamily] = useState('font-clean')
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  function resetDesign() {
    setImagePosition(defaultPosition)
    setImageScale(34)
    setTextPosition(defaultTextPosition)
    setFontSize(18)
    setTextColor('#20211f')
    setFontFamily('font-clean')
  }

  function clearCustomization() {
    setImage('')
    setStoredImageId('')
    setText('')
    resetDesign()
  }

  async function addItem() {
    const nextErrors = {}
    if (!size) nextErrors.size = 'Please select a size.'
    if (!colour) nextErrors.colour = 'Please select a colour.'
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); setNotice(''); return }
    setSaving(true)
    let imageId = storedImageId
    try {
      if (image) imageId = await saveCustomizationImage(image, storedImageId)
    } catch (error) {
      setSaving(false)
      setErrors({ general: error instanceof Error ? `Your design could not be stored: ${error.message}` : 'Your design could not be stored in this browser. Please try again.' })
      setNotice('')
      return
    }
    if (imageId !== storedImageId) setStoredImageId(imageId || '')
    const item = {
      productId: product.slug,
      productImage: product.image,
      name: product.name,
      unitPrice: product.price,
      size,
      colour,
      quantity,
      customization: { imageId: imageId || '', imagePosition, imageScale, text, textPosition, fontSize, textColor, fontFamily },
      addedAt: new Date().toISOString(),
    }
    const result = onAddToCart(item)
    setSaving(false)
    setErrors(result.ok ? {} : { general: result.message })
    setNotice(result.ok ? `${product.name} added to your cart.` : '')
  }

  return (
    <section className="details-page" aria-labelledby="product-title">
      <div className="details-inner">
        <button className="back-to-shop" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to shop</button>
        <div className="details-layout">
          <ProductPreview colour={colour} image={image} imagePosition={imagePosition} onImagePositionChange={setImagePosition} imageScale={imageScale} text={text} textPosition={textPosition} onTextPositionChange={setTextPosition} fontSize={fontSize} textColor={textColor} fontFamily={fontFamily} onReset={resetDesign} onClear={clearCustomization} />
          <div className="details-panel">
            <div className="eyebrow"><span className="eyebrow-dot" /> Made for your design</div>
            <h1 id="product-title">{product.name}</h1>
            <p className="details-price">Starting at <strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}</strong></p>
            <p className="details-description">{product.description}</p>
            <ProductOptions product={product} size={size} colour={colour} quantity={quantity} onSizeChange={(value) => { setSize(value); setErrors((current) => ({ ...current, size: '' })) }} onColourChange={setColour} onQuantityChange={setQuantity} errors={errors} />
            <CustomizationEditor image={image} onImageChange={(nextImage) => { setImage(nextImage); setStoredImageId('') }} imageScale={imageScale} onImageScaleChange={setImageScale} text={text} onTextChange={setText} fontSize={fontSize} onFontSizeChange={setFontSize} textColor={textColor} onTextColorChange={setTextColor} fontFamily={fontFamily} onFontFamilyChange={setFontFamily} />
            <AddToCart onAdd={addItem} errors={errors} notice={notice} saving={saving} />
          </div>
        </div>
      </div>
    </section>
  )
}
