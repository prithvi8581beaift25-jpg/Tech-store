import CategoryCard from './CategoryCard'
import Reveal from './Reveal'
import { categoryIcons } from '../utils/categoryIcons'
import './Categories.css'

const categories = [
  { name: 'Smartphones', count: 12, gradient: 'linear-gradient(135deg, #4f8dff, #9333ea)' },
  { name: 'Laptops', count: 8, gradient: 'linear-gradient(135deg, #9333ea, #ef4444)' },
  { name: 'Tablets', count: 6, gradient: 'linear-gradient(135deg, #4f8dff, #22c55e)' },
  { name: 'Headphones', count: 9, gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
  { name: 'Smartwatches', count: 7, gradient: 'linear-gradient(135deg, #22c55e, #4f8dff)' },
  { name: 'Gaming', count: 8, gradient: 'linear-gradient(135deg, #ef4444, #9333ea)' },
]

function Categories({ onCategoryClick }) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <Reveal key={category.name}>
              <CategoryCard
                category={category}
                icon={categoryIcons[category.name]}
                onClick={() => onCategoryClick(category.name)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories