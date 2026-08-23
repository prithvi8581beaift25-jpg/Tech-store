function CategoryCard({ category, icon, onClick }) {
  return (
    <button className="category-card glass" onClick={onClick}>
      <div className="category-icon" style={{ background: category.gradient }}>
        {icon}
      </div>
      <h3>{category.name}</h3>
      <p>{category.count} Products</p>
    </button>
  )
}

export default CategoryCard