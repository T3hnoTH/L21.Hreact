import { useState } from 'react'
import { Link } from 'react-router'
import CartItem from '../../components/CartItem/CartItem.jsx'
import CartSummary from '../../components/CartSummary/CartSummary.jsx'
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog.jsx'
import { useCart } from '../../hooks/useCart.js'
import styles from './CartPage.module.css'

function CartPage() {
  const { items, totalCount, totalPrice, clearCart } = useCart()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🛒</span>
        <h1>Кошик порожній</h1>
        <p>Додайте товари з каталогу — вони з'являться тут.</p>
        <Link to="/" className={styles.button}>
          До каталогу
        </Link>
      </div>
    )
  }

  function handleConfirmClear() {
    clearCart()
    setIsConfirmOpen(false)
  }

  return (
    <>
      <h1 className={styles.title}>Кошик</h1>
      <div className={styles.layout}>
        <ul className={styles.list}>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
        <CartSummary
          totalCount={totalCount}
          totalPrice={totalPrice}
          onClear={() => setIsConfirmOpen(true)}
        />
      </div>

      {isConfirmOpen && (
        <ConfirmDialog
          title="Очистити кошик?"
          text="Усі додані товари буде видалено з кошика."
          onConfirm={handleConfirmClear}
          onCancel={() => setIsConfirmOpen(false)}
        />
      )}
    </>
  )
}

export default CartPage
