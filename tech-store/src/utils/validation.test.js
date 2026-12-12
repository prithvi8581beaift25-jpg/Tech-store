import { describe, it, expect } from 'vitest'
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
} from './validation'

describe('validation rules', () => {
  it('requires non-blank text', () => {
    expect(isRequired('  ')).toBe(false)
    expect(isRequired('a')).toBe(true)
  })

  it('checks email format', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
    expect(isValidEmail('user@example')).toBe(false)
    expect(isValidEmail('a@b.c')).toBe(false)
  })

  it('accepts only Indian mobile numbers', () => {
    expect(isValidPhone('9876543210')).toBe(true)
    expect(isValidPhone('0000000000')).toBe(false)
    expect(isValidPhone('98765')).toBe(false)
  })

  it('accepts 6-digit pincodes that do not start with 0', () => {
    expect(isValidPincode('140401')).toBe(true)
    expect(isValidPincode('012345')).toBe(false)
  })

  it('allows letters in names but not digits', () => {
    expect(isValidName('Prithvi Verma')).toBe(true)
    expect(isValidName("O'Brien-Lee")).toBe(true)
    expect(isValidName('123')).toBe(false)
    expect(isValidName('A')).toBe(false)
  })

  it('checks minimum length', () => {
    expect(minLength('hello', 5)).toBe(true)
    expect(minLength('  hi  ', 5)).toBe(false)
  })

  it('checks card number, expiry and CVV formats', () => {
    expect(isValidCardNumber('4111 1111 1111 1111')).toBe(true)
    expect(isValidCardNumber('4111')).toBe(false)
    expect(isValidExpiry('12/28')).toBe(true)
    expect(isValidExpiry('13/28')).toBe(false)
    expect(isValidExpiry('1228')).toBe(false)
    expect(isValidCvv('123')).toBe(true)
    expect(isValidCvv('12')).toBe(false)
  })

  it('checks UPI IDs', () => {
    expect(isValidUpi('name@okbank')).toBe(true)
    expect(isValidUpi('name')).toBe(false)
  })
})
