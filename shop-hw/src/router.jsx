import { createBrowserRouter } from 'react-router'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute.jsx'
import MainLayout from './layouts/MainLayout/MainLayout.jsx'
import CartPage from './pages/CartPage/CartPage.jsx'
import CatalogPage from './pages/CatalogPage/CatalogPage.jsx'
import CheckoutPage from './pages/CheckoutPage/CheckoutPage.jsx'
import FavoritesPage from './pages/FavoritesPage/FavoritesPage.jsx'
import LoginPage from './pages/LoginPage/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'
import ProductPage from './pages/ProductPage/ProductPage.jsx'
import ProfilePage from './pages/ProfilePage/ProfilePage.jsx'

// Карта сайту: яка адреса → яка сторінка.
// Усі сторінки показуються всередині спільного макета MainLayout.
export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <CatalogPage /> },
      { path: 'product/:id', element: <ProductPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'login', element: <LoginPage /> },

      // Приватні сторінки: відкриваються лише після входу
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'profile', element: <ProfilePage /> },
          { path: 'checkout', element: <CheckoutPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
