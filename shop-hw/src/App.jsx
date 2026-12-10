import { RouterProvider } from 'react-router'
import UserCartProvider from './components/UserCartProvider/UserCartProvider.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import FavoritesProvider from './context/FavoritesProvider.jsx'
import { router } from './router.jsx'

// Головний компонент: вхід, обране і кошик доступні на всіх сторінках,
// а RouterProvider показує сторінку відповідно до адреси.
function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <UserCartProvider>
          <RouterProvider router={router} />
        </UserCartProvider>
      </FavoritesProvider>
    </AuthProvider>
  )
}

export default App
