import { useState } from 'react'
import ScrollBackground from './components/ScrollBackground'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import ProductDetails from './pages/ProductDetails'
import Checkout from './pages/Checkout'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProductId, setSelectedProductId] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState(null)

  const navigateTo = (page) => {
    setCategoryFilter(null)
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  const viewProduct = (id) => {
    setSelectedProductId(id)
    setCurrentPage('product-details')
    window.scrollTo(0, 0)
  }

  const viewCategory = (categoryName) => {
    setCategoryFilter(categoryName)
    setCurrentPage('products')
    window.scrollTo(0, 0)
  }

  return (
    <>
      <ScrollBackground />
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main id="main-content" key={currentPage} className="page-fade">
        {currentPage === 'home' && (
          <Home onNavigate={navigateTo} onViewProduct={viewProduct} onViewCategory={viewCategory} />
        )}
        {currentPage === 'products' && (
          <Products
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onViewProduct={viewProduct}
            initialCategory={categoryFilter}
          />
        )}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'cart' && <Cart onNavigate={navigateTo} />}
        {currentPage === 'wishlist' && <Wishlist onNavigate={navigateTo} />}
        {currentPage === 'product-details' && (
          <ProductDetails
            key={selectedProductId}
            productId={selectedProductId}
            onNavigate={navigateTo}
            onViewProduct={viewProduct}
          />
        )}
        {currentPage === 'checkout' && <Checkout onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={navigateTo} onViewCategory={viewCategory} />
      <Toast />
    </>
  )
}

export default App