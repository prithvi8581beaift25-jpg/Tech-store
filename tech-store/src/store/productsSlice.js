import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchProducts } from '../api/productsApi'

// Async thunk: dispatches products/fetchAll/pending, then /fulfilled or /rejected.
export const loadProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { signal }) => fetchProducts(signal),
  {
    // Skip the request if products are already loaded or on their way,
    // so every component can ask for them without fetching twice.
    condition: (_, { getState }) => {
      const { status } = getState().products
      return status === 'idle' || status === 'failed'
    },
  }
)

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Something went wrong'
      })
  },
})

export default productsSlice.reducer
