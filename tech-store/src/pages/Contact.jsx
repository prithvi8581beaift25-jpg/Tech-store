import { useState } from 'react'
import Reveal from '../components/Reveal'
import FormField from '../components/FormField'
import { isRequired, isValidEmail, isValidName, minLength } from '../utils/validation'
import './Contact.css'

const MESSAGE_MAX = 1000

// Each rule returns an error message, or '' when the value is valid
const rules = {
  name: (v) =>
    !isRequired(v) ? 'Name is required'
      : !isValidName(v) ? 'Use letters only (at least 2)' : '',
  email: (v) =>
    !isRequired(v) ? 'Email is required'
      : !isValidEmail(v) ? 'Enter a valid email address' : '',
  message: (v) =>
    !isRequired(v) ? 'Message is required'
      : !minLength(v, 10) ? 'Message must be at least 10 characters' : '',
}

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

  // Check a field when the user leaves it; "required" errors wait for submit
  const handleBlur = (field, value) => {
    if (!isRequired(value)) return
    const error = rules[field](value)
    setErrors((prev) => {
      const updated = { ...prev }
      if (error) updated[field] = error
      else delete updated[field]
      return updated
    })
  }

  const fieldProps = (field) => ({
    value: formData[field],
    error: errors[field],
    onChange: (e) => handleChange(field, e.target.value),
    onBlur: (e) => handleBlur(field, e.target.value),
  })

  const validate = () => {
    const newErrors = {}
    for (const [field, rule] of Object.entries(rules)) {
      const error = rule(formData[field])
      if (error) newErrors[field] = error
    }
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
                  <FormField id="name" label="Name" type="text" autoComplete="name" maxLength={60} {...fieldProps('name')} />
                  <FormField id="email" label="Email" type="email" autoComplete="email" maxLength={100} {...fieldProps('email')} />
                  <FormField id="message" label="Message" multiline rows="4" maxLength={MESSAGE_MAX} {...fieldProps('message')} />
                  <p className="contact-char-count">{formData.message.length}/{MESSAGE_MAX}</p>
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