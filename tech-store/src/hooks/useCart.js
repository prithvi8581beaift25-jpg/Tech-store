import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } from '../store/cartSlice'
import { useToast } from '../hooks/useToast'

export function useCart() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart)
  const { showToast } = useToast()

  const addToCart = (product, quantity = 1) => {
    dispatch(addItem({ product, quantity }))
    showToast(`${product.name} added to cart`)
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  return {
    cartItems,
    addToCart,
    removeFromCart: (productId) => dispatch(removeItem(productId)),
    increaseQuantity: (productId) => dispatch(increaseQuantity(productId)),
    decreaseQuantity: (productId) => dispatch(decreaseQuantity(productId)),
    clearCart: () => dispatch(clearCart()),
    cartCount,
    subtotal,
  }
}
