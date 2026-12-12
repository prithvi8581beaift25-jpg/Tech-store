import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ScrollBackground from './ScrollBackground'
import Navbar from './Navbar'
import Footer from './Footer'
import Toast from './Toast'
import PageLoader from './PageLoader'

// Shared page shell. Child routes render inside <Outlet />, so the navbar,
// footer and background stay mounted while only the page content changes.
function Layout({ currentPage, onNavigate, searchTerm, onSearchChange, onViewCategory }) {
  const location = useLocation()

  return (
    <>
      <ScrollBackground />
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <Navbar
        currentPage={currentPage}
        onNavigate={onNavigate}
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />

      <main id="main-content" key={location.pathname} className="page-fade">
        {/* Lazy-loaded pages show the loader while their code downloads */}
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer onNavigate={onNavigate} onViewCategory={onViewCategory} />
      <Toast />
    </>
  )
}

export default Layout
