import Reveal from './Reveal'
import './Promo.css'

function Promo({ onViewCategory }) {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="promo-banner glass">
            <div>
              <span className="promo-tag">Limited Time</span>
              <h2>Up to 30% off on Nexora Gaming Gear</h2>
              <p>Level up your setup with premium peripherals, built for performance.</p>
            </div>
            <button className="btn btn-primary" onClick={() => onViewCategory('Gaming')}>
              Explore Deals
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Promo