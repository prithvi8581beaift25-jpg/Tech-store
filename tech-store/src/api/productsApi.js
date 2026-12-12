// Where product data comes from. Defaults to the JSON endpoint served from
// public/api, and can point at another REST API through VITE_PRODUCTS_API_URL.
export const PRODUCTS_URL = import.meta.env.VITE_PRODUCTS_API_URL || '/api/products.json'

export async function fetchProducts(signal) {
  const response = await fetch(PRODUCTS_URL, { signal })

  // fetch only rejects on network failure, not on HTTP errors like 404 or 500,
  // so the status has to be checked by hand.
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format')
  }
  return data
}
