// Усі адреси API в одному місці.
// Документація: https://dummyjson.com/docs/products і https://dummyjson.com/docs/auth
const BASE_URL = 'https://dummyjson.com'

// Скільки товарів показуємо на одній сторінці каталогу
export const PRODUCTS_LIMIT = 24

export const CATEGORIES_URL = `${BASE_URL}/products/categories`

// Вхід (POST) і дані поточного користувача (GET з токеном)
export const LOGIN_URL = `${BASE_URL}/auth/login`
export const ME_URL = `${BASE_URL}/auth/me`

// Список товарів: усіх або лише однієї категорії (з підтримкою пагінації через skip)
export function getProductsUrl(category, page = 1) {
  const skip = Math.max(0, (page - 1) * PRODUCTS_LIMIT)
  if (category) {
    return `${BASE_URL}/products/category/${category}?limit=${PRODUCTS_LIMIT}&skip=${skip}`
  }
  return `${BASE_URL}/products?limit=${PRODUCTS_LIMIT}&skip=${skip}`
}

// Один товар за його id
export function getProductUrl(id) {
  return `${BASE_URL}/products/${id}`
}

export function getSimilarProductsUrl(category) {
  return `${BASE_URL}/products/category/${category}?limit=5`
}
