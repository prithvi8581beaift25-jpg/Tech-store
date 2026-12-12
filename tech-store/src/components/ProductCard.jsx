import { useState, memo } from 'react'
import Rating from './Rating'
import { categoryGradients } from '../utils/categoryColors'
import { getProductImagePath } from '../utils/productImage'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import './ProductCard.css'

function ProductCard({ product, onViewProduct }) {
  const { cartItems, addToCart, increaseQuantity, decreaseQuantity } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const [imageFailed, setImageFailed] = useState(false)

  const cartItem = cartItems.find((item) => item.id === product.id)
  const inWishlist = isInWishlist(product.id)

  const handleWishlistClick = (e) => {
    e.stopPropagation()
    toggleWishlist(product)
  }

  return (
    <div className="product-card glass">
      <div className="product-image-wrapper" onClick={() => onViewProduct(product.id)}>
        {imageFailed ? (
          <div
            className="product-image"
            style={{ background: categoryGradients[product.category] }}
            role="img"
            aria-label={product.name}
          ></div>
        ) : (
          <img
            className="product-image"
            src={getProductImagePath(product)}
            alt={product.name}
            onError={() => setImageFailed(true)}
          />
        )}

        {product.discount > 0 ? (
          <span className="product-badge">-{product.discount}%</span>
        ) : product.newArrival ? (
          <span className="product-badge product-badge-new">NEW</span>
        ) : null}

        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={handleWishlistClick}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            viewBox="0 0 24 24"
            fill={inWishlist ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </button>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-name" onClick={() => onViewProduct(product.id)}>
          {product.name}
        </h3>

        <Rating value={product.rating} reviews={product.reviews} />

        <div className="product-pricing">
          <span className="product-price">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.oldPrice > product.price && (
            <span className="product-old-price">
              ₹{product.oldPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {cartItem ? (
          <div className="product-qty-stepper">
            <button onClick={() => decreaseQuantity(product.id)} aria-label={`Decrease quantity of ${product.name}`}>
              −
            </button>
            <span>{cartItem.quantity}</span>
            <button onClick={() => increaseQuantity(product.id)} aria-label={`Increase quantity of ${product.name}`}>
              +
            </button>
          </div>
        ) : (
          <button className="btn btn-primary product-btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}

// memo: skip re-rendering a card when its props haven't changed, e.g. when
// the user types in the search box and only some cards' order changes.
export default memo(ProductCard)
