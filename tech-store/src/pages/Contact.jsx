import { useState } from 'react'
import Reveal from '../components/Reveal'
import { isRequired, isValidEmail, minLength } from '../utils/validation'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const validate = () => {
    const newErrors = {}
    if (!isRequired(formData.name)) newErrors.name = 'Name is required'
    if (!isRequired(formData.email)) newErrors.email = 'Email is required'
    else if (!isValidEmail(formData.email)) newErrors.email = 'Enter a valid email address'
    if (!isRequired(formData.message)) newErrors.message = 'Message is required'
    else if (!minLength(formData.message, 10)) newErrors.message = 'Message must be at least 10 characters'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setIsSubmitted(true)
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Contact Us</h1>
        <p className="contact-lead">
          Have a question about an order or a product? Reach out, we're happy to help.
        </p>

        <div className="contact-grid">
          <Reveal>
            <div className="contact-info">
              <div className="contact-info-item glass">
                <h3>Email</h3>
                <p>support@nexora.com</p>
              </div>
              <div className="contact-info-item glass">
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
              <div className="contact-info-item glass">
                <h3>Address</h3>
                <p>NEXORA HQ, Sector 21, Rajpura, Punjab, India</p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form className="contact-form glass" onSubmit={handleSubmit} noValidate>
              {isSubmitted ? (
                <p className="contact-success">
                  Thanks! Your message has been sent. We'll get back to you soon.
                </p>
              ) : (
                <>
                  <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>
                  <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className={`form-field ${errors.message ? 'has-error' : ''}`}>
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      rows="4"
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                    ></textarea>
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary">Send Message</button>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact