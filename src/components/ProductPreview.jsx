import { ProductImage } from './ProductImage.jsx'

export function ProductPreview({ product, image, text, fontSize, textColor }) {
  return (
    <div className="custom-preview" aria-label="Live product preview">
      <ProductImage product={product} className="custom-preview-base" />
      <div className="custom-design-area">
        {image && <img className="custom-upload-preview" src={image} alt="Your uploaded design preview" />}
        {text && <span className="custom-text-preview" style={{ fontSize: `${fontSize}px`, color: textColor }}>{text}</span>}
      </div>
      <span className="preview-caption">Live preview · placement is illustrative</span>
    </div>
  )
}
