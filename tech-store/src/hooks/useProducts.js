import { useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadProducts } from '../store/productsSlice'

// Gives any component the product list plus its loading/error state,
// and starts the request the first time it is needed.
export function useProducts() {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((state) => state.products)

  // Products live in the global store and are shared by every page, so the
  // request is not cancelled when one component unmounts. The thunk's
  // `condition` makes sure only the first caller actually sends it.
  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts())
    }
  }, [status, dispatch])

  const retry = useCallback(() => {
    dispatch(loadProducts())
  }, [dispatch])

  return {
    products: items,
    isLoading: status === 'idle' || status === 'loading',
    error: status === 'failed' ? error : null,
    retry,
  }
}
