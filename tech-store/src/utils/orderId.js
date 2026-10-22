export function generateOrderId() {
  return `NEX${Date.now().toString().slice(-8)}`
}
