export function isRequired(value) {
  return value.trim().length > 0
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

// Indian mobile numbers: 10 digits starting with 6, 7, 8 or 9
export function isValidPhone(value) {
  return /^[6-9]\d{9}$/.test(value.trim())
}

// Indian pincodes: 6 digits, never starting with 0
export function isValidPincode(value) {
  return /^[1-9]\d{5}$/.test(value.trim())
}

export function minLength(value, length) {
  return value.trim().length >= length
}

// Names, cities and states: letters, spaces, dots, apostrophes and hyphens
export function isValidName(value) {
  return /^[A-Za-z][A-Za-z .'-]+$/.test(value.trim())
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
