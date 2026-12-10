import { useContext } from 'react'
import { FavoritesContext } from '../context/favorites-context.js'

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavorites можна використовувати лише всередині <FavoritesProvider>')
  }
  return ctx
}
