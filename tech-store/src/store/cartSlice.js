import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      const { product, quantity } = action.payload
      const existing = state.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        state.push({ ...product, quantity })
      }
    },
    removeItem: (state, action) => state.filter((item) => item.id !== action.payload),
    increaseQuantity: (state, action) => {
      const item = state.find((i) => i.id === action.payload)
      if (item) item.quantity += 1
    },
    decreaseQuantity: (state, action) => {
      const index = state.findIndex((i) => i.id === action.payload)
      if (index === -1) return
      if (state[index].quantity > 1) {
        state[index].quantity -= 1
      } else {
        state.splice(index, 1)
      }
    },
    clearCart: () => [],
  },
})

export const { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
