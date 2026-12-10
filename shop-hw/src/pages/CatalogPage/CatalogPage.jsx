import { useSearchParams } from 'react-router'
import { CATEGORIES_URL, PRODUCTS_LIMIT, getProductsUrl } from '../../api/endpoints.js'
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter.jsx'
import Pagination from '../../components/Pagination/Pagination.jsx'
import ProductGrid from '../../components/ProductGrid/ProductGrid.jsx'
import RecentlyViewed from '../../components/RecentlyViewed/RecentlyViewed.jsx'
import StatusMessage from '../../components/StatusMessage/StatusMessage.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import styles from './CatalogPage.module.css'

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') ?? ''
  const rawPage = Number(searchParams.get('page'))
  const currentPage = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1

  const products = useFetch(getProductsUrl(category, currentPage))
  const categories = useFetch(CATEGORIES_URL)

  function handleCategoryChange(newCategory) {
    setSearchParams(newCategory ? { category: newCategory } : {})
  }

  function handlePageChange(newPage) {
    const nextParams = {}
    if (category) nextParams.category = category
    if (newPage > 1) nextParams.page = String(newPage)
    setSearchParams(nextParams)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const total = products.data?.total ?? 0
  const count = products.data?.products.length ?? 0
  const fromItem = (currentPage - 1) * PRODUCTS_LIMIT + 1
  const toItem = fromItem + count - 1

  return (
    <>
      <section className={styles.top}>
        <div>
          <h1 className={styles.title}>Каталог товарів</h1>
          {products.data && !products.isLoading && count > 0 && (
            <p className={styles.count}>
              Показано {fromItem}–{toItem} з {total}
            </p>
          )}
        </div>

        {categories.data && (
          <CategoryFilter categories={categories.data} value={category} onChange={handleCategoryChange} />
        )}
      </section>

      {products.isLoading && <StatusMessage icon="⏳" title="Завантажуємо товари..." />}

      {products.error && (
        <StatusMessage
          icon="⚠️"
          title="Не вдалося завантажити товари"
          actionLabel="Спробувати ще раз"
          onAction={products.reload}
          isError
        >
          {products.error}. Перевірте інтернет-з'єднання.
        </StatusMessage>
      )}

      {!products.isLoading && !products.error && count === 0 && (
        <StatusMessage icon="📭" title="У цій категорії поки немає товарів" />
      )}

      {!products.isLoading && !products.error && count > 0 && (
        <>
          <ProductGrid products={products.data.products} />
          <Pagination
            currentPage={currentPage}
            totalItems={total}
            pageSize={PRODUCTS_LIMIT}
            onPageChange={handlePageChange}
          />
        </>
      )}

      <RecentlyViewed />
    </>
  )
}

export default CatalogPage
