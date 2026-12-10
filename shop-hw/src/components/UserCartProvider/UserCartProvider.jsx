import CartProvider from '../../context/CartProvider.jsx'
import { useAuth } from '../../hooks/useAuth.js'

// Окремий кошик для кожного користувача і окремий — для гостя
function UserCartProvider({ children }) {
  const { user } = useAuth()
  const storageKey = user ? `mini-shop-cart-${user.id}` : 'mini-shop-cart'

  return (
    <CartProvider key={storageKey} storageKey={storageKey}>
      {children}
    </CartProvider>
  )
}

export default UserCartProvider
