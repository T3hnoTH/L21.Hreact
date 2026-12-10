import { Link } from 'react-router'
import ProductGrid from '../../components/ProductGrid/ProductGrid.jsx'
import { useFavorites } from '../../hooks/useFavorites.js'
import styles from './FavoritesPage.module.css'

function FavoritesPage() {
  const { favorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>♡</span>
        <h1>В обраному порожньо</h1>
        <p>Натисніть сердечко на картці товару, щоб зберегти його тут.</p>
        <Link to="/" className={styles.button}>
          До каталогу
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Обране</h1>
        <span className={styles.count}>{favorites.length} шт.</span>
      </div>
      <ProductGrid products={favorites} />
    </>
  )
}

export default FavoritesPage
