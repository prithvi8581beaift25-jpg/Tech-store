import { useMemo } from 'react'
import ProductGrid from './ProductGrid'
import ProductCardSkeleton from './ProductCardSkeleton'
import LoadError from './LoadError'
import { useProducts } from '../hooks/useProducts'

function FeaturedProducts({ onViewProduct }) {
  const { products, isLoading, error, retry } = useProducts()
  const featuredItems = useMemo(() => products.filter((product) => product.featured), [products])

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        {isLoading ? (
          <div className="product-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <LoadError message={error} onRetry={retry} />
        ) : (
          <ProductGrid products={featuredItems} onViewProduct={onViewProduct} />
        )}
      </div>
    </section>
  )
}

export default FeaturedProducts
