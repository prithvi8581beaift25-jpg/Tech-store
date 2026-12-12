import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import wishlistReducer from './wishlistSlice'
import productsReducer from './productsSlice'
import { loadList, saveList } from '../utils/storage'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    products: productsReducer,
  },
  preloadedState: {
    cart: loadList('nexora-cart'),
    wishlist: loadList('nexora-wishlist'),
  },
})

store.subscribe(() => {
  const { cart, wishlist } = store.getState()
  saveList('nexora-cart', cart)
  saveList('nexora-wishlist', wishlist)
})
