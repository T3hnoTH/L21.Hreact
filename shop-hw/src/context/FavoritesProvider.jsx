import { useEffect, useState } from 'react'
import { FavoritesContext } from './favorites-context.js'

const STORAGE_KEY = 'mini-shop-favorites'

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // сховище недоступне
    }
  }, [favorites])

  const favoritesCount = favorites.length

  function isFavorite(id) {
    return favorites.some((item) => item.id === id)
  }

  function toggleFavorite(product) {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      if (exists) {
        return prev.filter((item) => item.id !== product.id)
      }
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
      return [itemToSave, ...prev]
    })
  }

  const value = {
    favorites,
    favoritesCount,
    isFavorite,
    toggleFavorite,
  }

  return <FavoritesContext value={value}>{children}</FavoritesContext>
}

export default FavoritesProvider
