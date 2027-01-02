export function CartThumbnail({ item }) {
  const design = item.customization?.image
  return (
    <div className="cart-thumbnail">
      <img className="cart-thumbnail-product" src={item.productImage || '/tshirt-front.svg'} alt="" />
      {design && <img className="cart-thumbnail-design" src={design} alt="" />}
      {!design && item.customization?.text && <span className="cart-thumbnail-text">{item.customization.text}</span>}
    </div>
  )
}
