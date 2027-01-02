import { useCustomizationImage } from '../hooks/useCustomizationImage.js'

export function CartThumbnail({ item }) {
  const customization = item.customization || {}
  const { url, missing, error } = useCustomizationImage(customization.imageId, customization.image || '')
  return (
    <div className="cart-thumbnail">
      <img className="cart-thumbnail-product" src={item.productImage || '/tshirt-front.svg'} alt="" />
      {url && <img className="cart-thumbnail-design" src={url} alt="" />}
      {!url && customization.text && <span className="cart-thumbnail-text">{customization.text}</span>}
      {missing && <span className="cart-image-missing" title="Saved design preview is unavailable">Design unavailable</span>}
      {error && <span className="cart-image-missing" title={error}>Preview unavailable</span>}
    </div>
  )
}
