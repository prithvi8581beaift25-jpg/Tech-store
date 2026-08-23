import { useEffect, useState } from 'react'
import { categoryGradients } from '../utils/categoryColors'
import { getProductImagePath } from '../utils/productImage'
import { products } from '../data/products'
import './HeroSlideshow.css'

const slides = products.filter((product) => product.featured)

function HeroSlideshow({ onViewProduct }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [failedImages, setFailedImages] = useState({})

  useEffect(() => {
    if (isPaused) return

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 3000)

    return () => clearTimeout(timer)
  }, [isPaused, activeIndex])

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }))
  }

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }

  const activeProduct = slides[activeIndex]

  return (
    <div
      className="hero-slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-slide-track">
          <button
          key={activeProduct.id}
          className="hero-slide"
          onClick={() => onViewProduct(activeProduct.id)}
          aria-label={`View ${activeProduct.name}`}
        >
          {failedImages[activeProduct.id] ? (
            <div
              className="hero-slide-fallback"
              style={{ background: categoryGradients[activeProduct.category] }}
            ></div>
          ) : (
            <img
              src={getProductImagePath(activeProduct)}
              alt={activeProduct.name}
              onError={() => handleImageError(activeProduct.id)}
            />
          )}

          <div className="hero-slide-overlay">
            <span className="hero-slide-brand">{activeProduct.brand}</span>
            <h3>{activeProduct.name}</h3>
            <span className="hero-slide-price">₹{activeProduct.price.toLocaleString('en-IN')}</span>
          </div>
        </button>

        <button className="hero-arrow hero-arrow-prev" onClick={goToPrev} aria-label="Previous product">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button className="hero-arrow hero-arrow-next" onClick={goToNext} aria-label="Next product">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="hero-slide-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`hero-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to ${slide.name}`}
          ></button>
        ))}
      </div>
    </div>
  )
}

export default HeroSlideshow