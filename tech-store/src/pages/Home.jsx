import Hero from '../components/Hero'
import Categories from '../components/Categories'
import FeaturedProducts from '../components/FeaturedProducts'
import Promo from '../components/Promo'

function Home({ onNavigate, onViewProduct, onViewCategory }) {
  return (
    <>
      <Hero onNavigate={onNavigate} onViewProduct={onViewProduct} />
      <Categories onCategoryClick={onViewCategory} />
      <FeaturedProducts onViewProduct={onViewProduct} />
      <Promo onViewCategory={onViewCategory} />
    </>
  )
}

export default Home