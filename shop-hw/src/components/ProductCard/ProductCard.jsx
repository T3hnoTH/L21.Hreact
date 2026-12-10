import { Link } from 'react-router'
import { useCart } from '../../hooks/useCart.js'
import { useFavorites } from '../../hooks/useFavorites.js'
import { formatPrice } from '../../utils/format.js'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const { addToCart, getQuantity } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const quantity = getQuantity(product.id)
  const isMaxReached = quantity >= product.stock
  const liked = isFavorite(product.id)

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Link to={`/product/${product.id}`} className={styles.imageLink}>
          <img src={product.thumbnail} alt={product.title} loading="lazy" />
          {product.discountPercentage >= 10 && (
            <span className={styles.sale}>−{Math.round(product.discountPercentage)}%</span>
          )}
        </Link>
        <button
          type="button"
          className={`${styles.favBtn} ${liked ? styles.favActive : ''}`}
          onClick={() => toggleFavorite(product)}
          aria-label={liked ? 'Прибрати з обраного' : 'Додати в обране'}
          aria-pressed={liked}
        >
          {liked ? '♥' : '♡'}
        </button>
      </div>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <Link to={`/product/${product.id}`} className={styles.title}>
          {product.title}
        </Link>
        <span className={styles.rating}>★ {product.rating.toFixed(1)}</span>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            type="button"
            className={styles.button}
            onClick={() => addToCart(product)}
            disabled={isMaxReached}
          >
            {quantity > 0 ? `У кошику: ${quantity}` : 'У кошик'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
