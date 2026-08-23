import './Footer.css'

function Footer({ onNavigate, onViewCategory }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <h3 className="footer-logo">NEXORA</h3>
          <p>Technology. Refined.</p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><button onClick={() => onNavigate('products')}>All Products</button></li>
            <li><button onClick={() => onViewCategory('Smartphones')}>Smartphones</button></li>
            <li><button onClick={() => onViewCategory('Laptops')}>Laptops</button></li>
            <li><button onClick={() => onViewCategory('Gaming')}>Gaming</button></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><button onClick={() => onNavigate('about')}>About Us</button></li>
            <li><button onClick={() => onNavigate('contact')}>Contact Us</button></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><button onClick={() => onNavigate('cart')}>Cart</button></li>
            <li><button onClick={() => onNavigate('wishlist')}>Wishlist</button></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 NEXORA. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer