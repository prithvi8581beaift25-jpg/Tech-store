import { describe, it, expect } from 'vitest'
import reducer, {
  addItem,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from './cartSlice'

const phone = { id: 1, name: 'Phone', price: 100 }
const laptop = { id: 2, name: 'Laptop', price: 500 }

describe('cartSlice', () => {
  it('adds a new product with the given quantity', () => {
    const state = reducer([], addItem({ product: phone, quantity: 2 }))
    expect(state).toEqual([{ ...phone, quantity: 2 }])
  })

  it('adds to the quantity when the product is already in the cart', () => {
    let state = reducer([], addItem({ product: phone, quantity: 1 }))
    state = reducer(state, addItem({ product: phone, quantity: 3 }))
    expect(state).toHaveLength(1)
    expect(state[0].quantity).toBe(4)
  })

  it('increases the quantity by one', () => {
    const state = reducer([{ ...phone, quantity: 1 }], increaseQuantity(1))
    expect(state[0].quantity).toBe(2)
  })

  it('decreases the quantity by one', () => {
    const state = reducer([{ ...phone, quantity: 3 }], decreaseQuantity(1))
    expect(state[0].quantity).toBe(2)
  })

  it('removes the item when decreasing from a quantity of one', () => {
    const start = [{ ...phone, quantity: 1 }, { ...laptop, quantity: 1 }]
    const state = reducer(start, decreaseQuantity(1))
    expect(state).toEqual([{ ...laptop, quantity: 1 }])
  })

  it('ignores ids that are not in the cart', () => {
    const start = [{ ...phone, quantity: 1 }]
    expect(reducer(start, decreaseQuantity(99))).toEqual(start)
    expect(reducer(start, increaseQuantity(99))).toEqual(start)
  })

  it('removes an item and clears the cart', () => {
    const start = [{ ...phone, quantity: 1 }, { ...laptop, quantity: 2 }]
    expect(reducer(start, removeItem(2))).toEqual([{ ...phone, quantity: 1 }])
    expect(reducer(start, clearCart())).toEqual([])
  })
})
