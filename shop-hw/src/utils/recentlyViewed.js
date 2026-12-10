const STORAGE_KEY = 'mini-shop-recent'

export function getRecentlyViewed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addRecentlyViewed(product) {
  try {
    const withoutCurrent = getRecentlyViewed().filter((item) => item.id !== product.id)
    const itemToSave = {
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      discountPercentage: product.discountPercentage,
      rating: product.rating,
      thumbnail: product.thumbnail,
      stock: product.stock,
    }
    const next = [itemToSave, ...withoutCurrent].slice(0, 4)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // сховище недоступне
  }
}
