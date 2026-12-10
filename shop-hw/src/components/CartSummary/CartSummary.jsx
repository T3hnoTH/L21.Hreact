import { useState } from 'react'
import { Link } from 'react-router'
import { DELIVERY_PRICE, FREE_DELIVERY_FROM, PROMO_CODES } from '../../data/promoCodes.js'
import { formatPrice } from '../../utils/format.js'
import styles from './CartSummary.module.css'

// Підсумок замовлення праворуч від списку товарів
function CartSummary({ totalCount, totalPrice, onClear }) {
  const [codeInput, setCodeInput] = useState('')
  const [appliedCode, setAppliedCode] = useState('')
  const [promoError, setPromoError] = useState('')

  const discountPercent = appliedCode ? PROMO_CODES[appliedCode] : 0
  const discount = (totalPrice * discountPercent) / 100
  const afterDiscount = totalPrice - discount
  const delivery = afterDiscount >= FREE_DELIVERY_FROM ? 0 : DELIVERY_PRICE
  const toPay = afterDiscount + delivery
  const leftForFreeDelivery = FREE_DELIVERY_FROM - afterDiscount

  function handlePromoSubmit(event) {
    event.preventDefault()
    const normalized = codeInput.trim().toUpperCase()
    if (!normalized) return

    if (PROMO_CODES[normalized]) {
      setAppliedCode(normalized)
      setPromoError('')
      setCodeInput('')
    } else {
      setPromoError('Такого промокоду немає (спробуйте STEP10 або REACT20)')
    }
  }

  function handleRemovePromo() {
    setAppliedCode('')
    setPromoError('')
  }

  return (
    <aside className={styles.summary}>
      <h2 className={styles.heading}>Разом</h2>

      <form className={styles.promoForm} onSubmit={handlePromoSubmit}>
        <input
          type="text"
          className={styles.promoInput}
          placeholder="Промокод (STEP10)"
          value={codeInput}
          onChange={(event) => {
            setCodeInput(event.target.value)
            if (promoError) setPromoError('')
          }}
        />
        <button type="submit" className={styles.promoBtn}>
          Застосувати
        </button>
      </form>

      {promoError && <p className={styles.promoError}>{promoError}</p>}

      {appliedCode && (
        <div className={styles.promoApplied}>
          <span>
            Промокод <b>{appliedCode}</b> (−{discountPercent}%)
          </span>
          <button
            type="button"
            className={styles.promoRemove}
            onClick={handleRemovePromo}
            aria-label="Скасувати промокод"
          >
            ✕
          </button>
        </div>
      )}

      {delivery > 0 && (
        <p className={styles.deliveryHint}>
          До безкоштовної доставки: {formatPrice(leftForFreeDelivery)}
        </p>
      )}

      <dl className={styles.list}>
        <div>
          <dt>Товарів</dt>
          <dd>{totalCount} шт.</dd>
        </div>

        <div>
          <dt>Вартість</dt>
          <dd>{formatPrice(totalPrice)}</dd>
        </div>

        {discount > 0 && (
          <div className={styles.discountRow}>
            <dt>Знижка (−{discountPercent}%)</dt>
            <dd>−{formatPrice(discount)}</dd>
          </div>
        )}

        <div>
          <dt>Доставка</dt>
          <dd className={delivery === 0 ? styles.freeText : ''}>
            {delivery === 0 ? 'Безкоштовно' : formatPrice(delivery)}
          </dd>
        </div>

        <div className={styles.total}>
          <dt>До сплати</dt>
          <dd>{formatPrice(toPay)}</dd>
        </div>
      </dl>

      <Link to="/checkout" className={styles.checkout}>
        Оформити замовлення
      </Link>

      <button type="button" className={styles.clear} onClick={onClear}>
        Очистити кошик
      </button>
    </aside>
  )
}

export default CartSummary
