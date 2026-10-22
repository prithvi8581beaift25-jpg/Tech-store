import { useState } from 'react'
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom'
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

function ProductDetailsRoute({ onNavigate, onViewProduct }) {
  const { id } = useParams()
  return (
    <ProductDetails
      key={id}
      productId={Number(id)}
      onNavigate={onNavigate}
      onViewProduct={onViewProduct}
    />
  )
}

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const currentPage = location.pathname.split('/')[1] || 'home'

  const navigateTo = (page) => {
    navigate(page === 'home' ? '/' : `/${page}`)
    window.scrollTo(0, 0)
  }

  const viewProduct = (id) => {
    navigate(`/products/${id}`)
    window.scrollTo(0, 0)
  }

  const viewCategory = (categoryName) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`)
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

      <main id="main-content" key={location.pathname} className="page-fade">
        <Routes>
          <Route
            path="/"
            element={<Home onNavigate={navigateTo} onViewProduct={viewProduct} onViewCategory={viewCategory} />}
          />
          <Route
            path="/products"
            element={
              <Products
                key={location.search}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onViewProduct={viewProduct}
              />
            }
          />
          <Route
            path="/products/:id"
            element={<ProductDetailsRoute onNavigate={navigateTo} onViewProduct={viewProduct} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart onNavigate={navigateTo} />} />
          <Route path="/wishlist" element={<Wishlist onNavigate={navigateTo} />} />
          <Route path="/checkout" element={<Checkout onNavigate={navigateTo} />} />
          <Route
            path="*"
            element={<Home onNavigate={navigateTo} onViewProduct={viewProduct} onViewCategory={viewCategory} />}
          />
        </Routes>
      </main>

      <Footer onNavigate={navigateTo} onViewCategory={viewCategory} />
      <Toast />
    </>
  )
}

export default App