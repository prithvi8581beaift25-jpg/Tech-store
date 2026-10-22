import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: [],
  reducers: {
    toggleItem: (state, action) => {
      const exists = state.some((item) => item.id === action.payload.id)
      if (exists) {
        return state.filter((item) => item.id !== action.payload.id)
      }
      state.push(action.payload)
    },
    removeItem: (state, action) => state.filter((item) => item.id !== action.payload),
  },
})

export const { toggleItem, removeItem } = wishlistSlice.actions
export default wishlistSlice.reducer
