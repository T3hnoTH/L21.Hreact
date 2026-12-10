import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getProductUrl } from '../../api/endpoints.js'
import ProductReviews from '../../components/ProductReviews/ProductReviews.jsx'
import QuantityControl from '../../components/QuantityControl/QuantityControl.jsx'
import SimilarProducts from '../../components/SimilarProducts/SimilarProducts.jsx'
import StatusMessage from '../../components/StatusMessage/StatusMessage.jsx'
import { useCart } from '../../hooks/useCart.js'
import { useFavorites } from '../../hooks/useFavorites.js'
import { useFetch } from '../../hooks/useFetch.js'
import { formatPrice, getOldPrice } from '../../utils/format.js'
import { addRecentlyViewed } from '../../utils/recentlyViewed.js'
import styles from './ProductPage.module.css'

function ProductPage() {
  // id береться з адреси /product/:id
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading, error, reload } = useFetch(getProductUrl(id))
  const { addToCart, decreaseQuantity, getQuantity } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    setSelectedImageIndex(0)
  }, [id])

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product)
    }
  }, [product])

  if (isLoading) {
    return <StatusMessage icon="⏳" title="Завантажуємо товар..." />
  }

  if (error) {
    return (
      <StatusMessage
        icon="⚠️"
        title="Не вдалося відкрити товар"
        actionLabel="Спробувати ще раз"
        onAction={reload}
        isError
      >
        {error}. <Link to="/">Повернутися до каталогу</Link>
      </StatusMessage>
    )
  }

  const quantity = getQuantity(product.id)
  const liked = isFavorite(product.id)
  const images = product.images?.length > 0 ? product.images : [product.thumbnail]
  const currentImage = images[selectedImageIndex] ?? product.thumbnail

  return (
    <>
      <div className={styles.topBar}>
        <button type="button" className={styles.back} onClick={() => navigate(-1)}>
          ← Назад
        </button>

        <nav className={styles.breadcrumbs} aria-label="Хлібні крихти">
          <Link to="/">Каталог</Link>
          <span>/</span>
          <Link to={`/?category=${product.category}`}>{product.category}</Link>
          <span>/</span>
          <span className={styles.crumbCurrent}>{product.title}</span>
        </nav>
      </div>

      <article className={styles.product}>
        <div className={styles.gallery}>
          <div className={styles.imageBox}>
            <img src={currentImage} alt={product.title} />
          </div>

          {images.length > 1 && (
            <div className={styles.thumbs}>
              {images.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`${styles.thumbBtn} ${index === selectedImageIndex ? styles.thumbActive : ''}`}
                  onClick={() => setSelectedImageIndex(index)}
                  aria-label={`Фото ${index + 1}`}
                >
                  <img src={imgUrl} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <Link to={`/?category=${product.category}`} className={styles.category}>
            {product.category}
          </Link>
          <h1 className={styles.title}>{product.title}</h1>
          {product.brand && <p className={styles.brand}>Бренд: {product.brand}</p>}
          <p className={styles.rating}>★ {product.rating.toFixed(1)}</p>

          <div className={styles.prices}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.discountPercentage > 0 && (
              <>
                <span className={styles.oldPrice}>
                  {formatPrice(getOldPrice(product.price, product.discountPercentage))}
                </span>
                <span className={styles.discount}>−{Math.round(product.discountPercentage)}%</span>
              </>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          <ul className={styles.facts}>
            <li>📦 На складі: {product.stock} шт.</li>
            {product.shippingInformation && <li>🚚 {product.shippingInformation}</li>}
            {product.warrantyInformation && <li>🛡️ {product.warrantyInformation}</li>}
          </ul>

          <div className={styles.actionsRow}>
            {/* Якщо товару ще немає в кошику — велика кнопка, якщо вже є — кількість */}
            {quantity === 0 ? (
              <button type="button" className={styles.addButton} onClick={() => addToCart(product)}>
                Додати в кошик
              </button>
            ) : (
              <div className={styles.inCart}>
                <QuantityControl
                  quantity={quantity}
                  max={product.stock}
                  onDecrease={() => decreaseQuantity(product.id)}
                  onIncrease={() => addToCart(product)}
                />
                <Link to="/cart" className={styles.cartLink}>
                  Перейти в кошик →
                </Link>
              </div>
            )}

            <button
              type="button"
              className={`${styles.favButton} ${liked ? styles.favButtonActive : ''}`}
              onClick={() => toggleFavorite(product)}
            >
              {liked ? '♥ В обраному' : '♡ В обране'}
            </button>
          </div>
        </div>
      </article>

      <ProductReviews reviews={product.reviews} />
      <SimilarProducts category={product.category} currentId={product.id} />
    </>
  )
}

export default ProductPage
