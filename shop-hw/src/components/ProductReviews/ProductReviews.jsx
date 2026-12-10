import styles from './ProductReviews.module.css'

function formatReviewDate(isoDate) {
  try {
    return new Date(isoDate).toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

function ProductReviews({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return null
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Відгуки покупців ({reviews.length})</h2>
      <ul className={styles.list}>
        {reviews.map((review, index) => (
          <li key={`${review.reviewerEmail ?? review.reviewerName}-${index}`} className={styles.card}>
            <div className={styles.top}>
              <span className={styles.author}>{review.reviewerName}</span>
              <span className={styles.stars} aria-label={`Оцінка ${review.rating} з 5`}>
                {'★'.repeat(review.rating)}
                {'☆'.repeat(5 - review.rating)}
              </span>
            </div>
            <p className={styles.comment}>{review.comment}</p>
            {review.date && <span className={styles.date}>{formatReviewDate(review.date)}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ProductReviews
