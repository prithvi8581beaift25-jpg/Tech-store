import ProductCard from './ProductCard'
import Reveal from './Reveal'
import './ProductGrid.css'

function ProductGrid({ products, onViewProduct }) {
  if (products.length === 0) {
    return <p className="product-grid-empty">No products found.</p>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <Reveal key={product.id}>
          <ProductCard product={product} onViewProduct={onViewProduct} />
        </Reveal>
      ))}
    </div>
  )
}

export default ProductGrid