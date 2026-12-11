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

// Names, cities and states: letters plus spaces, dots, apostrophes and hyphens
export function isValidName(value) {
  const trimmed = value.trim()
  return trimmed.length >= 2 && /^\p{L}[\p{L}\p{M} .'-]*$/u.test(trimmed)
}

function passesLuhn(digits) {
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let digit = Number(digits[digits.length - 1 - i])
    if (i % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
  }
  return sum % 10 === 0
}

export function isValidCardNumber(value) {
  const digits = value.replace(/\s/g, '')
  return /^\d{16}$/.test(digits) && passesLuhn(digits)
}

export function isValidExpiryFormat(value) {
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return false
  const month = parseInt(match[1], 10)
  return month >= 1 && month <= 12
}

// A card is valid through the last day of its expiry month
export function isExpiryInFuture(value, now = new Date()) {
  const [month, year] = value.trim().split('/').map((part) => parseInt(part, 10))
  const fullYear = 2000 + year
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1
  if (fullYear > currentYear + 20) return false
  return fullYear > currentYear || (fullYear === currentYear && month >= currentMonth)
}

export function isValidCvv(value) {
  return /^\d{3,4}$/.test(value.trim())
}

export function isValidUpi(value) {
  return /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(value.trim())
}

// Input formatters: keep what the user types in the right shape
export function digitsOnly(value, maxDigits) {
  return value.replace(/\D/g, '').slice(0, maxDigits)
}

export function formatCardNumber(value) {
  return digitsOnly(value, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}

export function formatExpiry(value) {
  const digits = digitsOnly(value, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}
