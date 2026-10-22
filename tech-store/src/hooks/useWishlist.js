import { useDispatch, useSelector } from 'react-redux'
import { toggleItem, removeItem } from '../store/wishlistSlice'

export function useWishlist() {
  const dispatch = useDispatch()
  const wishlistItems = useSelector((state) => state.wishlist)

  return {
    wishlistItems,
    isInWishlist: (productId) => wishlistItems.some((item) => item.id === productId),
    toggleWishlist: (product) => dispatch(toggleItem(product)),
    removeFromWishlist: (productId) => dispatch(removeItem(productId)),
    wishlistCount: wishlistItems.length,
  }
}
