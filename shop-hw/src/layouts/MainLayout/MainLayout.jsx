import { Outlet } from 'react-router'
import Header from '../../components/Header/Header.jsx'
import styles from './MainLayout.module.css'

function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>Міні-магазин</footer>
    </div>
  )
}

export default MainLayout
