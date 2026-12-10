import { getRecentlyViewed } from '../../utils/recentlyViewed.js'
import ProductGrid from '../ProductGrid/ProductGrid.jsx'
import styles from './RecentlyViewed.module.css'

function RecentlyViewed() {
  const recentProducts = getRecentlyViewed()

  if (recentProducts.length === 0) {
    return null
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Нещодавно переглянуті</h2>
      <ProductGrid products={recentProducts} />
    </section>
  )
}

export default RecentlyViewed
