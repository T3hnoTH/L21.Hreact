import { getSimilarProductsUrl } from '../../api/endpoints.js'
import { useFetch } from '../../hooks/useFetch.js'
import ProductGrid from '../ProductGrid/ProductGrid.jsx'
import styles from './SimilarProducts.module.css'

function SimilarProducts({ category, currentId }) {
  const { data, isLoading, error } = useFetch(getSimilarProductsUrl(category))

  if (isLoading || error || !data?.products) {
    return null
  }

  const similar = data.products.filter((item) => item.id !== currentId).slice(0, 4)

  if (similar.length === 0) {
    return null
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Схожі товари</h2>
      <ProductGrid products={similar} />
    </section>
  )
}

export default SimilarProducts
