export function isRequired(value) {
  return value.trim().length > 0
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhone(value) {
  return /^\d{10}$/.test(value.trim())
}

export function isValidPincode(value) {
  return /^\d{6}$/.test(value.trim())
}

export function minLength(value, length) {
  return value.trim().length >= length
}

export function isValidCardNumber(value) {
  const digits = value.replace(/\s/g, '')
  return /^\d{16}$/.test(digits)
}

export function isValidExpiry(value) {
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return false
  const month = parseInt(match[1], 10)
  return month >= 1 && month <= 12
}

export function isValidCvv(value) {
  return /^\d{3,4}$/.test(value.trim())
}

export function isValidUpi(value) {
  return /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(value.trim())
}