// Ціни в API — у доларах. 1299.5 → "$1,299.50"
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatPrice(value) {
  return priceFormatter.format(value)
}

// Ціна до знижки: якщо зараз $80 зі знижкою 20%, то раніше було $100
export function getOldPrice(price, discountPercentage) {
  return price / (1 - discountPercentage / 100)
}

// Дата з API у вигляді "1996-5-30" → "30.05.1996".
// Розбираємо вручну: такий запис не всі браузери розуміють через new Date('1996-5-30').
export function formatDate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('uk-UA')
}
