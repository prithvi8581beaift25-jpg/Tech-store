import { useState } from 'react'
import { useCart } from '../hooks/useCart'
import { calculateOrderTotals } from '../utils/pricing'
import { generateOrderId } from '../utils/orderId'
import FormField from '../components/FormField'
import {
  isRequired,
  isValidEmail,
  isValidPhone,
  isValidPincode,
  isValidName,
  minLength,
  isValidCardNumber,
  isValidExpiry,
  isValidCvv,
  isValidUpi,
} from '../utils/validation'
// Shares the cart's summary and empty-state styles; imported here because
// pages are lazy-loaded and Cart.css would otherwise only load on /cart.
import './Cart.css'
import './Checkout.css'

const paymentMethods = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'upi', label: 'UPI' },
  { id: 'cod', label: 'Cash on Delivery' },
]

// Each rule returns an error message, or '' when the value is valid
const shippingRules = {
  fullName: (v) =>
    !isRequired(v) ? 'Full name is required'
      : !isValidName(v) ? 'Use letters only (at least 2)' : '',
  email: (v) =>
    !isRequired(v) ? 'Email is required'
      : !isValidEmail(v) ? 'Enter a valid email address' : '',
  phone: (v) =>
    !isRequired(v) ? 'Phone number is required'
      : !isValidPhone(v) ? 'Enter a valid 10-digit mobile number' : '',
  address: (v) =>
    !isRequired(v) ? 'Address is required'
      : !minLength(v, 5) ? 'Enter your full address' : '',
  city: (v) =>
    !isRequired(v) ? 'City is required'
      : !isValidName(v) ? 'Enter a valid city' : '',
  state: (v) =>
    !isRequired(v) ? 'State is required'
      : !isValidName(v) ? 'Enter a valid state' : '',
  pincode: (v) =>
    !isRequired(v) ? 'Pincode is required'
      : !isValidPincode(v) ? 'Enter a valid 6-digit pincode' : '',
}

const paymentRules = {
  card: {
    cardNumber: (v) =>
      !isRequired(v) ? 'Card number is required'
        : !isValidCardNumber(v) ? 'Enter a valid 16-digit card number' : '',
    cardExpiry: (v) =>
      !isRequired(v) ? 'Expiry date is required'
        : !isValidExpiry(v) ? 'Use MM/YY format' : '',
    cardCvv: (v) =>
      !isRequired(v) ? 'CVV is required'
        : !isValidCvv(v) ? 'Enter a valid CVV' : '',
  },
  upi: {
    upiId: (v) =>
      !isRequired(v) ? 'UPI ID is required'
        : !isValidUpi(v) ? 'Enter a valid UPI ID (e.g. name@bank)' : '',
  },
  cod: {},
}

function runRules(rules, values) {
  const result = {}
  for (const [field, rule] of Object.entries(rules)) {
    const error = rule(values[field])
    if (error) result[field] = error
  }
  return result
}

function Checkout({ onNavigate }) {
  const { cartItems, subtotal, clearCart } = useCart()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    upiId: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [errors, setErrors] = useState({})
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderDetails, setOrderDetails] = useState(null)

  const { discount, shipping, total } = calculateOrderTotals(subtotal)

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
  }

  const handlePaymentChange = (field, value) => {
    setPaymentData({ ...paymentData, [field]: value })
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
  }

  const validate = () => ({
    ...runRules(shippingRules, formData),
    ...runRules(paymentRules[paymentMethod], paymentData),
  })

  // Check a field when the user leaves it, but don't nag about empty fields
  // they are just tabbing past: "required" errors wait for submit.
  const handleBlur = (field, value, rule) => {
    if (!isRequired(value)) return
    const error = rule(value)
    setErrors((prev) => {
      const updated = { ...prev }
      if (error) updated[field] = error
      else delete updated[field]
      return updated
    })
  }

  const shippingProps = (field) => ({
    value: formData[field],
    error: errors[field],
    onChange: (e) => handleChange(field, e.target.value),
    onBlur: (e) => handleBlur(field, e.target.value, shippingRules[field]),
  })

  const paymentProps = (field) => ({
    value: paymentData[field],
    error: errors[field],
    onChange: (e) => handlePaymentChange(field, e.target.value),
    onBlur: (e) => handleBlur(field, e.target.value, paymentRules[paymentMethod][field]),
  })

  const handlePlaceOrder = (e) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setOrderDetails({
      items: cartItems,
      total,
      orderId: generateOrderId(),
    })
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced && orderDetails) {
    return (
      <section className="section">
        <div className="container order-success">
          <div className="order-success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="section-title">Order Placed Successfully</h1>
          <p>Thank you, {formData.fullName.split(' ')[0]}! Your order has been confirmed.</p>

          <div className="order-success-details glass">
            <div className="summary-row">
              <span>Order ID</span>
              <span>{orderDetails.orderId}</span>
            </div>
            <div className="summary-row">
              <span>Items</span>
              <span>{orderDetails.items.reduce((sum, i) => sum + i.quantity, 0)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total Paid</span>
              <span>₹{orderDetails.total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button className="btn btn-primary" onClick={() => onNavigate('home')}>
            Continue Shopping
          </button>
        </div>
      </section>
    )
  }

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container cart-empty">
          <h1 className="section-title">Your Cart is Empty</h1>
          <p>Add some products before checking out.</p>
          <button className="btn btn-primary" onClick={() => onNavigate('products')}>
            Browse Products
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Checkout</h1>

        <form className="checkout-layout" onSubmit={handlePlaceOrder} noValidate>
          <div className="checkout-form-section">
            <div className="checkout-block glass">
              <h3>Shipping Information</h3>

              <FormField id="fullName" label="Full Name" type="text" autoComplete="name" maxLength={60} {...shippingProps('fullName')} />

              <div className="form-row">
                <FormField id="email" label="Email" type="email" autoComplete="email" maxLength={100} {...shippingProps('email')} />
                <FormField
                  id="phone"
                  label="Phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="10-digit mobile"
                  maxLength={10}
                  {...shippingProps('phone')}
                />
              </div>

              <FormField id="address" label="Address" type="text" autoComplete="street-address" maxLength={200} {...shippingProps('address')} />

              <div className="form-row form-row-3">
                <FormField id="city" label="City" type="text" autoComplete="address-level2" maxLength={50} {...shippingProps('city')} />
                <FormField id="state" label="State" type="text" autoComplete="address-level1" maxLength={50} {...shippingProps('state')} />
                <FormField
                  id="pincode"
                  label="Pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  {...shippingProps('pincode')}
                />
              </div>
            </div>

            <div className="checkout-block glass">
              <h3>Payment Method</h3>

              <div className="payment-methods">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`payment-method-option ${paymentMethod === method.id ? 'active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => {
                        setPaymentMethod(method.id)
                        setErrors({})
                      }}
                    />
                    {method.label}
                  </label>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="form-row card-extra-fields">
                  <FormField
                    id="cardNumber"
                    label="Card Number"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    {...paymentProps('cardNumber')}
                  />
                  <FormField
                    id="cardExpiry"
                    label="Expiry"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                    maxLength={5}
                    {...paymentProps('cardExpiry')}
                  />
                  <FormField
                    id="cardCvv"
                    label="CVV"
                    type="password"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                    maxLength={4}
                    {...paymentProps('cardCvv')}
                  />
                </div>
              )}

              {paymentMethod === 'upi' && (
                <FormField
                  id="upiId"
                  label="UPI ID"
                  className="card-extra-fields"
                  type="text"
                  placeholder="yourname@upi"
                  maxLength={60}
                  {...paymentProps('upiId')}
                />
              )}

              {paymentMethod === 'cod' && (
                <p className="cod-note">Pay with cash when your order is delivered.</p>
              )}
            </div>
          </div>

          <div className="cart-summary glass">
            <h3>Order Summary</h3>

            <div className="checkout-summary-items">
              {cartItems.map((item) => (
                <div key={item.id} className="checkout-summary-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row">
              <span>Discount</span>
              <span className={discount > 0 ? 'summary-discount' : ''}>
                {discount > 0 ? `− ₹${discount.toLocaleString('en-IN')}` : '₹0'}
              </span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row summary-total">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button type="submit" className="btn btn-primary summary-checkout">
              Place Order
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Checkout