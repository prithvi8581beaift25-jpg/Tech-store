import { useState, useCallback, lazy } from 'react'
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

// Code splitting: each of these pages is built into its own file and only
// downloaded the first time the user visits it. Home stays in the main bundle
// because it is the first page most visitors see.
const Products = lazy(() => import('./pages/Products'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Cart = lazy(() => import('./pages/Cart'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const Checkout = lazy(() => import('./pages/Checkout'))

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

  // useCallback keeps these functions the same between renders, so memoized
  // children such as ProductCard don't re-render just because App did.
  const navigateTo = useCallback((page) => {
    navigate(page === 'home' ? '/' : `/${page}`)
    window.scrollTo(0, 0)
  }, [navigate])

  const viewProduct = useCallback((id) => {
    navigate(`/products/${id}`)
    window.scrollTo(0, 0)
  }, [navigate])

  const viewCategory = useCallback((categoryName) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`)
    window.scrollTo(0, 0)
  }, [navigate])

  const home = <Home onNavigate={navigateTo} onViewProduct={viewProduct} onViewCategory={viewCategory} />

  return (
    <Routes>
      {/* Every page is a child of Layout and renders in its <Outlet /> */}
      <Route
        element={
          <Layout
            currentPage={currentPage}
            onNavigate={navigateTo}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onViewCategory={viewCategory}
          />
        }
      >
        <Route index element={home} />

        <Route path="products">
          <Route
            index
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
            path=":id"
            element={<ProductDetailsRoute onNavigate={navigateTo} onViewProduct={viewProduct} />}
          />
        </Route>

        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart onNavigate={navigateTo} />} />
        <Route path="wishlist" element={<Wishlist onNavigate={navigateTo} />} />
        <Route path="checkout" element={<Checkout onNavigate={navigateTo} />} />
        <Route path="*" element={home} />
      </Route>
    </Routes>
  )
}

export default App
